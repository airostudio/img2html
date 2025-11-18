import Anthropic from '@anthropic-ai/sdk';
import { ClaudeVisionResponse } from '../types';
import fs from 'fs';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export class ClaudeService {
  /**
   * Convert an image to HTML and CSS using Claude's vision capabilities
   */
  async convertImageToHTML(imagePath: string, mimeType: string): Promise<ClaudeVisionResponse> {
    try {
      // Read the image file and convert to base64
      const imageData = fs.readFileSync(imagePath);
      const base64Image = imageData.toString('base64');

      // Create the prompt for Claude
      const prompt = this.createConversionPrompt();

      // Call Claude API with vision
      const message = await client.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 4096,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: mimeType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
                  data: base64Image,
                },
              },
              {
                type: 'text',
                text: prompt,
              },
            ],
          },
        ],
      });

      // Extract the response
      const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

      // Parse the HTML and CSS from the response
      return this.parseClaudeResponse(responseText);
    } catch (error) {
      console.error('Error calling Claude API:', error);
      throw new Error(`Failed to convert image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Create a detailed prompt for Claude to convert the image to HTML
   */
  private createConversionPrompt(): string {
    return `You are an expert web developer and designer. Analyze this image and convert it into clean, semantic HTML and CSS code.

Please follow these guidelines:
1. Create semantic HTML5 markup with proper structure
2. Write modern, responsive CSS (use flexbox/grid where appropriate)
3. Match the design, layout, colors, fonts, and spacing as closely as possible
4. Use appropriate HTML elements (header, nav, main, section, article, footer, etc.)
5. Add proper alt text for images (use placeholder image URLs like https://placehold.co/)
6. Make the design responsive with mobile-first approach
7. Use CSS variables for colors and common values
8. Include proper spacing, padding, and margins
9. Add hover effects where appropriate
10. Keep the code clean, organized, and well-commented

Return your response in the following format:

\`\`\`html
<!-- Your HTML code here -->
\`\`\`

\`\`\`css
/* Your CSS code here */
\`\`\`

Make sure the HTML and CSS are production-ready and follow best practices.`;
  }

  /**
   * Parse Claude's response to extract HTML and CSS
   */
  private parseClaudeResponse(response: string): ClaudeVisionResponse {
    // Extract HTML code block
    const htmlMatch = response.match(/```html\n([\s\S]*?)```/);
    const html = htmlMatch ? htmlMatch[1].trim() : '';

    // Extract CSS code block
    const cssMatch = response.match(/```css\n([\s\S]*?)```/);
    const css = cssMatch ? cssMatch[1].trim() : '';

    if (!html) {
      throw new Error('Failed to extract HTML from Claude response');
    }

    return { html, css };
  }

  /**
   * Refine existing HTML/CSS based on user feedback
   */
  async refineHTML(
    originalImage: string,
    currentHTML: string,
    currentCSS: string,
    feedback: string,
    mimeType: string
  ): Promise<ClaudeVisionResponse> {
    try {
      const imageData = fs.readFileSync(originalImage);
      const base64Image = imageData.toString('base64');

      const prompt = `You previously generated this HTML and CSS for an image:

HTML:
\`\`\`html
${currentHTML}
\`\`\`

CSS:
\`\`\`css
${currentCSS}
\`\`\`

User feedback: ${feedback}

Please refine the HTML and CSS based on this feedback while maintaining the original design. Return the updated code in the same format:

\`\`\`html
<!-- Updated HTML -->
\`\`\`

\`\`\`css
/* Updated CSS */
\`\`\``;

      const message = await client.messages.create({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 4096,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: mimeType as 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp',
                  data: base64Image,
                },
              },
              {
                type: 'text',
                text: prompt,
              },
            ],
          },
        ],
      });

      const responseText = message.content[0].type === 'text' ? message.content[0].text : '';
      return this.parseClaudeResponse(responseText);
    } catch (error) {
      console.error('Error refining HTML:', error);
      throw new Error(`Failed to refine HTML: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}

export const claudeService = new ClaudeService();
