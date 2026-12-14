// Barrel export for schema builders — re-exports from data/schemas.ts
// This allows routes to import from @/lib/schemas instead of relative paths.
export {
  buildB2BFaqs,
  buildCorporationSchema,
  getOriginGeoCoordinates,
  buildProductImageObject,
  buildExportClearanceHowToSchema,
  buildRegulatoryAnnouncementSchema,
  buildTradeCorridorSchema,
  buildProductBreadcrumbSchema,
  buildProductFaqSchema,
  buildCategoryCollectionSchema,
  buildWebSiteSchema,
  buildProductSchema,
  buildWebPageSchema,
} from "../../data/schemas";
