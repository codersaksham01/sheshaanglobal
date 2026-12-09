import { ClipboardList, Download, LayoutGrid, List, Search, X } from "lucide-react";
import { trackTradeEvent } from "@/lib/analytics";
import { BROCHURE_URL } from "@/lib/site";

export type SortMode = "default" | "name-asc" | "hs-asc";
export type ViewMode = "grid" | "list";

export function CatalogueToolbar({
  heading,
  totalCount,
  filteredCount,
  search,
  onSearchChange,
  availableForms,
  selectedForm,
  onFormChange,
  sort,
  onSortChange,
  view,
  onViewChange,
  hasActiveFilters,
  onClearFilters,
  inquiryCount,
  onOpenInquiryList,
}: {
  heading: string;
  totalCount: number;
  filteredCount: number;
  search: string;
  onSearchChange: (value: string) => void;
  availableForms: string[];
  selectedForm: string;
  onFormChange: (value: string) => void;
  sort: SortMode;
  onSortChange: (value: SortMode) => void;
  view: ViewMode;
  onViewChange: (value: ViewMode) => void;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  inquiryCount: number;
  onOpenInquiryList: () => void;
}) {
  return (
    <div className="cat-toolbar">
      <div className="cat-toolbar-top">
        <div>
          <p className="sg-mock-label">Commodity Catalogue</p>
          <h2>
            {heading} <em>Specifications &amp; Supply</em>
          </h2>
          <p className="cat-count" role="status">
            Showing {filteredCount} of {totalCount} verified commodities
          </p>
        </div>
        <div className="cat-toolbar-actions">
          <button
            type="button"
            className="sg-button sg-button-outline cat-list-trigger"
            onClick={onOpenInquiryList}
          >
            <ClipboardList size={16} aria-hidden="true" />
            Procurement List ({inquiryCount})
          </button>
          <a
            href={BROCHURE_URL}
            download
            className="sg-button sg-button-outline"
            onClick={() =>
              trackTradeEvent("catalogue_download", {
                source: "category_toolbar",
                category: heading,
              })
            }
          >
            <Download size={16} aria-hidden="true" />
            Download Catalogue
          </a>
        </div>
      </div>

      <div className="cat-toolbar-controls">
        <label className="cat-search-field">
          <span className="sr-only">Search commodities in {heading}</span>
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${heading.toLowerCase()}, varieties or HS code…`}
          />
        </label>

        {availableForms.length > 1 && (
          <label className="cat-select-field">
            <span className="sr-only">Filter by product form</span>
            <select value={selectedForm} onChange={(e) => onFormChange(e.target.value)}>
              <option value="">All product forms</option>
              {availableForms.map((form) => (
                <option key={form} value={form}>
                  {form}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className="cat-select-field">
          <span className="sr-only">Sort commodities</span>
          <select value={sort} onChange={(e) => onSortChange(e.target.value as SortMode)}>
            <option value="default">Sort: Featured order</option>
            <option value="name-asc">Sort: Name (A–Z)</option>
            <option value="hs-asc">Sort: HS Code</option>
          </select>
        </label>

        <div className="cat-view-toggle" role="group" aria-label="Catalogue view mode">
          <button
            type="button"
            aria-pressed={view === "grid"}
            aria-label="Grid view"
            onClick={() => onViewChange("grid")}
          >
            <LayoutGrid size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-pressed={view === "list"}
            aria-label="Compact list view"
            onClick={() => onViewChange("list")}
          >
            <List size={16} aria-hidden="true" />
          </button>
        </div>

        {hasActiveFilters && (
          <button type="button" className="cat-clear-btn" onClick={onClearFilters}>
            <X size={14} aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
