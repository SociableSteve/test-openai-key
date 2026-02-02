const OpenAI = require('openai');
require('dotenv').config();

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function chatCompletion() {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // You can use gpt-4o, gpt-4o-mini, gpt-3.5-turbo, etc.
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant."
        },
        {
          role: "user",
          content: "Hello! Can you explain what Node.js is in simple terms?"
        }
      ],
      max_tokens: 150,
      temperature: 0.7,
    });

    console.log('OpenAI Response:');
    console.log(completion.choices[0].message.content);

    // Optional: Log usage information
    console.log('\nUsage:');
    console.log(`Prompt tokens: ${completion.usage.prompt_tokens}`);
    console.log(`Completion tokens: ${completion.usage.completion_tokens}`);
    console.log(`Total tokens: ${completion.usage.total_tokens}`);

  } catch (error) {
    console.error('Error calling OpenAI API:', error.message);

    if (error.status === 401) {
      console.error('Authentication failed. Please check your API key.');
    } else if (error.status === 429) {
      console.error('Rate limit exceeded. Please wait and try again.');
    } else if (error.status === 500) {
      console.error('OpenAI server error. Please try again later.');
    }
  }
}

// Example of streaming response
async function streamingChatCompletion() {
  try {
    console.log('\n--- Streaming Example ---');

    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: "Write a short poem about programming."
        }
      ],
      max_tokens: 100,
      temperature: 0.9,
      stream: true,
    });

    console.log('Streaming response:');
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      process.stdout.write(content);
    }
    console.log('\n\nStreaming complete!');

  } catch (error) {
    console.error('Error with streaming:', error.message);
  }
}

// Run the examples
async function main() {
  console.log('=== OpenAI Chat Completion Examples ===\n');

  // Regular completion
  await chatCompletion();

  // Wait a moment between calls
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Streaming completion
  await streamingChatCompletion();
}

main().catch(console.error);