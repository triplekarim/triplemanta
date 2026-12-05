// Line emblems for each product `icon`: 24x24 paths, drawn as strokes. Used by the product art and the navbar menu.
export const EMBLEMS: Record<string, string[]> = {
  // stacked layers: the framework everything sits on
  layers: ["M12 3 2.5 8 12 13l9.5-5z", "M2.5 12 12 17l9.5-5", "M2.5 16 12 21l9.5-5"],
  // blaster silhouette with a bolt
  blaster: ["M3 9h12l2-2h3v4h-3l-1 1H9l-1.5 5H4.5L6 12H3z", "M19 15h3", "M17.5 17.5l2 1"],
  menu: ["M4 5h16v14H4z", "M4 9h16", "M8 13h4", "M8 16h7"],
  ai: ["M12 3a4 4 0 0 1 4 4v1a4 4 0 0 1-8 0V7a4 4 0 0 1 4-4z", "M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2", "M9.5 7.5h.01", "M14.5 7.5h.01"],
  vehicle: ["M3 13l3-5h12l3 5", "M2 13h20v4H2z", "M6 17v2", "M18 17v2"],
  bot: ["M5 8h14v11H5z", "M12 4v4", "M9 13h.01", "M15 13h.01", "M9 16h6"],
  raid: ["M5 21V4", "M5 4h11l-2 4 2 4H5"],
  list: ["M8 6h12", "M8 12h12", "M8 18h12", "M4 6h.01", "M4 12h.01", "M4 18h.01"],
  jetpack: ["M8 4h3v12H8z", "M13 4h3v12h-3z", "M11 8h2", "M9.5 18v3", "M14.5 18v3"],
  tag: ["M4 7h16v6H4z", "M12 13v3", "M9 19a3 3 0 0 1 6 0"],
  trophy: ["M8 4h8v5a4 4 0 0 1-8 0z", "M8 6H5a3 3 0 0 0 3 4", "M16 6h3a3 3 0 0 1-3 4", "M12 13v4", "M8 20h8"],
  vault: ["M4 4h16v16H4z", "M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0", "M12 9v-1", "M7 20v1", "M17 20v1"],
  // a sliding door half open, with a keycard at the reader
  keycard: ["M3 21V4h12v17", "M6 7h3v14H6z", "M12 7h0v14", "M18 9h3v6h-3z", "M17 14h5"],
};
