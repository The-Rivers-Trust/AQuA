// =====================================================================
// GROUP KEY RESULTS (phones)
// The summary at the top of a group's page on a phone: for the season
// showing, how many of the group's sites fall in each E. coli and
// phosphate band, and the site with the highest reading of each. It only
// counts and ranks the readings - it says nothing about causes or safety.
// Tapping a highest reading opens that site on the map (groups-tab.js).
// =====================================================================

import { AQUA, METRICS } from "../config.js";
import { classify, allBands } from "../metrics.js";
import { recordsBySite } from "../data/aqua-service.js";
import { escapeHtml, formatNumber, formatSeason } from "../utils/format.js";

const ORDER = ["ecoli", "phosphate"]; // as on the phone's map
const QA_FIELD = { ecoli: "ecoli_qa", phosphate: "phosphate_qa" };

// groupSites: the group's site attributes. records: every citizen science
// record (null if they couldn't be loaded).
export function groupResultsHtml(groupSites, records, season) {
  if (!records) return `<p class="muted">The results couldn't be loaded just now. Please try again later.</p>`;

  const bySite = recordsBySite(records, season);
  const surveyed = groupSites.filter((s) => bySite.has(s[AQUA.joinField]));
  const when = escapeHtml(formatSeason(season) || "–");
  const heading = `<h4 class="resultsHeading">Key results, ${when}</h4>`;
  if (!surveyed.length) return `${heading}<p class="muted">No results for these sites in ${when} yet.</p>`;

  return `
    ${heading}
    <p class="resultsNote">${surveyed.length} of ${groupSites.length} sites have results.</p>
    ${ORDER.map((key) => metricHtml(key, groupSites, bySite)).join("")}`;
}

function metricHtml(metricKey, groupSites, bySite) {
  const metric = METRICS[metricKey];
  const readings = groupSites.map((site) => {
    const record = bySite.get(site[AQUA.joinField]);
    const value = record?.[metric.field] ?? null;
    return { site, record, value, band: classify(metricKey, value) };
  });

  const bands = allBands(metricKey)
    .map((band) => ({ band, count: readings.filter((r) => r.band.key === band.key).length }))
    .filter((b) => b.count > 0);

  return `
    <section class="resultCard">
      <h5>${escapeHtml(metric.label)} <small>${escapeHtml(metric.unit)}</small></h5>
      <div class="resultBar" aria-hidden="true">${bands.map((b) => `<span style="flex-grow:${b.count};background:${b.band.color}"></span>`).join("")}</div>
      <ul class="resultBands">${bands.map((b) => `
        <li>
          <span class="legendSwatch" style="background:${b.band.color}"></span>
          <span class="resultBandLabel">${escapeHtml(b.band.label)}</span>
          <span class="resultBandCount">${b.count} ${b.count === 1 ? "site" : "sites"}</span>
        </li>`).join("")}
      </ul>
      ${highestHtml(metricKey, readings)}
    </section>`;
}

function highestHtml(metricKey, readings) {
  const metric = METRICS[metricKey];
  const measured = readings.filter((r) => r.value != null);
  if (!measured.length) return "";
  const max = Math.max(...measured.map((r) => Number(r.value)));
  const top = measured.filter((r) => Number(r.value) === max);
  const { site, record } = top[0];
  const others = top.length - 1;
  // A reading at the top of what the test can measure may really be higher.
  const atLimit = String(record?.[QA_FIELD[metricKey]] ?? "").trim().toUpperCase() === "AT UPPER LIMIT";

  return `
    <button type="button" class="resultHighest" data-site="${escapeHtml(site[AQUA.joinField])}">
      <span class="resultHighestLabel">Highest reading</span>
      <span class="resultHighestValue">${formatNumber(max, metric.decimals)} ${escapeHtml(metric.unit)}${atLimit ? " (top of the test's range)" : ""}</span>
      <span class="resultHighestSite">${escapeHtml(site[AQUA.joinField])}${site.Description ? ` · ${escapeHtml(site.Description)}` : ""}${others ? ` (and ${others} other ${others === 1 ? "site" : "sites"})` : ""}</span>
      <span class="resultHighestGo">Show on map ›</span>
    </button>`;
}
