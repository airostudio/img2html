# API Documentation

This document describes the REST API endpoints for the AI Image to HTML Converter.

## Base URL

```
http://localhost:5000/api
```

## Endpoints

### Health Check

Check if the API is running and healthy.

**Endpoint:** `GET /api/health`

**Request:**
```bash
curl http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "ok",
  "message": "AI Image to HTML Converter API is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Status Codes:**
- `200 OK` - Service is healthy

---

### Convert Image to HTML

Convert an uploaded image to HTML and CSS code.

**Endpoint:** `POST /api/convert`

**Content-Type:** `multipart/form-data`

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `image` | File | Yes | Image file (JPG, PNG, WebP, GIF) |

**Request Example:**

```bash
curl -X POST http://localhost:5000/api/convert \
  -F "image=@/path/to/your/design.png"
```

**JavaScript Example:**

```javascript
const formData = new FormData();
formData.append('image', fileInput.files[0]);

const response = await fetch('http://localhost:5000/api/convert', {
  method: 'POST',
  body: formData,
});

const data = await response.json();
```

**Response (Success):**

```json
{
  "success": true,
  "html": "<!DOCTYPE html>\n<html>...</html>",
  "css": "body {\n  margin: 0;\n  ...\n}",
  "preview": "<!DOCTYPE html>\n<html lang=\"en\">...</html>"
}
```

**Response (Error):**

```json
{
  "success": false,
  "error": "Error message",
  "details": "Detailed error information"
}
```

**Status Codes:**
- `200 OK` - Conversion successful
- `400 Bad Request` - No image uploaded or invalid file type
- `500 Internal Server Error` - Server or AI processing error

**Validation:**
- Maximum file size: 10MB (configurable via `MAX_FILE_SIZE`)
- Allowed formats: JPG, JPEG, PNG, WebP, GIF
- File must be a valid image

---

### Refine HTML/CSS

Refine existing HTML/CSS code based on user feedback.

**Endpoint:** `POST /api/refine`

**Content-Type:** `multipart/form-data`

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `image` | File | Yes | Original image file |
| `html` | String | Yes | Current HTML code |
| `css` | String | Yes | Current CSS code |
| `feedback` | String | Yes | User feedback for refinement |

**Request Example:**

```bash
curl -X POST http://localhost:5000/api/refine \
  -F "image=@/path/to/design.png" \
  -F "html=<current HTML>" \
  -F "css=<current CSS>" \
  -F "feedback=Make the header larger and change the color to blue"
```

**JavaScript Example:**

```javascript
const formData = new FormData();
formData.append('image', originalFile);
formData.append('html', currentHTML);
formData.append('css', currentCSS);
formData.append('feedback', 'Make the header larger');

const response = await fetch('http://localhost:5000/api/refine', {
  method: 'POST',
  body: formData,
});

const data = await response.json();
```

**Response (Success):**

```json
{
  "success": true,
  "html": "<!DOCTYPE html>\n<html>...</html>",
  "css": "body {\n  margin: 0;\n  ...\n}",
  "preview": "<!DOCTYPE html>\n<html lang=\"en\">...</html>"
}
```

**Response (Error):**

```json
{
  "success": false,
  "error": "Error message",
  "details": "Detailed error information"
}
```

**Status Codes:**
- `200 OK` - Refinement successful
- `400 Bad Request` - Missing required fields
- `500 Internal Server Error` - Server or AI processing error

---

## Response Fields

### ConversionResponse

| Field | Type | Description |
|-------|------|-------------|
| `success` | boolean | Whether the operation was successful |
| `html` | string | Generated HTML code (body content only) |
| `css` | string | Generated CSS code |
| `preview` | string | Complete HTML document with inline CSS |
| `error` | string | Error message (only present if success is false) |
| `details` | string | Detailed error information (only present if success is false) |

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Human-readable error message",
  "details": "Technical error details"
}
```

### Common Error Codes

| Status Code | Description |
|-------------|-------------|
| 400 | Bad Request - Invalid input or missing required fields |
| 413 | Payload Too Large - File exceeds maximum size |
| 415 | Unsupported Media Type - Invalid file format |
| 500 | Internal Server Error - Server or AI processing error |

### Error Examples

**Invalid File Type:**
```json
{
  "success": false,
  "error": "Invalid file type. Only JPEG, PNG, WebP, and GIF images are allowed."
}
```

**No Image Uploaded:**
```json
{
  "success": false,
  "error": "No image file uploaded"
}
```

**AI Processing Error:**
```json
{
  "success": false,
  "error": "Failed to convert image",
  "details": "Failed to extract HTML from Claude response"
}
```

## Rate Limiting

Currently, there are no rate limits implemented. However, the Anthropic API has its own rate limits:

- Check your Anthropic account for current limits
- Recommended: Implement client-side debouncing for multiple requests
- Consider implementing caching for repeated conversions

## File Upload Limits

| Setting | Default | Configurable Via |
|---------|---------|------------------|
| Max File Size | 10MB | `MAX_FILE_SIZE` environment variable |
| Allowed Formats | JPG, JPEG, PNG, WebP, GIF | `ALLOWED_FORMATS` environment variable |

## CORS

The API is configured to accept requests from:
- `http://localhost:5173` (default frontend)
- Configurable via `FRONTEND_URL` environment variable

For production deployments, update the `FRONTEND_URL` to match your production domain.

## Authentication

Currently, no authentication is required for the API endpoints. For production use, consider implementing:

- API key authentication
- Rate limiting per user
- User accounts and usage tracking

## Examples

### Complete Workflow Example

```javascript
// 1. Upload and convert image
const convertImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch('http://localhost:5000/api/convert', {
    method: 'POST',
    body: formData,
  });

  return await response.json();
};

// 2. Use the result
const result = await convertImage(myImageFile);

if (result.success) {
  console.log('HTML:', result.html);
  console.log('CSS:', result.css);

  // Display preview in iframe
  document.getElementById('preview').srcdoc = result.preview;
} else {
  console.error('Error:', result.error);
}
```

### Error Handling Example

```javascript
try {
  const response = await fetch('http://localhost:5000/api/convert', {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Conversion failed');
  }

  if (!data.success) {
    throw new Error(data.error);
  }

  // Process successful response
  handleSuccess(data);
} catch (error) {
  // Handle error
  console.error('Conversion error:', error.message);
  showErrorToUser(error.message);
}
```

## Testing

### Using cURL

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test conversion
curl -X POST http://localhost:5000/api/convert \
  -F "image=@test-image.png" \
  -o response.json

# View the response
cat response.json | jq '.'
```

### Using Postman

1. Create a new POST request to `http://localhost:5000/api/convert`
2. Select Body > form-data
3. Add a key named `image` with type `File`
4. Choose an image file
5. Send the request

## Best Practices

1. **Image Optimization**: Resize large images before uploading to improve processing speed
2. **Error Handling**: Always check the `success` field before using the response
3. **File Validation**: Validate file type and size on the client side before uploading
4. **Feedback Loop**: Use the `/refine` endpoint for iterative improvements
5. **Caching**: Cache conversion results for identical images
