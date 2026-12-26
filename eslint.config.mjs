import coreWebVitals from "eslint-config-next/core-web-vitals";

const config = [
  { ignores: [".next/**", "node_modules/**", ".agents/**", "next-env.d.ts"] },
  ...coreWebVitals,
  {
    rules: {
      "react/no-unescaped-entities": "off",
      // New in the Next 16 preset; existing code predates them. Kept visible as
      // warnings so the security upgrade doesn't rewrite unrelated UI code.
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
      "@next/next/no-html-link-for-pages": "warn",
    },
  },
];

export default config;
