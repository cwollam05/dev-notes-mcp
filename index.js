import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

import fs from "fs";
import path from "path";
import os from "os";

const notesDir = path.join(os.homedir(), "dev-notes");

if (!fs.existsSync(notesDir)) {
  fs.mkdirSync(notesDir);
}

const server = new Server(
  {
    name: "dev-notes-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

/* =========================
   LIST AVAILABLE TOOLS
========================= */
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "save_note",
        description: "Save a markdown note",
        inputSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
            content: { type: "string" },
          },
          required: ["title", "content"],
        },
      },
      {
        name: "list_notes",
        description: "List all saved notes",
        inputSchema: {
          type: "object",
          properties: {},
        },
      },
      {
        name: "read_note",
        description: "Read a saved note by title",
        inputSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
          },
          required: ["title"],
        },
      },
    ],
  };
});

/* =========================
   HANDLE TOOL CALLS
========================= */
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    if (name === "save_note") {
      const filePath = path.join(notesDir, `${args.title}.md`);
      fs.writeFileSync(filePath, args.content);
      return {
        content: [{ type: "text", text: `Note "${args.title}" saved.` }],
      };
    }

    if (name === "list_notes") {
      const files = fs.readdirSync(notesDir);
      return {
        content: [
          {
            type: "text",
            text: files.length ? files.join("\n") : "No notes found.",
          },
        ],
      };
    }

    if (name === "read_note") {
      const filePath = path.join(notesDir, `${args.title}.md`);

      if (!fs.existsSync(filePath)) {
        return {
          content: [{ type: "text", text: "Note not found." }],
        };
      }

      const content = fs.readFileSync(filePath, "utf8");

      return {
        content: [{ type: "text", text: content }],
      };
    }

    return {
      content: [{ type: "text", text: "Unknown tool." }],
    };
  } catch (err) {
    return {
      content: [{ type: "text", text: `Error: ${err.message}` }],
    };
  }
});

/* =========================
   START SERVER
========================= */
const transport = new StdioServerTransport();
await server.connect(transport);
