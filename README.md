# Dev Notes MCP Server

This MCP server gives Claude Code the ability to save, list, and read development notes directly from my local machine. It stores markdown notes inside a ~/dev-notes directory, creating a simple personal knowledge system for coding projects.

## Installation

1. Run `npm install`
2. Start the server with `node index.js`
3. Add it to Claude Code using:
   claude mcp add --transport stdio dev-notes -- node /full/path/to/index.js

Reconnect using `/mcp`.

## Usage Examples

- Save a note:
  save_note with title="React Hooks" and content="useState manages state."

- List notes:
  list_notes

- Read a note:
  read_note with title="React Hooks"

## Limitations

Titles must be valid file names. Notes are stored locally and not synced.
