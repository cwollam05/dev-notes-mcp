# Process Reflection

## What I Built

I built a Dev Notes MCP server that allows Claude Code to save, list, and read development notes stored locally in a ~/dev-notes folder. I chose this idea because it is simple, practical, and demonstrates multiple MCP tools working together. I decided to use file-based storage instead of a database to keep it lightweight and easier to debug.

## How Claude Code Helped

Claude Code helped generate the initial server structure and tool definitions. One effective prompt I used was: “Create a simple MCP server with three tools: save_note, list_notes, and read_note. Include error handling.” I also asked it to explain why inputSchema is required, which helped me understand validation.

## Debugging Journey

Initially, I forgot to create the notes directory before writing files, which caused a file system error. I fixed it by adding a check using fs.existsSync and mkdirSync. I also had a path issue when configuring Claude MCP because I used a relative path instead of the full absolute path. Running pwd solved it.

## How MCP Works

MCP servers expose tools through a structured schema. Claude communicates with the server over stdio transport. When a tool is called, the server executes the function and returns structured output. The SDK handles registration and communication.

## What I’d Do Differently

Next time, I would add better filename sanitization and possibly timestamps for notes.
