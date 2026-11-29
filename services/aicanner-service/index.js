import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import express from "express";
import multer from "multer";
import fs from "node:fs";
const app = express();
const PORT = process.env.PORT || 4007;

// Built-in middleware to parse incoming JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic health-check / root route
app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running!" });
});

const upload = multer({ storage: multer.memoryStorage() });
// Example POST route
app.post("/scan", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    const data = req.body; // Any extra text fields sent with the file

    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const result = await generateText({
      model: google("gemini-3.5-flash-lite"),
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `What is the file about? write with pure text format (no extra stuff) - {
                summary: .md format text,
                data: json structured format
              }`,
            },
            {
              type: "file",
              mediaType: file.mimetype, // Dynamically sets PDF, PNG, JPG, etc.
              data: file.buffer, // Replaces fs.readFileSync(...)
              filename: file.originalname, // Optional original file name
            },
          ],
        },
      ],
    });
    console.log(result);

    res.status(201).json({
      message: "File uploaded and processed successfully",
      data: data,
      result: {
        output: result.text,
        tokens: {
          input: result.usage.inputTokens,
          output: result.usage.outputTokens,
          total: result.usage.totalTokens,
        },
      },
    });
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

// 404 Not Found handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
