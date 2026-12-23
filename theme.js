// Color themes for every page. Load this in <head>, before the styles, so that the
// saved theme is applied before the page is drawn. The rules that use the
// interaction colors are in theme.css.
//
// Interaction colors:
//   --on-fill       text on dark buttons and the navigation bar (--border)
//   --hover         background of dark buttons and navigation links on hover
//   --on-hover      text on --hover
//   --accent-hover  background of accent-colored buttons on hover
//   --row-hover     answers and list rows on hover
//   --row-selected  chosen answers
//   --highlight     text selected with the cursor
//   --shade         mixed into category-colored buttons on hover
const THEMES = {
  sepia: {
    '--bg': '#f5f0e8', '--text': '#1a1a1a', '--text-light': '#4a4a4a', '--accent': '#8b0000', '--border': '#2a2a2a', '--border-light': '#c0b8a8', '--card-bg': '#faf8f4',
    '--cat-governance': '#1a3a5c', '--cat-economy': '#2d5016', '--cat-world': '#5c3a1a', '--cat-culture': '#4a1a5c',
    '--on-fill': '#f5f0e8', '--hover': '#8b0000', '--on-hover': '#f5f0e8', '--accent-hover': '#a81c1c', '--row-hover': '#f1eee8', '--row-selected': '#e4c6c3', '--highlight': '#d7ada7', '--shade': '#ffffff'
  },
  dark: {
    '--bg': '#1a1215', '--text': '#e8e0d8', '--text-light': '#a09890', '--accent': '#c0392b', '--border': '#4a2a30', '--border-light': '#4a3a3e', '--card-bg': '#2a1e22',
    '--cat-governance': '#4a7ab0', '--cat-economy': '#5a9a3a', '--cat-world': '#b07a3a', '--cat-culture': '#9a5ab0',
    '--on-fill': '#e8e0d8', '--hover': '#b03427', '--on-hover': '#fff8f0', '--accent-hover': '#9c2d22', '--row-hover': '#382b2f', '--row-selected': '#572625', '--highlight': '#6d2620', '--shade': '#000000'
  },
  cold: {
    '--bg': '#e8ecf0', '--text': '#1a2030', '--text-light': '#4a5568', '--accent': '#2c5282', '--border': '#2d3748', '--border-light': '#a0aec0', '--card-bg': '#f0f4f8',
    '--cat-governance': '#2c5282', '--cat-economy': '#2a6b3a', '--cat-world': '#7a5a2a', '--cat-culture': '#5a3a7a',
    '--on-fill': '#e8ecf0', '--hover': '#2f62a0', '--on-hover': '#e8ecf0', '--accent-hover': '#3a6cab', '--row-hover': '#e3e9ef', '--row-selected': '#c9d4e0', '--highlight': '#b3c1d1', '--shade': '#000000'
  },
  ink: {
    '--bg': '#fafaf5', '--text': '#111111', '--text-light': '#555555', '--accent': '#000000', '--border': '#111111', '--border-light': '#cccccc', '--card-bg': '#ffffff',
    '--cat-governance': '#003366', '--cat-economy': '#006633', '--cat-world': '#663300', '--cat-culture': '#660033',
    '--on-fill': '#fafaf5', '--hover': '#4d4d4d', '--on-hover': '#fafaf5', '--accent-hover': '#4d4d4d', '--row-hover': '#f7f7f7', '--row-selected': '#cccccc', '--highlight': '#b4b4b0', '--shade': '#ffffff'
  },
  rosewood: {
    '--bg': '#f5ebe0', '--text': '#2a1a1e', '--text-light': '#6b4a52', '--accent': '#6b3a4a', '--border': '#3a2228', '--border-light': '#c8a8b0', '--card-bg': '#faf2ee',
    '--cat-governance': '#3a4a6b', '--cat-economy': '#3a6b3a', '--cat-world': '#6b4a2a', '--cat-culture': '#6b2a5a',
    '--on-fill': '#f5ebe0', '--hover': '#864a5e', '--on-hover': '#f5ebe0', '--accent-hover': '#864a5e', '--row-hover': '#f2e6e4', '--row-selected': '#ddcdcd', '--highlight': '#ceb9b6', '--shade': '#000000'
  },
  lavender: {
    '--bg': '#f0eaf5', '--text': '#2a2535', '--text-light': '#5a5068', '--accent': '#8e7aa0', '--border': '#2a2535', '--border-light': '#b8a8c8', '--card-bg': '#f8f4fa',
    '--cat-governance': '#3a5a8c', '--cat-economy': '#3a6a2a', '--cat-world': '#7a4a1a', '--cat-culture': '#6a3a8c',
    '--on-fill': '#f0eaf5', '--hover': '#6f5a85', '--on-hover': '#fff8f0', '--accent-hover': '#6f5a85', '--row-hover': '#eee8f2', '--row-selected': '#e3dce8', '--highlight': '#c7bbd1', '--shade': '#000000'
  },
  telegraph: {
    '--bg': '#d9cdb4', '--text': '#2a2e24', '--text-light': '#5c6b4f', '--accent': '#5c6b4f', '--border': '#2a2e24', '--border-light': '#a89e88', '--card-bg': '#e4dac4',
    '--cat-governance': '#3a5a3a', '--cat-economy': '#4a6a2a', '--cat-world': '#6a5a2a', '--cat-culture': '#5a3a5a',
    '--on-fill': '#d9cdb4', '--hover': '#5c6b4f', '--on-hover': '#fff8f0', '--accent-hover': '#48553d', '--row-hover': '#dad0ba', '--row-selected': '#c9c4ad', '--highlight': '#a7a68c', '--shade': '#000000'
  },
  forest: {
    '--bg': '#f0ead6', '--text': '#1a2e24', '--text-light': '#4a6a5a', '--accent': '#2d4a3e', '--border': '#1a2e24', '--border-light': '#b0c4a8', '--card-bg': '#f5f0e0',
    '--cat-governance': '#1a4a5c', '--cat-economy': '#2d6b16', '--cat-world': '#5c4a1a', '--cat-culture': '#4a1a4a',
    '--on-fill': '#f0ead6', '--hover': '#3f6b58', '--on-hover': '#f0ead6', '--accent-hover': '#3f6b58', '--row-hover': '#eae9d7', '--row-selected': '#cdcfc0', '--highlight': '#b9bdab', '--shade': '#000000'
  },
  sandstone: {
    '--bg': '#d4c5a9', '--text': '#2e1f0f', '--text-light': '#6a5a3a', '--accent': '#8b4513', '--border': '#2e1f0f', '--border-light': '#b0a080', '--card-bg': '#e0d4b8',
    '--cat-governance': '#4a3a6b', '--cat-economy': '#4a6b2a', '--cat-world': '#8b4513', '--cat-culture': '#6b2a4a',
    '--on-fill': '#d4c5a9', '--hover': '#8b4513', '--on-hover': '#fff8f0', '--accent-hover': '#6e350c', '--row-hover': '#d8ccaf', '--row-selected': '#cfb797', '--highlight': '#ba9773', '--shade': '#000000'
  }
};

function getThemeName() {
  let name = null;
  try { name = localStorage.getItem('politicalSpectrumTheme'); } catch (e) {}
  return Object.hasOwn(THEMES, name) ? name : 'sepia';
}

function applyTheme(name) {
  const style = document.documentElement.style;
  Object.entries(THEMES[name]).forEach(([key, value]) => style.setProperty(key, value));
}

applyTheme(getThemeName());
