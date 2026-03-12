# Sandbox

Local test environment to verify `metronic-extension` works correctly when installed via `npm install`.

## Setup

```sh
# ESM test
cd esm
npm install
npx http-server . -o -c-1

# UMD test
cd umd
npm install
npx http-server . -o -c-1
```

Open `index.html` in the browser and check the console for output.

## What it tests

- **esm/** — `import {components} from 'metronic-extension'` via `<script type="module">`
- **umd/** — `metronicExtension.components` via `<script>` tag (UMD bundle)

Both pages load the package from `file:../../` (local project root) and log available components, utils, and validators to the console.
