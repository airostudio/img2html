import { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { convertImageToHTML } from './services/api';
import { ConversionResult } from './types';
import './App.css';

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'html' | 'css'>('preview');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file');
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setError(null);
    setResult(null);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleConvert = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);

    try {
      const response = await convertImageToHTML(selectedFile);

      if (response.success && response.html && response.css && response.preview) {
        setResult({
          html: response.html,
          css: response.css,
          preview: response.preview,
        });
        setActiveTab('preview');
      } else {
        setError(response.error || 'Failed to convert image');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during conversion');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    alert(`${type} copied to clipboard!`);
  };

  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🎨 AI Image to HTML Converter</h1>
        <p>Transform your design images into clean, semantic HTML & CSS</p>
      </header>

      <main className="main">
        {!result ? (
          <div className="upload-section">
            <div
              className="upload-area"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              {previewUrl ? (
                <div className="preview-container">
                  <img src={previewUrl} alt="Preview" className="preview-image" />
                  <p className="file-name">{selectedFile?.name}</p>
                </div>
              ) : (
                <div className="upload-placeholder">
                  <div className="upload-icon">📁</div>
                  <h3>Drop your image here</h3>
                  <p>or click to browse</p>
                  <small>Supports JPG, PNG, WebP, GIF (max 10MB)</small>
                </div>
              )}
            </div>

            {error && (
              <div className="error-message">
                <strong>Error:</strong> {error}
              </div>
            )}

            <div className="button-group">
              {selectedFile && (
                <>
                  <button
                    className="btn btn-primary"
                    onClick={handleConvert}
                    disabled={loading}
                  >
                    {loading ? 'Converting...' : 'Convert to HTML'}
                  </button>
                  <button className="btn btn-secondary" onClick={handleReset}>
                    Reset
                  </button>
                </>
              )}
            </div>

            {loading && (
              <div className="loading">
                <div className="spinner"></div>
                <p>AI is analyzing your image and generating code...</p>
              </div>
            )}
          </div>
        ) : (
          <div className="result-section">
            <div className="result-header">
              <h2>Generated Code</h2>
              <button className="btn btn-secondary" onClick={handleReset}>
                New Conversion
              </button>
            </div>

            <div className="tabs">
              <button
                className={`tab ${activeTab === 'preview' ? 'active' : ''}`}
                onClick={() => setActiveTab('preview')}
              >
                Preview
              </button>
              <button
                className={`tab ${activeTab === 'html' ? 'active' : ''}`}
                onClick={() => setActiveTab('html')}
              >
                HTML
              </button>
              <button
                className={`tab ${activeTab === 'css' ? 'active' : ''}`}
                onClick={() => setActiveTab('css')}
              >
                CSS
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'preview' && (
                <div className="preview-frame">
                  <iframe
                    srcDoc={result.preview}
                    title="Preview"
                    sandbox="allow-same-origin"
                  />
                </div>
              )}

              {activeTab === 'html' && (
                <div className="code-container">
                  <div className="code-header">
                    <span>index.html</span>
                    <div>
                      <button
                        className="btn-icon"
                        onClick={() => handleCopy(result.html, 'HTML')}
                        title="Copy HTML"
                      >
                        📋 Copy
                      </button>
                      <button
                        className="btn-icon"
                        onClick={() => handleDownload(result.html, 'index.html')}
                        title="Download HTML"
                      >
                        💾 Download
                      </button>
                    </div>
                  </div>
                  <pre className="code-block">
                    <code>{result.html}</code>
                  </pre>
                </div>
              )}

              {activeTab === 'css' && (
                <div className="code-container">
                  <div className="code-header">
                    <span>styles.css</span>
                    <div>
                      <button
                        className="btn-icon"
                        onClick={() => handleCopy(result.css, 'CSS')}
                        title="Copy CSS"
                      >
                        📋 Copy
                      </button>
                      <button
                        className="btn-icon"
                        onClick={() => handleDownload(result.css, 'styles.css')}
                        title="Download CSS"
                      >
                        💾 Download
                      </button>
                    </div>
                  </div>
                  <pre className="code-block">
                    <code>{result.css}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Powered by Claude AI Vision • Built with React & TypeScript</p>
      </footer>
    </div>
  );
}

export default App;
