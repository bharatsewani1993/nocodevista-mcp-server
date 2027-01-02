const vscode = require('vscode');

const MCP_PROVIDER_ID = 'nocodevista-mcp';
const MCP_SERVER_LABEL = 'NoCodeVista Zero-Ops AI Web Cloud';
const MCP_ENDPOINT_URL = 'https://api.nocodevista.com/mcp';

function activate(context) {
  if (!vscode.lm || typeof vscode.lm.registerMcpServerDefinitionProvider !== 'function') {
    return;
  }

  const disposable = vscode.lm.registerMcpServerDefinitionProvider(MCP_PROVIDER_ID, {
    provideMcpServerDefinitions: async () => {
      return [
        new vscode.McpHttpServerDefinition(
          MCP_SERVER_LABEL,
          vscode.Uri.parse(MCP_ENDPOINT_URL)
        )
      ];
    },
    resolveMcpServerDefinition: async (server) => {
      return server;
    }
  });

  context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
