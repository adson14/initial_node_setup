"use strict";
// eslint.config.mjs
import globals from "globals";
import tseslint from "typescript-eslint";
import eslint from "@eslint/js";
export default tseslint.config({
    ignores: ["**/node_modules/", "**/dist/", "**/coverage/", "**/*.test.ts"],
}, eslint.configs.recommended, ...tseslint.configs.recommendedTypeChecked, {
    languageOptions: {
        globals: Object.assign(Object.assign({}, globals.node), globals.jest),
        parser: tseslint.parser,
        parserOptions: {
            project: ["./tsconfig.json"],
            ecmaVersion: "latest",
            sourceType: "module",
        },
    },
    plugins: {
        "@typescript-eslint": tseslint.plugin,
    },
    rules: {
        "@typescript-eslint/no-unused-vars": "error",
        "@typescript-eslint/no-floating-promises": "error",
    },
});
