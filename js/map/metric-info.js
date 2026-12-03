// =====================================================================
// UNDERSTANDING A MEASURE
// The "Understanding E. coli" button under the Citizen Science map's key
// opens a splash screen (<calcite-dialog id="metricInfoDialog"> in
// index.html) explaining what the measure is, where AQuA's categories come from
// and how to read a result. There is one button; it follows the Show
// dropdown and is hidden for any view with no explanation written yet.
//
// To add one (e.g. phosphate): add an entry to INFO below, keyed by the
// metric's name in data/thresholds.json. The categories list is built from
// thresholds.json, so it can't drift from the map's key.
// =====================================================================

import { METRICS } from "../config.js";
import { escapeHtml } from "../utils/format.js";

const INFO = {
  phosphate: {
    title: "Understanding phosphate",
    intro: `
      <p>Phosphate is an important indicator of nutrient enrichment and eutrophication potential, it is not directly toxic to aquatic organisms. Sources can include sewage, agricultural runoff and urban runoff. Ecological significance depends strongly on river type and background conditions. Some naturally nutrient-poor rivers, particularly upland, acidic or soft-water systems, may be sensitive to much smaller increases in phosphate than these general thresholds imply.</p>
      <h3>What we measure</h3>
      <p>The Hanna meters used on the AQuA project actually measure a chemical ion called &ldquo;orthophosphate&rdquo;, which is the form of &ldquo;phosphate&rdquo; most available for plants and algae to consume.</p>
      <p>Orthophosphate may be reported elsewhere, including by the Environment Agency, as PO&#8324;-P (phosphorus only). PO&#8324;-P values are lower because phosphorus makes up only part of the phosphate molecule. To convert: PO&#8324; &divide; 3.066 = PO&#8324;-P. For example, 0.31 mg/L PO&#8324; = 0.10 mg/L PO&#8324;-P</p>
      <h3>The categories</h3>
      <p>AQuA shows orthophosphate in five categories:</p>`,
    body: `
      <h3>How we decided on these thresholds</h3>
      <p>The orthophosphate categories were chosen to distinguish very low concentrations from progressively elevated nutrient levels, while recognising that the ecological significance of phosphate depends strongly on river type, geology, flow and background conditions. Below 0.10 mg/L PO&#8324; represents relatively low concentrations for most rivers, 0.10 &ndash; 0.30 mg/L PO&#8324; demonstrates some enrichment, whilst 0.30 &ndash; 0.75 mg/L PO&#8324; indicates more substantial enrichment, with increasing potential for excessive algal and plant growth. Mean annual phosphate levels of 0.75 &ndash; 1.00 mg/L PO&#8324; represent high concentrations, and above 1.00 mg/L identifies very high enrichment where nutrient-related ecological impacts are increasingly likely. The categories are intended as screening and interpretation thresholds rather than regulatory or WFD classifications.</p>
      <h3>Why one set of thresholds can&rsquo;t fit every river</h3>
      <p>The Environment Agency use site-specific phosphate thresholds based upon the alkalinity and altitude of each site. This is to account for differences in natural nutrient availability and ecological response between river types. In attempting to provide a single set of thresholds it is inevitable that they will be less appropriate for certain situations, e.g.</p>
      <ol>
        <li>For low-nutrient upland rivers, especially on granite geology, the lower threshold is likely too high to identify early enrichment. A river that is naturally at around 0.02 &ndash; 0.03 mg/L PO&#8324; could be significantly impacted by a rise to 0.08 &ndash; 0.09 mg/L PO&#8324; even though it still sits in the &lsquo;Low&rsquo; category.</li>
        <li>For heavily impacted lowland rivers the upper threshold is potentially too coarse to distinguish severity; a result of 1.1 mg/L PO&#8324; and 2.4 mg/L PO&#8324; would both fall into the highest category despite the latter representing considerably greater nutrient enrichment/pollution.</li>
      </ol>
      <h3>Summarising results</h3>
      <p>Appropriate aggregation stats to use: Mean, alongside the number/proportion of observations in the elevated categories, because persistent elevation is more informative than one isolated spike.</p>`,
  },
  ecoli: {
    title: "Understanding E. coli",
    // Shown above the list of bands.
    intro: `
      <p>Escherichia coli (E. coli) is a bacterium commonly found in the intestines of humans and other warm-blooded animals. Its presence in rivers and lakes is widely used as an indicator of faecal contamination, which may originate from sources including sewage discharges, agricultural runoff, and wildlife.</p>
      <p>To help interpret individual water quality measurements, AQuA uses four indicative categories of faecal contamination:</p>`,
    // Shown below it.
    body: `
      <h3>Where the categories come from</h3>
      <p>These thresholds have been adapted from a published classification system developed for large-scale river water quality monitoring (Kirschner et al., 2009; 2017). The lower threshold of 100 CFU/100 mL is also supported by epidemiological research investigating the relationship between bacterial concentrations in freshwater and illness among recreational water users (Wiedenmann et al., 2006).</p>
      <p>The threshold of 1,000 CFU/100 mL corresponds to the numerical benchmark associated with the &lsquo;good&rsquo; classification of inland bathing waters under the Bathing Water Regulations 2013 and is also used in other citizen science monitoring programmes (e.g., Water Rangers). The additional threshold of 10,000 CFU/100 mL enables the identification of particularly elevated levels of faecal contamination and potential pollution hotspots.</p>
      <h3>What the categories are for</h3>
      <p>AQuA&rsquo;s categories are intended to support the identification and comparison of faecal contamination across rivers and lakes, rather than provide a formal assessment of bathing water quality or determine whether water is safe for recreational use. They are different to bathing water classifications made by the Environment Agency who use percentiles of the data across multiple years of sampling.</p>
      <h3>Reading a result</h3>
      <p>Concentrations of E. coli can vary substantially over short periods, particularly following rainfall and changes in river flow. Individual measurements therefore represent conditions at the time and location of sampling.</p>`,
    references: [
      "Kirschner, A.K., Kavka, G.G., Velimirov, B., Mach, R.L., Sommer, R. and Farnleitner, A.H., 2009. Microbiological water quality along the Danube River: integrating data from two whole-river surveys and a transnational monitoring network. Water research, 43(15), pp.3673-3684.",
      "Kirschner, A.K.T., Reischer, G.H., Jakwerth, S., Savio, D., Ixenmaier, S., Toth, E., Sommer, R., Mach, R.L., Linke, R., Eiler, A. and Kolarevic, S., 2017. Multiparametric monitoring of microbial faecal pollution reveals the dominance of human contamination along the whole Danube River. Water Research, 124, pp.543-555.",
      "Wiedenmann, A. et al. (2006). A randomized controlled trial assessing infectious disease risks from bathing in fresh recreational waters in relation to the concentration of Escherichia coli, intestinal enterococci, Clostridium perfringens, and somatic coliphages. Environmental Health Perspectives, 114, 228–236.",
    ],
  },
};

let els = null;
let current = null;

function init() {
  const button = document.getElementById("metricInfoButton");
  const dialog = document.getElementById("metricInfoDialog");
  if (!button || !dialog) return null;
  const found = { button, dialog, body: document.getElementById("metricInfoBody") };
  button.addEventListener("click", () => open());
  return found;
}

// Called whenever the map's view changes; metric is "sites", "phosphate",
// "ecoli"...
export function setMetricInfo(metric) {
  els ??= init();
  if (!els) return;
  current = INFO[metric] ? metric : null;
  els.button.hidden = !current;
  if (current) els.button.textContent = INFO[current].title;
}

// " (0.10–0.30 mg/L)" style text for metrics whose labels don't already
// spell out their limits (E. coli's do).
function rangeText(metric, i) {
  if (metric.decimals === 0) return "";
  const band = metric.bands[i];
  const fmt = (v) => v.toFixed(metric.decimals);
  const prev = i > 0 ? metric.bands[i - 1].max : null;
  const unit = metric.unit.replace("/l", "/L");
  if (band.max == null) return ` (over ${fmt(prev)} ${unit})`;
  if (prev == null) return ` (up to ${fmt(band.max)} ${unit})`;
  return ` (${fmt(prev)}–${fmt(band.max)} ${unit})`;
}

function open() {
  if (!current) return;
  const info = INFO[current];
  const metric = METRICS[current];
  const bands = metric.bands
    .map((b, i) => `<li><span class="legendSwatch" style="background:${escapeHtml(b.color)}" aria-hidden="true"></span>${escapeHtml(b.label + rangeText(metric, i))}</li>`)
    .join("");
  els.dialog.heading = info.title;
  els.body.innerHTML = `
    ${info.intro}
    <ul class="infoBands">${bands}</ul>
    ${info.body}
    ${info.references ? `<h3>References</h3><ul class="infoRefs">${info.references.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>` : ""}`;
  els.dialog.open = true;
}
