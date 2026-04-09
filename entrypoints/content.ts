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
      /**
       * We only target trackers with the "post_detail/view/highlight" attribute.
       * This prevents the extension from accidentally removing critical UI elements,
       * such as subreddit search results, which use "search/view/post".
       */
      const VIEW_EVENT = "post_detail/view/highlight";
      const selector = `search-telemetry-tracker[view-events="${VIEW_EVENT}"]`;
      root.querySelectorAll<HTMLElement>(selector)
        .forEach(handlePostViewHighlightTracker);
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

    /**
     * Removes the tracker while preserving its text. 
     * To maintain natural spacing and DOM cleanliness, it attempts to merge 
     * the extracted text into existing adjacent text nodes.
     */
    function handlePostViewHighlightTracker(tracker: HTMLElement) {
      // Extract the text from the tracker and trim it to
      const text = tracker.textContent.trim() || "";
      const parentEl = tracker.parentElement;
      if (!parentEl) return;

      const prevEl = tracker.previousSibling;
      const nextEl = tracker.nextSibling;

      if (prevEl?.nodeType === Node.TEXT_NODE) {
        prevEl.textContent = `${prevEl.textContent?.trimEnd()} ${text}`;
      } else if (nextEl?.nodeType === Node.TEXT_NODE) {
        nextEl.textContent = `${text} ${nextEl.textContent?.trimStart()}`;
      } else {
        parentEl?.insertBefore(document.createTextNode(` ${text} `), tracker);
      }

      tracker.remove();
    }
  },
});
