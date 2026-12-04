// One small helper shared by every tab module, so none of them has to repeat
// createElement, then textContent, then classList for each element.
export function element(tag, text = "", className = "") {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
