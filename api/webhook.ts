import Fastify from "fastify";
import { getAIResponse } from "../lib/openai";
import { sendMessage, getFileUrl, TelegramUpdate } from "../lib/telegram";

const fastify = Fastify({
  logger: true,
});

fastify.post("/api/webhook", async (request, reply) => {
  const update = request.body as TelegramUpdate;

  // Check if it's a message update
  if (!update.message) {
    return { ok: true };
  }

  const chatId = update.message.chat.id;
  const text = update.message.text || "";
  const photos = update.message.photo;

  let imageUrl = undefined;
  let userQuery = text;

  try {
    // Check for photos (Vision)
    if (photos && photos.length > 0) {
      // Get the largest photo (last in the array usually)
      const photo = photos[photos.length - 1];
      const fileId = photo.file_id;
      const url = await getFileUrl(fileId);
      if (url) {
        imageUrl = url;
        if (!userQuery) {
          userQuery = "What is in this image?";
        }
      }
    }

    if (userQuery || imageUrl) {
      // Get AI response
      const aiResponse = await getAIResponse(userQuery, imageUrl);
      await sendMessage(chatId, aiResponse);
    } else {
      await sendMessage(chatId, "I can only process text and images.");
    }
  } catch (error) {
    console.error("Error processing update:", error);
    await sendMessage(
      chatId,
      "Sorry, I encountered an error processing your request.",
    );
  }

  return { ok: true };
});

export default async function handler(req: any, res: any) {
  await fastify.ready();
  fastify.server.emit("request", req, res);
}
