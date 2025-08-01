/**
 * Turn <search‑telemetry‑tracker><a …>some text</a></search‑telemetry‑tracker>
 * into plain text, both for the initial page load and for any dynamically
 * inserted comments.
 */
export default defineContentScript({
  matches: ["*://*.reddit.com/*"],
  runAt: "document_idle",

  main() {
    const stripTrackers = (root: ParentNode) => {
      // Work on a static array because we’ll mutate the DOM while iterating
      const trackers = [
        ...root.querySelectorAll<HTMLElement>("search-telemetry-tracker"),
      ];

      trackers.forEach((tracker) => {
        // If the tracker wraps a <a> whose href starts with /search, grab the text
        const link = tracker.querySelector<HTMLAnchorElement>(
          'a[href*="/search/"]',
        );
        const replacementText =
          link?.textContent?.trim() || tracker.textContent || "";

        // Replace the whole tracker element with a plain text node
        tracker.replaceWith(document.createTextNode(replacementText));
      });
    };

    // Clean what’s already on screen
    stripTrackers(document);

    // Keep cleaning as Reddit lazily injects more comments
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            stripTrackers(node);
          }
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
  },
});
