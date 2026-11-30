// =====================================================================
// SITE PANEL
// What happens when a site is clicked: a panel opens down the right of
// the map with the site's details, trends and surveys (built by each map
// tab from site-sections.js), and the site is highlighted on the map. It
// replaces the site pop-up on both maps.
//
// A map's panel lives beside it in its tab's <section>, after the map:
//   <calcite-panel class="sitePanel" closable closed>   (filled in here)
// The map's tool panels (Map layers, Basemap, Legend) open over the map, so
// they don't compete with it for width.
//
// A tab sets it up with initSitePanel(mapEl, { render }) and registers
// each sites layer it creates with registerSiteLayer(layer); the map's
// click handler (layers-panel.js) calls selectSite(). After a tab
// rebuilds its layer (season change) or changes what the content depends
// on (the Metals map's chosen metal) it calls refreshSite().
// =====================================================================

import { matchesFilters, onFilterChange } from "../filters.js";

const siteLayers = new WeakSet();
const panels = new WeakMap(); // mapEl -> controller

export function registerSiteLayer(layer) {
  siteLayers.add(layer);
}

export function isSiteLayer(layer) {
  return siteLayers.has(layer);
}

export function hasSitePanel(mapEl) {
  return panels.has(mapEl);
}

// graphic: a site graphic from one of the registered sites layers.
export function selectSite(mapEl, graphic) {
  panels.get(mapEl)?.select(graphic);
}

// Closes the panel and deselects the site.
export function clearSite(mapEl) {
  panels.get(mapEl)?.clear();
}

// Re-draws the open panel (or closes it if the site is gone).
// findGraphic(siteName) returns the site's graphic in the current layer.
export function refreshSite(mapEl, findGraphic) {
  panels.get(mapEl)?.refresh(findGraphic);
}

// render(attributes) -> the panel's content element, or a promise of it.
export function initSitePanel(mapEl, { render }) {
  const panelEl = mapEl.closest(".view")?.querySelector(".sitePanel");
  if (!panelEl) return;

  let selected = null; // the selected site's graphic
  let highlight = null;
  let token = 0; // a newer selection supersedes a slower render

  async function show(graphic, { pan }) {
    const mine = ++token;
    selected = graphic;
    panelEl.heading = graphic.attributes.site_name;
    panelEl.description = graphic.attributes.Description ?? "";
    panelEl.closed = false;
    highlightSite(graphic);
    if (pan) keepInView(graphic);

    let content;
    try {
      content = await render(graphic.attributes);
    } catch (error) {
      console.warn("AQuA dashboard: site panel failed to build:", error);
      content = Object.assign(document.createElement("p"), { className: "muted", textContent: "This site's details couldn't be loaded." });
    }
    if (token === mine) panelEl.replaceChildren(content);
  }

  async function highlightSite(graphic) {
    highlight?.remove();
    highlight = null;
    try {
      const layerView = await mapEl.view.whenLayerView(graphic.layer);
      if (selected === graphic) highlight = layerView.highlight(graphic.attributes.OBJECTID);
    } catch (error) {
      // The layer was replaced while we waited - nothing to highlight.
    }
  }

  // Opening the panel shortens the map, or (on narrower screens, where it's
  // a sheet over the map) covers part of it, so the site can end up out of
  // sight - bring it into the part still showing (keeping the zoom).
  function keepInView(graphic) {
    setTimeout(() => {
      if (selected !== graphic) return;
      const view = mapEl.view;
      const p = view.toScreen(graphic.geometry);
      const { width, height } = uncovered();
      const margin = Math.min(40, width / 4, height / 4);
      if (p.x < margin || p.y < margin || p.x > width - margin || p.y > height - margin) {
        // The map centre that puts the site in the middle of that part.
        const center = view.toMap({ x: view.width / 2 + p.x - width / 2, y: view.height / 2 + p.y - height / 2 });
        if (center) mapEl.goTo({ center });
      }
    }, 400);
  }

  // How much of the map, from its top left, the panel leaves showing.
  function uncovered() {
    const map = mapEl.getBoundingClientRect();
    const panel = panelEl.getBoundingClientRect();
    let { width, height } = map;
    const overlaps = panel.left < map.right && panel.right > map.left && panel.top < map.bottom && panel.bottom > map.top;
    if (overlaps) {
      if (panel.left > map.left + 1) width = panel.left - map.left; // down the right
      else if (panel.top > map.top) height = panel.top - map.top; // along the bottom
    }
    return { width, height };
  }

  function clear() {
    token++;
    selected = null;
    highlight?.remove();
    highlight = null;
    panelEl.closed = true;
  }

  panelEl.addEventListener("calcitePanelClose", clear);
  // A site the filters have now hidden shouldn't stay selected.
  onFilterChange(() => {
    if (selected && !matchesFilters(selected.attributes)) clear();
  });

  panels.set(mapEl, {
    clear,
    select: (graphic) => show(graphic, { pan: true }),
    refresh(findGraphic) {
      if (!selected) return;
      const next = findGraphic(selected.attributes.site_name);
      if (next) show(next, { pan: false });
      else clear();
    },
  });
}
