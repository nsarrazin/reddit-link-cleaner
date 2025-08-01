import { defineConfig } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  manifest: {
    name: "Reddit Search Link Cleaner",
    description:
      "Automatically remove generated search links from reddit comments.",
    host_permissions: [
        '*://*.reddit.com/*'
    ]
  },
});
