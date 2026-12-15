// Code colours for the docs and the homepage. The stock github and dracula
// themes left YAML keys near 2.7:1 in light mode and comments near 3:1 in dark,
// and neither coloured the homepage's YAML keys. Every token here is 4.5:1 or
// better on its background.
const {themes} = require('prism-react-renderer');

function withStyles(base, plain, groups) {
  return {
    plain,
    styles: [
      ...base.styles,
      ...Object.entries(groups).map(([color, types]) => ({types, style: {color}})),
    ],
  };
}

const light = withStyles(
  themes.github,
  {color: '#24292f', backgroundColor: '#f6f8fa'},
  {
    '#57606a': ['comment', 'prolog', 'doctype', 'cdata'],
    '#0550ae': ['key', 'atrule', 'property', 'tag', 'keyword', 'function'],
    '#a0104f': ['string', 'scalar', 'attr-value'],
    '#0b625f': ['number', 'boolean', 'constant', 'variable'],
  },
);

const dark = withStyles(
  themes.dracula,
  {color: '#f8f8f2', backgroundColor: '#282a36'},
  {
    '#a3aed0': ['comment', 'prolog', 'doctype', 'cdata'],
    '#8be9fd': ['key', 'atrule', 'property'],
    '#f1fa8c': ['string', 'scalar', 'attr-value'],
    '#bd93f9': ['number', 'boolean', 'constant'],
  },
);

module.exports = {light, dark};
