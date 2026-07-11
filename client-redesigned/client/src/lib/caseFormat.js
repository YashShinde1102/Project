// Shared conventions for the "case file" presentation used across
// complaint cards: a short mono reference id and a spine color that
// matches the status badge, so the left edge of a card is scannable
// on its own.

const STATUS_SPINE = {
  Open: "#b45309",
  "In Progress": "#3b82c4",
  Resolved: "#0d8f6e",
};

export function spineColor(status) {
  return STATUS_SPINE[status] || "var(--border)";
}

export function caseId(complaint) {
  const prefix = (complaint.category || "GEN").slice(0, 3).toUpperCase();
  const suffix = (complaint._id || "").slice(-4).toUpperCase();
  return `${prefix}-${suffix}`;
}
