/**
 * Global template styles under `public/assets/css/`.
 * Order: Bootstrap and vendor plugins first, theme `style.css` last so it wins cascades.
 */
export const TEMPLATE_STYLESHEETS = [
  "/assets/css/plugins/bootstrap.min.css",
  "/assets/css/plugins/fontawesome.min.css",
  "/assets/css/plugins/lightgallery.min.css",
  "/assets/css/plugins/locomotive-scroll.css",
  "/assets/css/plugins/swiper.min.css",
  "/assets/css/style.css",
] as const;
