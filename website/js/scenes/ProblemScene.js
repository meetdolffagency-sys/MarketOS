const PROBLEM_SIGNALS = [
  {
    code: "01",
    tag: "TOOL FRAGMENTATION",
    title: "Scattered platforms, broken context",
    metric: "8+ tools",
    detail:
      "Teams jump between separate copy writers, schedulers, spreadsheets, and email apps—losing brand tone and campaign history at every handoff."
  },
  {
    code: "02",
    tag: "UNVERIFIED METRICS",
    title: "Guesswork disguised as reporting",
    metric: "Zero clarity",
    detail:
      "When performance estimates mix with real campaign outcomes, founders cannot tell which channels drive growth versus wasted budget."
  },
  {
    code: "03",
    tag: "GOVERNANCE GAPS",
    title: "Uncontrolled publishing risk",
    metric: "No owner gate",
    detail:
      "Disconnected automation tools push outbound campaigns without structured brand checks or explicit owner sign-off."
  },
  {
    code: "04",
    tag: "REGIONAL DRIFT",
    title: "Manual multi-market adaptation",
    metric: "Static silos",
    detail:
      "Expanding across currencies, languages, and time zones forces teams to duplicate calendars and recalculate budgets manually."
  }
];

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderProblemSceneHtml() {
  return `
    <section class="mos-scene mos-scene-problem" id="scene-problem" data-scene-index="1">
      <div class="mos-container">
        <div class="mos-problem-layout">
          <div class="mos-problem-intro" data-mos-reveal>
            <span class="mos-kicker mos-kicker-blue">01 &bull; THE FRAGMENTATION PROBLEM</span>
            <h2 data-mos-liquid-text>
              Disconnected tools.<br />
              <span class="mos-accent-blue">Fragmented growth.</span>
            </h2>
            <p class="mos-lead">
              Modern businesses run campaigns across social, email, web SEO, ads, and analytics—but legacy marketing stacks scatter workflows across siloed tabs with zero shared memory.
            </p>

            <div class="mos-glass-card mos-problem-chaos-panel" data-mos-liquid-reveal>
              <div class="mos-chaos-head">
                <span class="mos-data-label">LEGACY STACK BOTTLENECK</span>
                <span class="mos-pill-tag mos-pill-blue">4 Disconnected Layers</span>
              </div>
              <div class="mos-chaos-bars" aria-hidden="true">
                <div class="mos-chaos-row">
                  <span>Brand Context Lost</span>
                  <div class="mos-chaos-track"><div class="mos-chaos-fill" style="width:82%"></div></div>
                </div>
                <div class="mos-chaos-row">
                  <span>Manual Tool Switching</span>
                  <div class="mos-chaos-track"><div class="mos-chaos-fill" style="width:74%"></div></div>
                </div>
                <div class="mos-chaos-row">
                  <span>Approval &amp; Audit Blindspots</span>
                  <div class="mos-chaos-track"><div class="mos-chaos-fill" style="width:68%"></div></div>
                </div>
              </div>
            </div>
          </div>

          <div class="mos-problem-grid" data-mos-reveal data-mos-reveal-delay="0.1">
            ${PROBLEM_SIGNALS.map(
              (item) => `
                <article class="mos-glass-card mos-problem-card" data-tilt-card>
                  <div class="mos-problem-top">
                    <span class="mos-trust-num">${esc(item.code)} &bull; ${esc(item.tag)}</span>
                    <span class="mos-problem-metric">${esc(item.metric)}</span>
                  </div>
                  <h3>${esc(item.title)}</h3>
                  <p>${esc(item.detail)}</p>
                </article>`
            ).join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}
