# OpenAI Chat Completion Example

A simple Node.js project demonstrating how to use the OpenAI Chat Completion API.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure your API key:**
   - Copy `.env.example` to `.env`
   - Get your API key from [OpenAI Platform](https://platform.openai.com/account/api-keys)
   - Add your API key to `.env`:
     ```
     OPENAI_API_KEY=your_actual_api_key_here
     ```

3. **Run the example:**
   ```bash
   npm start
   ```

## Features

- **Basic Chat Completion:** Simple request/response example
- **Streaming Response:** Real-time streaming of AI responses
- **Error Handling:** Proper error handling for common API issues
- **Usage Tracking:** Shows token usage information

## API Models

The examples use `gpt-4o-mini` by default, but you can also use:
- `gpt-4o` (latest GPT-4)
- `gpt-4` (GPT-4)
- `gpt-3.5-turbo` (GPT-3.5)

## Environment Variables

| Variable | Description |
|----------|-------------|
| `OPENAI_API_KEY` | Your OpenAI API key (required) |

## Cost Considerations

- `gpt-4o-mini`: Most cost-effective option
- `gpt-3.5-turbo`: Good balance of cost and performance
- `gpt-4o`: Most capable but more expensive

Check current pricing at [OpenAI Pricing](https://openai.com/pricing).

## GitHub Actions API Key Testing

The project includes a GitHub Action for testing API keys without committing them to your repository.

**To use the GitHub Action:**

1. Push this project to a GitHub repository
2. Go to the "Actions" tab in your repository
3. Click on "Test OpenAI API Key" workflow
4. Click "Run workflow"
5. Enter your OpenAI API key in the input field
6. Click "Run workflow"

The action will run the main `index.js` examples and show:
- ✅ Basic chat completion results
- 🔄 Streaming response example
- 📊 Token usage information
- 🚨 Detailed error messages if the key fails

**Benefits:**
- Test keys without exposing them locally
- Share testing capability with team members
- Clean environment testing
- Full example functionality demonstration