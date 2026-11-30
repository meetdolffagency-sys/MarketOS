const FAQ_ITEMS = [
  {
    id: "unified-workspace",
    question: "What makes MarketOS different from standalone marketing tools?",
    answer:
      "MarketOS unifies campaign planning, social content drafting, SEO metadata analysis, email sequences, brand guidelines, content calendars, owner approval queues, and analytics inside one workspace powered by CYTON—eliminating disconnected tabs and manual handoffs."
  },
  {
    id: "cyton-governance",
    question: "How does CYTON handle approvals before publishing or sending?",
    answer:
      "CYTON drafts campaign plans, social posts, and email copy automatically inside your workspace, while every sensitive outbound action (PUBLISH, SEND, DELETE) is held at the Owner Approval Gate until an authorized team owner explicitly approves execution."
  },
  {
    id: "pricing-currency",
    question: "How does MarketOS INR billing and display currency conversion work?",
    answer:
      "All five official MarketOS subscription tiers—Starter (₹299/mo), Growth (₹599/mo), Business (₹1,499/mo), Enterprise (₹4,999/mo), and Agency (₹10,499/mo)—use canonical INR pricing. Annual billing uses the pay-for-10-months model (~16.7% savings). Switching between INR, USD, EUR, GBP, and AED updates display estimates instantly without changing canonical INR checkout rates."
  },
  {
    id: "workspace-limits",
    question: "How many business workspaces and AI generations are included per plan?",
    answer:
      "Starter supports 1 workspace and 25 generations/month; Growth includes 3 workspaces and 150 generations/month; Business supports 10 workspaces and 600 generations/month; Enterprise unlocks 25 workspaces and 2,500 generations/month; Agency provides 50 isolated client workspaces and 6,000 generations/month."
  },
  {
    id: "analytics-honesty",
    question: "Does MarketOS separate actual campaign results from estimates?",
    answer:
      "Yes. MarketOS maintains strict separation between verified Actual Metrics logged in your workspace and baseline projections or illustrative previews—never fabricating revenue, traffic, or authority numbers."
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

export function renderFaqSectionHtml() {
  return `
    <section class="mos-scene mos-scene-faq" id="scene-faq" data-scene-index="8">
      <div class="mos-container mos-faq-container">
        <div class="mos-section-head mos-center-head" data-mos-reveal>
          <span class="mos-kicker">07 &bull; FREQUENTLY ASKED QUESTIONS</span>
          <h2 data-mos-liquid-text>Clarity before you launch.</h2>
          <p class="mos-lead">
            Straightforward answers on unified MarketOS workspaces, CYTON approval governance, and transparent INR subscription billing.
          </p>
        </div>

        <div class="mos-faq-list" id="mos-faq-list" data-mos-reveal data-mos-reveal-delay="0.08">
          ${FAQ_ITEMS.map(
            (item, idx) => `
              <div class="mos-glass-card mos-faq-item ${idx === 0 ? "open" : ""}" data-faq-item="${esc(item.id)}">
                <button
                  type="button"
                  class="mos-faq-trigger"
                  aria-expanded="${idx === 0 ? "true" : "false"}"
                  aria-controls="mos-faq-panel-${esc(item.id)}"
                  data-faq-toggle="${esc(item.id)}"
                >
                  <span>${esc(item.question)}</span>
                  <span class="mos-faq-icon" aria-hidden="true">${idx === 0 ? "&minus;" : "+"}</span>
                </button>
                <div
                  class="mos-faq-panel"
                  id="mos-faq-panel-${esc(item.id)}"
                  ${idx === 0 ? "" : "hidden"}
                >
                  <p>${esc(item.answer)}</p>
                </div>
              </div>`
          ).join("")}
        </div>
      </div>
    </section>
  `;
}

export function bindFaqEvents(root) {
  if (!root) return { cleanup: () => {} };
  const buttons = Array.from(root.querySelectorAll("[data-faq-toggle]"));

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-faq-toggle");
      const currentItem = root.querySelector(`[data-faq-item="${targetId}"]`);
      const wasOpen = currentItem?.classList.contains("open");

      root.querySelectorAll("[data-faq-item]").forEach((item) => {
        const id = item.getAttribute("data-faq-item");
        const trigger = item.querySelector("[data-faq-toggle]");
        const panel = item.querySelector(".mos-faq-panel");
        const icon = item.querySelector(".mos-faq-icon");
        const shouldOpen = !wasOpen && id === targetId;

        item.classList.toggle("open", shouldOpen);
        trigger?.setAttribute("aria-expanded", String(shouldOpen));
        if (panel) panel.hidden = !shouldOpen;
        if (icon) icon.innerHTML = shouldOpen ? "&minus;" : "+";
      });
    });
  });

  return { cleanup: () => {} };
}
