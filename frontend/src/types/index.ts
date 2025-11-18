export interface ConversionResponse {
  success: boolean;
  html?: string;
  css?: string;
  preview?: string;
  error?: string;
  details?: string;
}

export interface ConversionResult {
  html: string;
  css: string;
  preview: string;
}
