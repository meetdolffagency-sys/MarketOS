import { hydrateLandingExchangeRates } from "./currency.js";
import { renderNavigation, renderScrollProgress, bindNavigationEvents } from "./scenes/Navigation.js";
import { renderMarketOSLogoSceneHtml } from "./scenes/MarketOSLogoScene.js";
import { renderProblemSceneHtml } from "./scenes/ProblemScene.js";
import { renderMarketplaceShowcaseHtml, bindMarketplaceShowcaseEvents } from "./scenes/MarketplaceShowcaseScene.js";
import { renderEcosystemSceneHtml, bindEcosystemEvents } from "./scenes/EcosystemScene.js";
import { renderCommandCenterSceneHtml, bindCommandCenterEvents } from "./scenes/CommandCenterScene.js";
import { renderAutomationSceneHtml, bindAutomationSceneEvents } from "./scenes/AutomationScene.js";
import { renderPricingSectionHtml, bindPricingEvents } from "./scenes/PricingSection.js";
import { renderTrustSectionHtml } from "./scenes/TrustSection.js";
import { renderFaqSectionHtml, bindFaqEvents } from "./scenes/FaqSection.js";
import { renderFooterSectionHtml, bindFooterEvents } from "./scenes/Footer.js";
import { renderLiquidFiltersSvg } from "./scenes/LiquidWebGL.js";
import { mountRevealAnimations } from "./scenes/Reveal.js";
import { mountThreeDHeroStage } from "./scenes/ThreeDHero.js";

let activeLandingCleanup = null;

function renderLiquidDivider(accent = "violet") {
  return `
    <div class="mos-liquid-divider mos-liquid-divider-${accent}" aria-hidden="true">
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none">
        <path data-liquid-wave d="M0,28 C360,44 1080,12 1440,28 L1440,56 L0,56 Z"></path>
      </svg>
    </div>
  `;
}

export function cleanupLandingExperience() {
  if (typeof activeLandingCleanup === "function") {
    try {
      activeLandingCleanup();
    } catch {
      // Ignore cleanup errors on removed DOM nodes
    }
    activeLandingCleanup = null;
  }
}

export function renderLandingPage(
  root,
  {
    isAuthenticated = false,
    activeTierId = "",
    billingStatusText = "",
    onOpenAuth,
    onOpenDashboard,
    onExploreSection,
    onSelectPlanCheckout
  }
) {
  cleanupLandingExperience();

  root.innerHTML = `
    <div class="mos-page" id="mos-page">
      ${renderLiquidFiltersSvg()}
      <div class="mos-3d-stage" id="mos-3d-stage" aria-hidden="true"></div>

      ${renderNavigation({ isAuthenticated })}
      ${renderScrollProgress()}

      <main class="mos-story-main">
        ${renderMarketOSLogoSceneHtml(isAuthenticated)}
        ${renderLiquidDivider("blue")}
        ${renderProblemSceneHtml()}
        ${renderLiquidDivider("violet")}
        ${renderEcosystemSceneHtml(isAuthenticated)}
        ${renderLiquidDivider("blue")}
        ${renderCommandCenterSceneHtml(isAuthenticated)}
        ${renderMarketplaceShowcaseHtml(isAuthenticated)}
        ${renderAutomationSceneHtml()}
        ${renderLiquidDivider("violet")}
        ${renderPricingSectionHtml({ isAuthenticated, activeTierId, billingStatusText })}
        ${renderTrustSectionHtml()}
        ${renderFaqSectionHtml()}
        ${renderFooterSectionHtml(isAuthenticated)}
      </main>
    </div>
  `;

  const scrollToSection = (id) => {
    const drawer = document.getElementById("mos-mobile-drawer");
    const menuBtn = document.getElementById("mos-mobile-toggle");
    if (drawer) drawer.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  bindNavigationEvents(root, { isAuthenticated, onOpenAuth, onOpenDashboard, scrollToSection });
  const marketCtrl = bindMarketplaceShowcaseEvents(root, { isAuthenticated, onOpenAuth, onOpenDashboard });
  const ecoCtrl = bindEcosystemEvents(root, { isAuthenticated, onOpenAuth, onOpenDashboard });
  bindCommandCenterEvents(root, { isAuthenticated, onOpenAuth, onOpenDashboard });
  const autoCtrl = bindAutomationSceneEvents(root);
  const pricingCtrl = bindPricingEvents(root, {
    isAuthenticated,
    activeTierId,
    billingStatusText,
    onOpenAuth,
    onExploreSection,
    onSelectPlanCheckout
  });
  const faqCtrl = bindFaqEvents(root);
  bindFooterEvents(root, { isAuthenticated, onOpenAuth, onOpenDashboard, scrollToSection });

  document.getElementById("mos-hero-explore")?.addEventListener("click", () => scrollToSection("scene-problem"));
  document.getElementById("mos-intro-scroll-btn")?.addEventListener("click", () => scrollToSection("scene-problem"));
  document.getElementById("mos-hero-start")?.addEventListener("click", () => {
    if (isAuthenticated) onOpenDashboard("overview");
    else onOpenAuth("signup");
  });

  const pageEl = document.getElementById("mos-page");
  const stageEl = document.getElementById("mos-3d-stage");

  const unmountReveals = mountRevealAnimations(root, { pageEl });
  const unmount3d = mountThreeDHeroStage({
    pageEl,
    canvasHostEl: stageEl,
    onSceneProgress: (st) => {
      if (st.activeId === "scene-automation") {
        autoCtrl?.setStageByScroll?.(st.localProgress);
      }
    }
  });

  // Hydrate live exchange rates without blocking initial paint
  hydrateLandingExchangeRates();

  activeLandingCleanup = () => {
    unmountReveals();
    unmount3d();
    marketCtrl.cleanup();
    ecoCtrl.cleanup();
    pricingCtrl.cleanup();
    faqCtrl.cleanup();
  };

  return activeLandingCleanup;
}

export const renderLuxuryLandingPage = renderLandingPage;
