import * as vscode from 'vscode';
import { simpleGit, SimpleGit } from 'simple-git';
import * as path from 'path';
import * as os from 'os';

export function activate(context: vscode.ExtensionContext) {
    console.log('Extension "vscode-open-in-github" is now active!');

    let disposable = vscode.commands.registerCommand('vscode-open-in-github.openInGitHub', async () => {
        try {
            await openInGitHub();
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to open in GitHub: ${error}`);
        }
    });

    context.subscriptions.push(disposable);
}

async function openInGitHub(): Promise<void> {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
        throw new Error('No active text editor');
    }

    const document = editor.document;
    const position = editor.selection.active;
    const lineNumber = position.line + 1; // VS Code uses 0-based line numbers, GitHub uses 1-based

    // Get the file path relative to the workspace
    const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);
    if (!workspaceFolder) {
        throw new Error('No workspace folder found');
    }

    const filePath = path.relative(workspaceFolder.uri.fsPath, document.uri.fsPath);
    const normalizedFilePath = filePath.replace(/\\/g, '/'); // Ensure forward slashes for GitHub URLs

    // Get git information
    const gitInfo = await getGitInfo(workspaceFolder.uri.fsPath);
    if (!gitInfo) {
        throw new Error('Not a git repository or unable to get git information');
    }

    // Construct GitHub URL
    const githubUrl = constructGitHubUrl(gitInfo, normalizedFilePath, lineNumber);

    // Open in browser
    await vscode.env.openExternal(vscode.Uri.parse(githubUrl));
    
    vscode.window.showInformationMessage(`Opened ${normalizedFilePath}:${lineNumber} in GitHub`);
}

interface GitInfo {
    remoteUrl: string;
    branch: string;
    commitHash: string;
}

async function getGitInfo(workspacePath: string): Promise<GitInfo | null> {
    try {
        const git: SimpleGit = simpleGit(workspacePath);
        
        // Check if this is a git repository
        const isRepo = await git.checkIsRepo();
        if (!isRepo) {
            return null;
        }

        // Get remote URL
        const remotes = await git.getRemotes(true);
        const originRemote = remotes.find(remote => remote.name === 'origin') || remotes[0];
        if (!originRemote) {
            throw new Error('No origin remote found');
        }

        let remoteUrl = originRemote.refs.fetch || originRemote.refs.push;
        if (!remoteUrl) {
            throw new Error('No remote URL found');
        }

        // Convert SSH URLs to HTTPS URLs for GitHub
        if (remoteUrl.startsWith('git@github.com:')) {
            remoteUrl = remoteUrl.replace('git@github.com:', 'https://github.com/');
        } else if (remoteUrl.startsWith('ssh://git@github.com/')) {
            remoteUrl = remoteUrl.replace('ssh://git@github.com/', 'https://github.com/');
        }

        // Remove .git suffix if present
        remoteUrl = remoteUrl.replace(/\.git$/, '');

        // Get current branch
        const branch = await git.branch();
        const currentBranch = branch.current;

        // Get current commit hash
        const log = await git.log({ maxCount: 1 });
        const commitHash = log.latest?.hash || '';

        return {
            remoteUrl,
            branch: currentBranch,
            commitHash
        };
    } catch (error) {
        console.error('Error getting git info:', error);
        return null;
    }
}

function constructGitHubUrl(gitInfo: GitInfo, filePath: string, lineNumber: number): string {
    const { remoteUrl, branch } = gitInfo;
    
    // Ensure the remote URL is a GitHub URL
    if (!remoteUrl.includes('github.com')) {
        throw new Error('Not a GitHub repository');
    }

    // Construct the URL
    // Format: https://github.com/owner/repo/blob/branch/path/to/file#LlineNumber
    const url = `${remoteUrl}/blob/${branch}/${filePath}#L${lineNumber}`;
    
    return url;
}

export function deactivate() {} 