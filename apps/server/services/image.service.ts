import { GoogleGenAI } from "@google/genai";
import axios from "axios";
import { env } from "../config/env";

const ai = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY,
});

export async function createImage(
  userPrompt: string,
  imageUrl: string,
): Promise<Buffer> {
  const imageResponse = await axios.get(imageUrl, {
    responseType: "arraybuffer",
  });
  const base64Image = Buffer.from(imageResponse.data).toString("base64");
  const headerContentType = imageResponse.headers["content-type"];

  const mimeType =
    typeof headerContentType === "string"
      ? headerContentType
      : Array.isArray(headerContentType)
        ? (headerContentType[0] ?? "image/png")
        : "image/png";

  const contents = [
    {
      text: userPrompt,
    },
    {
      inlineData: {
        mimeType,
        data: base64Image,
      },
    },
  ];

  const response = await ai.models.generateContent({
    model: "gemini-3.1-flash-image",
    contents,
  });

  const parts = response.candidates?.[0]?.content?.parts;

  if (!parts) {
    throw new Error("Image generation failed: no parts returned");
  }

  for (const part of parts) {
    if (part.text) {
      console.log(part.text);
    }

    if (part.inlineData?.data) {
      const imageData = part.inlineData.data;
      const buffer = Buffer.from(imageData, "base64");
      return buffer;
    }
  }

  throw new Error("Image generation failed: no image returned");
}
