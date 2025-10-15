# NFT Marketplace – Development Container

This development container provides a consistent and pre-configured environment to build, run, and test the `NFT Marketplace` project.

It includes all required tools and dependencies for a full-stack Web3 development workflow.

## Prerequisites

Ensure the following tools are installed on your host machine before using the dev container:

- [Docker](https://www.docker.com/get-started/)
- [Git](https://git-scm.com/downloads)
- Your favourite IDE
  - [Visual Studio Code](https://code.visualstudio.com/) with the [Dev Containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
  - [WebStorm](https://www.jetbrains.com/webstorm/)
    - [Start Dev Container inside IDE](https://www.jetbrains.com/help/webstorm/start-dev-container-inside-ide.html)

## Getting Started

1. **Clone the Repository**
2. **Open your favourite IDE**
3. **Open in Dev Container**
   - *Visual Studio Code*
     - Press `F1` (or `Cmd + Shift + P` on macOS)
     - Select `Dev Containers: Reopen in Container`
     - VS Code will build the container and open the workspace inside it
   - *WebStorm*
     - Open your project with the `devcontainer.json` file inside the IDE
     - Open the `devcontainer.json` file in the editor
     - In the left gutter, click `Create Dev Container`, select `Create Dev Container and Mount Sources` and select the backend IDE with which you want to work inside the container
     - The process of creating a `Dev Container` is displayed in the `Services` tool window
     - After the `Dev Container` is created, click `Connect`
     - The container is created and the project is opened in JetBrains Client

## Notes

- When running the local Anvil blockchain, **you must make it accessible to the host machine**.
- Use the following command instead of the default:
  ```bash
  pnpm anvil
  ```
  - The actual executed command will be
    ```bash
    anvil --load-state foundry/marketplace-anvil.json --block-time 2 --host 0.0.0.0
    ```
  - This ensures Metamask (or any client outside the container) can connect to the Anvil instance.