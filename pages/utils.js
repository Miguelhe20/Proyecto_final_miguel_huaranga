// Utilidades compartidas por los Page Objects (un solo lugar).
export function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
