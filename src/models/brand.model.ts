import type { GallerySectionSlot } from "./case-study.model";

/**
 * Represents a single color swatch inside a brand identity system.
 */
export interface BrandColorSwatch {
  name: string;
  hex: string;
  usage?: string;
}

/**
 * Represents a typeface specification inside a brand identity system.
 */
export interface BrandTypographySpec {
  fontName: string;
  role: string;
  notes?: string;
}

/**
 * Represents a curated brand artifact image displayed in the editorial gallery.
 */
export interface BrandGalleryItem {
  imageUrl: string;
  alt: string;
  caption?: string;
  section?: GallerySectionSlot;
}

/**
 * Investor-oriented brand positioning, visual system, and gallery details.
 */
export interface BrandDetail {
  brandThesis?: string;
  industry?: string;
  brandTone?: string;
  challenge?: string;
  artDirection?: string;
  applications?: string[];
  impact?: string;
  colorPalette?: BrandColorSwatch[];
  typography?: BrandTypographySpec[];
  gallery?: BrandGalleryItem[];
}
