import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "dist/**", "out/**", "src/vendor/**"]
  },
  ...nextVitals
];

export default eslintConfig;
