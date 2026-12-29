const COOLDOWN_MS = 1000;
const lastClicked = new WeakMap();

function closeMembershipModal() {
  const dialogs = document.querySelectorAll('dialog.cc-modal-component[open]');
  const now = Date.now();

  dialogs.forEach((dialog) => {
    const isUpgradeModal =
      dialog.closest('#modal-upgrade') !== null ||
      dialog.querySelector('a[href*="/membership"]') !== null;

    if (!isUpgradeModal) return;

    const prevClick = lastClicked.get(dialog) || 0;
    if (now - prevClick < COOLDOWN_MS) return;

    const closeBtn = dialog.querySelector('.cc-modal-close-component');
    if (!closeBtn) return;

    lastClicked.set(dialog, now);
    closeBtn.click();
    console.log('[Sub Blocker] Zamknięto popup przyciskiem X.');
  });
}

const observer = new MutationObserver(() => {
  closeMembershipModal();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['open']
});

closeMembershipModal();