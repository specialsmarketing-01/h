/**
 * All scripts under `public/assets/js/` used by the static template.
 * Load order is preserved (jQuery → vendors → GSAP stack → i18n → main).
 */
export const TEMPLATE_SCRIPTS = [
  "/assets/js/plugins/jquery-3.7.1.min.js",
  "/assets/js/plugins/bootstrap.bundle.min.js",
  "/assets/js/plugins/isotope.pkg.min.js",
  "/assets/js/plugins/jquery.slick.min.js",
  "/assets/js/plugins/swiper.min.js",
  "/assets/js/plugins/lightgallery.min.js",
  "/assets/js/plugins/locomotive-scroll.js",
  "/assets/js/plugins/pagination.min.js",
  "/assets/js/plugins/ScrollSmoother.min.js",
  "/assets/js/plugins/SplitText.min.js",
  "/assets/js/plugins/ScrollTrigger.min.js",
  "/assets/js/plugins/ScrollToPlugin.min.js",
  "/assets/js/plugins/gsap.min.js",
  "/assets/js/i18n.js",
  "/assets/js/main.js",
] as const;
