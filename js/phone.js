// =====================================================================
// PHONE MODE
// Phones get a cut-down dashboard for checking key results quickly:
// three tabs (Map, Catchments, Groups), no header filters, and a simpler
// map. This is the one place that decides what counts as a phone: a
// narrow window, or a short touch screen (a phone on its side).
// <html> carries the class "isPhone" while it applies, so the styles
// (css/phone.css) and the scripts always agree.
// =====================================================================

const query = window.matchMedia(
  "(max-width: 720px), (max-width: 950px) and (max-height: 500px) and (pointer: coarse)"
);
const listeners = new Set();

export const isPhone = () => query.matches;

// fn(isPhone) whenever the window moves into or out of phone mode.
export function onPhoneChange(fn) {
  listeners.add(fn);
}

const mark = () => {
  document.documentElement.classList.toggle("isPhone", query.matches);
  // The site and basemap panels and the photo viewer at Calcite's large size on a phone, so their
  // close buttons are big enough to tap.
  document.querySelectorAll(".sitePanel, .basemapPanel, #photoDialog").forEach((panel) => {
    panel.setAttribute("scale", query.matches ? "l" : "m");
  });
};
mark();
query.addEventListener("change", () => {
  mark();
  listeners.forEach((fn) => fn(query.matches));
});
