# TypeScript TODO List

A simple, browser-based TODO list built with **TypeScript** and vanilla DOM APIs (no frameworks). Tasks are saved in the browser's `localStorage`, so they survive page refreshes.

## Features

- Add tasks through a text input and the **ENTER** button
- Input validation: empty or whitespace-only entries are rejected with an alert
- Mark tasks as complete with a checkbox (completed tasks are shown with a strikethrough)
- Delete tasks with the **DELETE** button
- Live counter showing the number of tasks (`LIST` / `LISTS`)
- Persistent storage using `localStorage` (key: `Todo_List`), with safe parsing that falls back to an empty list if the saved data is missing or corrupted

## Tech Stack

| Tool | Purpose |
| --- | --- |
| [TypeScript](https://www.typescriptlang.org/) | Application logic with strict typing |
| [esbuild](https://esbuild.github.io/) | Fast bundling |
| [@types/node](https://www.npmjs.com/package/@types/node) | Node type definitions |
| HTML / CSS | Markup and styling |

## Project Structure

```
Typescript_Project/
├── src/
│   └── index.ts        # Application source (TypeScript)
├── dist/
│   ├── index.html      # App page
│   ├── css/            # Stylesheets
│   ├── js/             # Compiled output from tsc (JS, source maps, .d.ts)
│   └── index.js        # Bundled output
├── package.json
├── package-lock.json
├── tsconfig.json
└── .gitignore
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm

### Installation

```bash
git clone https://github.com/Pavalanganesan2368/Typescript_Project.git
cd Typescript_Project
npm install
```

### Build

Compile TypeScript with the project's `tsconfig.json` (outputs to `dist/js`):

```bash
npx tsc
```

Or bundle with esbuild:

```bash
npx esbuild src/index.ts --bundle --outfile=dist/index.js
```

### Run

Open `dist/index.html` in your browser. For best results, serve the `dist` folder with a local server (the page loads its script as an ES module):

```bash
npx serve dist
```

## How It Works

The app in `src/index.ts` is built around a `Task` type:

```ts
type Task = {
  id: number;
  userInput: string;
  isCheck: boolean;
};
```

| Function | Description |
| --- | --- |
| `loadTasks()` | Reads and safely parses saved tasks from `localStorage` |
| `addListFn()` | Creates a task, saves it, re-renders the list, and updates the counter |
| `renderTasks()` | Rebuilds the task list in the DOM and wires up checkbox and delete handlers |
| `toggleChange()` | Updates a task's completed state and persists it |
| `listCount()` | Updates the task counter in the header |

## TypeScript Configuration

Notable `tsconfig.json` settings:

- `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes` enabled for stricter type checking
- `target: es2020`, `module: esnext`, `moduleResolution: bundler`
- `rootDir: ./src` and `outDir: ./dist/js`
- Source maps and declaration files are generated

## Possible Improvements

- Add `build` and `start` scripts to `package.json`
- Use `crypto.randomUUID()` (or the already-installed `uuid` package) instead of `Math.random()` for task IDs to avoid collisions
- Escape user input before inserting it with `innerHTML` to prevent XSS
- Add tests and edit-task support

## License

ISC
