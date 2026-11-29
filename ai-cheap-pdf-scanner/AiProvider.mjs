import fs from "node:fs";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

export const result = await generateText({
  model: google('gemini-3.5-flash-lite'),
  messages: [
    {
      role: 'user',
      content: [
        { type: 'text', text: `What is the file about? write with pure text formate (no extra stuff) - {
             summury: .md format text,
             data: json strutured format
          }` },
        {
          type: 'file',
          mediaType: 'application/pdf',
          data: fs.readFileSync('./data/POF-00055.pdf'),
          filename: 'POF-00055.pdf', // optional, not used by all providers
        },
      ],
    },
  ],
});


fs.writeFileSync("output.txt", result.text);