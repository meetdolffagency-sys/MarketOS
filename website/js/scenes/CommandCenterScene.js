import { AI_MODULES, APP_SECTIONS } from "../catalog.js";

const WORKSPACE_CAPABILITIES = [
  {
    id: "workspace",
    kicker: "01 • CYTON AI COMMAND CENTRE",
    navTarget: "cyton",
    badge: `${APP_SECTIONS.length} Workspaces`,
    tabLabel: "AI-Powered Tools",
    headline: "Different capabilities. One destination.",
    subtitle: "CYTON Command Centre + 13 MarketOS Studios",
    summary:
      "Route natural-language goals through CYTON across dedicated Campaign, Social, SEO, Email, Brand, Ads, Calendar, Approval, and Analytics modules without switching disconnected tools.",
    visualTitle: "LIVE STUDIO DISPATCH TOPOLOGY",
    visualPill: "CYTON Orchestrator Active",
    bars: [
      { label: "Campaign & Strategy Studio", pct: 92 },
      { label: "Social & Storyboard Studio", pct: 84 },
      { label: "Approval & Compliance Queue", pct: 100 }
    ],
    rows: [
      { label: "Active Studios", value: `${APP_SECTIONS.length} synchronized business studios` },
      { label: "Approval Governance", value: "Drafting automated; external actions owner-gated" },
      { label: "Brand Memory", value: "Voice, audience, country & currency auto-applied" }
    ]
  },
  {
    id: "analytics",
    kicker: "02 • MARKETING ANALYTICS",
    navTarget: "analytics",
    badge: "Actual vs. Estimate",
    tabLabel: "Marketing Analytics",
    headline: "Transparent metrics with zero guesswork.",
    subtitle: "Verified Actual Ledger + Multi-Currency Rollups",
    summary:
      "Track campaign performance across regions and currencies while preserving strict architectural separation between verified actual records and baseline illustrative projections.",
    visualTitle: "CHANNEL EFFICIENCY TELEMETRY (ILLUSTRATIVE PREVIEW)",
    visualPill: "Actuals Isolated",
    bars: [
      { label: "Verified Social Engagement Log", pct: 86 },
      { label: "SEO Organic Landing Health", pct: 74 },
      { label: "Email Campaign Conversion Trace", pct: 68 }
    ],
    rows: [
      { label: "Ledger Integrity", value: "Observed actual outcomes separated from estimates" },
      { label: "Currency Rollups", value: "Canonical INR & multi-currency display conversion" },
      { label: "Audit Trail", value: "Workspace-scoped execution & campaign logs" }
    ]
  },
  {
    id: "intelligence",
    kicker: "03 • BUSINESS INTELLIGENCE",
    navTarget: "seo_studio",
    badge: "Live URL Audit",
    tabLabel: "Business Intelligence",
    headline: "Real-time web & positioning intelligence.",
    subtitle: AI_MODULES.SEO_STUDIO.displayName,
    summary:
      "Inspect public website titles, heading hierarchies, meta descriptions, and content structure through safeguarded analysis channels designed to keep business intelligence accurate.",
    visualTitle: "PUBLIC METADATA & POSITIONING SCAN",
    visualPill: "SSRF-Protected",
    bars: [
      { label: "Title & Meta Hierarchy Check", pct: 96 },
      { label: "Keyword & Content Alignment", pct: 81 },
      { label: "Public Domain Validation", pct: 100 }
    ],
    rows: [
      { label: "Live Page Audit", value: "Public metadata & heading structure extraction" },
      { label: "Network Safeguards", value: "Strict public-target validation enforced" },
      { label: "Honest Output", value: "Zero invented traffic or fabricated authority scores" }
    ]
  },
  {
    id: "campaign_management",
    kicker: "04 • CAMPAIGN MANAGEMENT",
    navTarget: "campaign_planner",
    badge: "Multi-Studio",
    tabLabel: "Campaign Management",
    headline: "Built for coordinated launch execution.",
    subtitle: "Campaigns, Social, Email, Brand, Ads & Calendar",
    summary:
      "Plan multi-channel launches, draft social and email sequences, enforce brand guidelines, and manage timezone-aware publishing calendars from a single command view.",
    visualTitle: "UNIFIED LAUNCH READINESS",
    visualPill: "Multi-Channel Sync",
    bars: [
      { label: "Creative Brief & Brand Alignment", pct: 94 },
      { label: "Timezone Calendar Coverage", pct: 88 },
      { label: "Budget Split Traceability", pct: 90 }
    ],
    rows: [
      { label: "Creative Studios", value: "Campaigns, Social, Email, Brand & Ads Studios" },
      { label: "Content Calendar", value: "Timezone-aware scheduling & draft pipeline" },
      { label: "Workspace Scope", value: "Isolated assets & campaigns per brand" }
    ]
  },
  {
    id: "automation",
    kicker: "05 • MARKETING AUTOMATION",
    navTarget: "approvals",
    badge: "Owner-Gated",
    tabLabel: "Marketing Automation",
    headline: "Automated pipelines under human authority.",
    subtitle: "Workflow Automation + Owner Approval Queue",
    summary:
      "Automate research, campaign structuring, and multi-format content generation while keeping sensitive publishing and outbound dispatch explicitly gated by your approval queue.",
    visualTitle: "GOVERNED EXECUTION PIPELINE",
    visualPill: "Owner Sign-Off Gate",
    bars: [
      { label: "CREATE Actions (Auto-Drafted)", pct: 100 },
      { label: "PUBLISH / SEND Queue Verification", pct: 100 },
      { label: "Workspace Activity Logging", pct: 95 }
    ],
    rows: [
      { label: "Action-Class Control", value: "READ & CREATE fast; PUBLISH & SEND gated" },
      { label: "Single Account Control", value: "Switch between international business workspaces" },
      { label: "Quota Clarity", value: "Monthly & annual plan usage tracked transparently" }
    ]
  }
];

export function renderCommandCenterSceneHtml(isAuthenticated = false) {
  const initial = WORKSPACE_CAPABILITIES[0];
  return `
    <section class="mos-scene mos-scene-command" id="scene-command" data-scene-index="3">
      <div class="mos-container">
        <div class="mos-section-head mos-center-head" data-mos-reveal>
          <span class="mos-kicker">03 &bull; INTERACTIVE 3D PRODUCT SHOWCASE</span>
          <h2 data-mos-liquid-text>One disciplined workspace.<br /><span class="mos-accent-span">Real execution, under your control.</span></h2>
          <p class="mos-lead">
            Inspect live MarketOS modules across AI tools, marketing analytics, business intelligence, campaign management, and governed automation inside a floating liquid-glass shell.
          </p>
        </div>

        <div class="mos-product-stage" id="mos-cmd-perspective-stage" data-mos-reveal data-mos-reveal-delay="0.08" data-mos-liquid-reveal>
          <div class="mos-glass-card mos-saas-shell">
            <div class="mos-saas-chrome">
              <div class="mos-chrome-left">
                <span class="mos-chrome-dot"></span>
                <span class="mos-chrome-dot"></span>
                <span class="mos-chrome-dot"></span>
                <span class="mos-chrome-path">marketosai.vercel.app / <strong id="mos-cmd-path">${initial.navTarget}</strong></span>
              </div>
              <span class="mos-pill-tag" id="mos-cmd-badge">${initial.badge}</span>
            </div>

            <div class="mos-saas-workspace">
              <aside class="mos-saas-sidebar" aria-label="MarketOS product showcase modules">
                <div class="mos-saas-brand">
                  <img src="./assets/brand-logo.png" alt="MarketOS" width="24" height="24" />
                  <span>MarketOS</span>
                </div>
                <div class="mos-saas-tab-list" role="tablist" aria-label="Product showcase views">
                  ${WORKSPACE_CAPABILITIES.map(
                    (cap, idx) => `
                      <button
                        type="button"
                        role="tab"
                        aria-selected="${idx === 0}"
                        class="mos-mod-tab ${idx === 0 ? "active" : ""}"
                        data-cmd-tab="${cap.id}"
                      >
                        <span class="mos-mod-idx">0${idx + 1}</span>
                        <span>${cap.tabLabel}</span>
                      </button>`
                  ).join("")}
                </div>
              </aside>

              <div class="mos-saas-body" id="mos-cmd-detail">
                ${buildCapabilityPanelBody(initial, isAuthenticated)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function buildCapabilityPanelBody(cap, isAuthenticated) {
  return `
    <div class="mos-panel-header">
      <div>
        <div class="mos-panel-sub">${cap.kicker} &bull; ${cap.subtitle}</div>
        <h3 class="mos-panel-title">${cap.headline}</h3>
      </div>
      <button type="button" class="mos-btn mos-btn-liquid mos-btn-sm" data-cmd-open="${cap.navTarget}" data-mos-magnetic>
        ${isAuthenticated ? "Open Module" : "Launch Workspace"}
      </button>
    </div>

    <p class="mos-panel-desc">${cap.summary}</p>

    <div class="mos-showcase-viz" aria-label="${cap.visualTitle}">
      <div class="mos-showcase-viz-head">
        <span class="mos-data-label">${cap.visualTitle}</span>
        <span class="mos-pill-tag mos-pill-blue">${cap.visualPill}</span>
      </div>
      <div class="mos-showcase-bars">
        ${cap.bars
          .map(
            (b) => `
              <div class="mos-showcase-bar-row">
                <div class="mos-showcase-bar-meta">
                  <span>${b.label}</span>
                  <strong>${b.pct}%</strong>
                </div>
                <div class="mos-showcase-track">
                  <div class="mos-showcase-fill" style="width:${b.pct}%"></div>
                </div>
              </div>`
          )
          .join("")}
      </div>
    </div>

    <div class="mos-spec-table">
      ${cap.rows
        .map(
          (row) => `
            <div class="mos-spec-row">
              <span>${row.label}</span>
              <strong>${row.value}</strong>
            </div>`
        )
        .join("")}
    </div>

    <div class="mos-panel-meta-bar">
      <span>Cloud-Synchronized Workspace Architecture</span>
      <span>Human Approval Enforced for External Dispatch</span>
    </div>
  `;
}

export function bindCommandCenterEvents(root, { isAuthenticated, onOpenAuth, onOpenDashboard }) {
  const detailEl = document.getElementById("mos-cmd-detail");
  const pathEl = document.getElementById("mos-cmd-path");
  const badgeEl = document.getElementById("mos-cmd-badge");

  const bindAction = () => {
    detailEl?.querySelector("[data-cmd-open]")?.addEventListener("click", (e) => {
      const target = e.currentTarget.getAttribute("data-cmd-open") || "overview";
      if (isAuthenticated) onOpenDashboard(target);
      else onOpenAuth("signup");
    });
  };
  bindAction();

  root.querySelectorAll("[data-cmd-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-cmd-tab");
      const cap = WORKSPACE_CAPABILITIES.find((c) => c.id === id);
      if (!cap || !detailEl) return;

      root.querySelectorAll("[data-cmd-tab]").forEach((b) => {
        const active = b.getAttribute("data-cmd-tab") === id;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      if (pathEl) pathEl.textContent = cap.navTarget;
      if (badgeEl) badgeEl.textContent = cap.badge;
      detailEl.innerHTML = buildCapabilityPanelBody(cap, isAuthenticated);
      bindAction();
    });
  });
}
