// Written by scripts/sync-spec.mjs from the spec repository's meta.json files.
/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
module.exports = {
  "docs": [
    "index",
    {
      "type": "category",
      "label": "Getting Started",
      "items": [
        "getting-started/quickstart",
        "getting-started/examples"
      ],
      "link": {
        "type": "doc",
        "id": "getting-started/index"
      }
    },
    {
      "type": "category",
      "label": "Specification",
      "items": [
        "specification/profile-schema",
        "specification/mcp-declarations",
        "specification/instructions",
        "specification/environment",
        "specification/fragments",
        "specification/inheritance",
        "specification/application",
        "specification/source-resolution",
        "specification/plugin-manifest",
        "specification/exchange",
        "specification/registry"
      ],
      "link": {
        "type": "doc",
        "id": "specification/index"
      }
    },
    {
      "type": "category",
      "label": "Security",
      "items": [
        "security/threat-model",
        "security/trust-boundaries",
        "security/secrets",
        "security/permissions",
        "security/integrity",
        "security/instruction-injection",
        "security/skill-injection",
        "security/exchange",
        "security/registry",
        "security/crypto-map"
      ],
      "link": {
        "type": "doc",
        "id": "security/index"
      }
    },
    {
      "type": "category",
      "label": "Extensions",
      "items": [
        "extensions/extension-points",
        "extensions/exchange",
        "extensions/registry",
        {
          "type": "category",
          "label": "v2 Design Sketches (pre-HEP)",
          "collapsed": false,
          "items": [
            "extensions/hooks",
            "extensions/compiler-targets"
          ]
        }
      ],
      "link": {
        "type": "doc",
        "id": "extensions/index"
      }
    },
    {
      "type": "category",
      "label": "Reference",
      "items": [
        "reference/terminology",
        "reference/architecture",
        "reference/principles"
      ],
      "link": {
        "type": "doc",
        "id": "reference/index"
      }
    }
  ]
};
