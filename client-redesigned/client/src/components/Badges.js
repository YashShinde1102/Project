// Status/priority indicators styled as printed labels (bordered, uppercase,
// square corners) rather than chat-style filled pills — consistent with
// the case-file spine on each card.

const statusColors = {
  Open: "text-amber-800 border-amber-300 dark:text-amber-300 dark:border-amber-700",
  "In Progress": "text-sky-800 border-sky-300 dark:text-sky-300 dark:border-sky-700",
  Resolved: "text-emerald-800 border-emerald-300 dark:text-emerald-300 dark:border-emerald-700",
};

const priorityColors = {
  Low: "text-stone-600 border-stone-300 dark:text-stone-300 dark:border-stone-600",
  Medium: "text-orange-800 border-orange-300 dark:text-orange-300 dark:border-orange-700",
  High: "text-red-800 border-red-300 dark:text-red-300 dark:border-red-700",
};

export function StatusBadge({ status }) {
  return (
    <span className={`tag ${statusColors[status] || ""}`}>
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  return (
    <span className={`tag ${priorityColors[priority] || ""}`}>
      {priority}
    </span>
  );
}

export function OverdueBadge() {
  return (
    <span className="tag" style={{ background: "var(--accent)", borderColor: "var(--accent)", color: "#fff" }}>
      Overdue
    </span>
  );
}
