# Test File for Open in GitHub Extension

This is a test file to demonstrate the "Open in GitHub" extension functionality.

## How to Test

1. Open this file in VS Code
2. Position your cursor on any line in this file
3. Open the command palette (Cmd+Shift+P on macOS, Ctrl+Shift+P on Windows/Linux)
4. Type "Open in GitHub" and select the command
5. The line should open in your browser on GitHub

## Features Tested

- Line number detection
- File path resolution
- Git repository detection
- GitHub URL construction
- Browser opening

## Notes

- This extension only works in Git repositories with GitHub remotes
- The repository must have an 'origin' remote pointing to GitHub
- Both SSH and HTTPS remote URLs are supported 