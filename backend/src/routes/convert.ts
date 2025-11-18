import { Router, Request, Response } from 'express';
import { upload } from '../middleware/upload';
import { claudeService } from '../services/claudeService';
import { ConversionResponse } from '../types';
import fs from 'fs';

const router = Router();

/**
 * POST /api/convert
 * Convert an uploaded image to HTML and CSS
 */
router.post('/convert', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No image file uploaded',
      } as ConversionResponse);
    }

    console.log(`Processing image: ${req.file.filename}`);

    // Convert image to HTML using Claude
    const result = await claudeService.convertImageToHTML(req.file.path, req.file.mimetype);

    // Create a complete HTML preview with inline CSS
    const preview = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated Website</title>
  <style>
${result.css}
  </style>
</head>
<body>
${result.html}
</body>
</html>`;

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    // Return the response
    return res.json({
      success: true,
      html: result.html,
      css: result.css,
      preview,
    } as ConversionResponse);
  } catch (error) {
    console.error('Conversion error:', error);

    // Clean up uploaded file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    return res.status(500).json({
      success: false,
      error: 'Failed to convert image',
      details: error instanceof Error ? error.message : 'Unknown error',
    } as ConversionResponse);
  }
});

/**
 * POST /api/refine
 * Refine existing HTML/CSS based on feedback
 */
router.post('/refine', upload.single('image'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No image file uploaded',
      });
    }

    const { html, css, feedback } = req.body;

    if (!html || !css || !feedback) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: html, css, or feedback',
      });
    }

    console.log(`Refining HTML based on feedback: ${feedback}`);

    // Refine the HTML/CSS
    const result = await claudeService.refineHTML(req.file.path, html, css, feedback, req.file.mimetype);

    // Create updated preview
    const preview = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Generated Website</title>
  <style>
${result.css}
  </style>
</head>
<body>
${result.html}
</body>
</html>`;

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    return res.json({
      success: true,
      html: result.html,
      css: result.css,
      preview,
    } as ConversionResponse);
  } catch (error) {
    console.error('Refinement error:', error);

    // Clean up uploaded file if it exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    return res.status(500).json({
      success: false,
      error: 'Failed to refine HTML',
      details: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
