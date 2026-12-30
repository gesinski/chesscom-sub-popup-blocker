# Chess.com Subscription Popup Blocker

Firefox extension that hides annoying subscription and upgrade popups on Chess.com.

## How it works

Chess.com uses `<dialog>` modals for subscription prompts that block clicks and dim the background until properly closed, and intercepts clicks on some analysis buttons to show upgrade prompts. Just hiding them with CSS isn't enough, so this extension does three things:

- `hide.css` hides `#modal-upgrade` so it doesn't flash on screen.
- `content.js` watches for `#modal-upgrade` and any open `dialog.cc-modal-component` containing a `/membership` link via `MutationObserver`, then clicks the close button (`.cc-modal-close-component`) so the page stays clickable. Includes a 1s cooldown (`WeakMap`) to prevent click loops.
- `content.js` also intercepts clicks in the capture phase (`stopPropagation()`) on the analysis links in `.game-review-buttons-component` and `.game-over-modal-shell-buttons` so they navigate directly to `/analysis/` instead of triggering a subscription popup.

## Install (temporary)

1. Download or clone this repo.
2. Open `about:debugging` in Firefox and go to **This Firefox**.
3. Click **Load Temporary Add-on...** and select `manifest.json`.

Temporary add-ons reset when you close Firefox. If you want to keep it permanently, zip the files (`manifest.json`, `hide.css`, `content.js`), submit it as an unlisted add-on on `addons.mozilla.org` for free automatic signing, and install the resulting `.xpi`.

## Notes

Chess.com occasionally changes its class names, so selectors might break over time. If a popup slips through, inspect it and update `hide.css` / `content.js`.

Last tested: 2026-12-30

Not affiliated with or endorsed by Chess.com. Only hides promotional popups locally in your browser – does not unlock paid features.