import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

// Native form controls and raw colours are only allowed inside components/.
// Screens compose those components, so a control looks and behaves the same everywhere
// and swapping one (say, the Select) changes it app-wide.
const NATIVE = "^(button|input|select|textarea|dialog|details|summary|progress|meter|datalist|option|form)$";

export default tseslint.config(
  { ignores: ["**/dist/**", "**/.wrangler/**", "**/node_modules/**", "**/worker-configuration.d.ts"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    },
  },
  {
    // SQL lives only in apps/api/src/db (docs/PRODUCT.md): routes and the cron call repository functions.
    // views.ts is exempt until its queries move into db/ after the UI thread's PR lands.
    files: ["apps/api/src/**/*.ts"],
    ignores: ["apps/api/src/db/**", "apps/api/src/routes/views.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: "MemberExpression[property.name='DB'][parent.type='MemberExpression'][parent.property.name=/^(prepare|batch|exec)$/]", message: "Database access belongs in apps/api/src/db." },
      ],
    },
  },
  { files: ["scripts/**/*.mjs"], languageOptions: { globals: { console: "readonly", process: "readonly" } } },
  { files: ["runner/**/*.mjs"], languageOptions: { globals: { console: "readonly", process: "readonly", fetch: "readonly", setTimeout: "readonly", clearTimeout: "readonly", setInterval: "readonly", clearInterval: "readonly" } } },
  {
    files: ["apps/web/src/**/*.{ts,tsx}"],
    plugins: { "react-hooks": reactHooks },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "no-restricted-syntax": [
        "error",
        { selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b|rgba?\\(|hsla?\\(/]", message: "Use a colour token from themes.css, never a raw colour." },
        { selector: "TemplateElement[value.raw=/#[0-9a-fA-F]{3,8}\\b|rgba?\\(/]", message: "Use a colour token from themes.css, never a raw colour." },
        { selector: "Literal[value=/Instrument Sans|Hanken|Inter\\b|Helvetica|Arial/]", message: "Use var(--font-sans); fonts are set per theme in themes.css." },
      ],
    },
  },
  {
    files: ["apps/web/src/screens/**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: `JSXOpeningElement[name.name=/${NATIVE}/]`, message: "Use the component from components/ui instead of a native element." },
        { selector: "Literal[value=/#[0-9a-fA-F]{3,8}\\b|rgba?\\(|hsla?\\(/]", message: "Use a colour token from themes.css, never a raw colour." },
        { selector: "TemplateElement[value.raw=/#[0-9a-fA-F]{3,8}\\b|rgba?\\(/]", message: "Use a colour token from themes.css, never a raw colour." },
        { selector: "Literal[value=/Instrument Sans|Hanken|Inter\\b|Helvetica|Arial/]", message: "Use var(--font-sans); fonts are set per theme in themes.css." },
      ],
    },
  },
);
