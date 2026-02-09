import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function getAIResponse(
  userMessage: string,
  imageUrl?: string,
): Promise<string> {
  if (!process.env.OPENAI_API_KEY) {
    return "OpenAI API Key is not configured.";
  }

  try {
    const messages: any[] = [
      {
        role: "system",
        content: "You are a helpful AI assistant residing in a Telegram Bot.",
      },
    ];

    if (imageUrl) {
      messages.push({
        role: "user",
        content: [
          {
            type: "text",
            text: userMessage || "What is currently in this image?",
          },
          {
            type: "image_url",
            image_url: {
              url: imageUrl,
            },
          },
        ],
      });
    } else {
      messages.push({
        role: "user",
        content: userMessage,
      });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: messages,
      max_tokens: 500,
    });

    return (
      completion.choices[0]?.message?.content ||
      "I'm not sure how to respond to that."
    );
  } catch (error) {
    console.error("Error communicating with OpenAI:", error);
    return "Sorry, I'm having trouble thinking right now.";
  }
}
