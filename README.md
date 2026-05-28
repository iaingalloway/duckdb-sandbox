# DuckDB Sandbox

This repository contains a sandbox for exploration of DuckDB as a data-as-code tool.

## Examples

```bash
just query part-counts-by-category
just query review-schedule
just approved-parts-by-manufacturer "Texas Instruments"
just approved-parts-by-manufacturer-and-subcategory "Texas Instruments" "Capacitor"
just parts-due-for-review-this-month "S. McLaren"
```

## Development

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop) (v4.21.1 or higher) or equivalent
- [Visual Studio Code](https://code.visualstudio.com/) (v.1.80 or higher)
- [Dev containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) (v0.299 or higher)

### Setup

1. Clone this repository
2. Open the repository in Visual Studio Code
3. When you see the prompt "Folder contains a Dev Container configuration file", click "Reopen in Container", or select "Dev Containers: Reopen in Container" from the Command Palette (Ctrl+Shift+P)
4. This repository uses `just` as a task runner. Run `just --list` to see available recipes
