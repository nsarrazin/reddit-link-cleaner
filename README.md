# Reddit Search Link Cleaner

![Demo Screenshot](./docs/top.png)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A simple browser extension that removes the annoying and unnecessary hyperlinks from search terms in Reddit comments.

## How It Works

Reddit has a feature where it automatically turns common phrases in comments into links that point to a Reddit search for that phrase. These links are wrapped in a `<search-telemetry-tracker>` HTML element.

This extension works by running a content script on all Reddit pages.

## Development

This project uses [WXT](https://wxt.dev/), a modern framework for building browser extensions.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/nsarrazin/reddit-link-cleaner.git
    cd reddit-link-cleaner
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    WXT will generate a `.output` directory with the extension files.

4.  **Load the extension in your browser:**
    -   **Chrome/Edge**: Go to `chrome://extensions`, enable "Developer mode", and click "Load unpacked" to select the `.output/chrome-mv3` directory.
    -   **Firefox**: Go to `about:debugging`, click "This Firefox", click "Load Temporary Add-on...", and select the `.output/firefox-mv2/manifest.json` file.

The extension will automatically reload as you make changes to the source code.

## Packaging

To create a production-ready build of the extension, you can use the following scripts:

1.  **Build the extension:**
    ```bash
    npm run build
    ```
    This will create optimized and minified files in the `.output` directory.

2.  **Create a ZIP file for distribution:**
    ```bash
    npm run zip
    ```
    This command bundles the output into a `.zip` file, ready for submission to the Chrome Web Store or Firefox Browser Add-ons. The generated zip files can be found in the `zips` directory.

You can also use the `:firefox` suffixed scripts (`build:firefox`, `zip:firefox`) to specifically target Firefox.
