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