// =====================================================================
// BETA NOTICE
// The (i) beside "Beta" in the header opens a short dialog (<calcite-dialog
// id="betaDialog"> in index.html) saying what the beta release is for.
// To change the wording, edit that dialog in index.html.
// =====================================================================

export function initBetaNotice() {
  const button = document.getElementById("betaInfoButton");
  const dialog = document.getElementById("betaDialog");
  if (!button || !dialog) return;
  button.addEventListener("click", () => { dialog.open = true; });
}
