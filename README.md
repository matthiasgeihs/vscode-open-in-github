# Open in GitHub - VS Code Extension

A VS Code extension that adds a command to open the currently selected line in GitHub.

## Features

- **Open in GitHub Command**: Adds a command to the command palette that opens the current line in GitHub
- **Git Repository Detection**: Automatically detects if the current workspace is a Git repository
- **SSH/HTTPS Support**: Works with both SSH and HTTPS Git remote URLs
- **Line Number Support**: Opens the exact line where your cursor is positioned

## Installation

### From Source

1. Clone this repository
2. Run `npm install` to install dependencies
3. Run `npm run compile` to compile the TypeScript code
4. Press `F5` in VS Code to launch the extension in a new Extension Development Host window

### From VSIX

1. Build the extension: `npm run compile && vsce package`
2. Install the generated `.vsix` file in VS Code

## Usage

1. Open a file in a Git repository that has a GitHub remote
2. Position your cursor on the line you want to open in GitHub
3. Open the command palette (`Cmd+Shift+P` on macOS, `Ctrl+Shift+P` on Windows/Linux)
4. Type "Open in GitHub" and select the command
5. The line will open in your default browser on GitHub

## Requirements

- VS Code 1.74.0 or higher
- The workspace must be a Git repository with a GitHub remote
- The repository must have an `origin` remote pointing to GitHub

## How it Works

The extension:

1. Gets the current file and line number from the active editor
2. Detects the Git repository information (remote URL, current branch)
3. Converts SSH URLs to HTTPS if necessary
4. Constructs a GitHub URL in the format: `https://github.com/owner/repo/blob/branch/path/to/file#LlineNumber`
5. Opens the URL in your default browser

## Error Handling

The extension will show error messages for common issues:

- No active text editor
- No workspace folder found
- Not a Git repository
- No origin remote found
- Not a GitHub repository

## Development

### Prerequisites

- Node.js
- npm
- VS Code

### Setup

```bash
npm install
npm run compile
```

### Testing

Press `F5` in VS Code to launch the extension in a new Extension Development Host window.

### Building

```bash
npm run compile
```

## License

MIT 