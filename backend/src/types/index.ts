export interface ConversionRequest {
  image: Express.Multer.File;
}

export interface ConversionResponse {
  success: boolean;
  html?: string;
  css?: string;
  preview?: string;
  error?: string;
}

export interface ClaudeVisionResponse {
  html: string;
  css: string;
}

export interface ErrorResponse {
  success: false;
  error: string;
  details?: string;
}
