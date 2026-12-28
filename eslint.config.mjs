import powerbiVisualsConfigs from "eslint-plugin-powerbi-visuals";
import tseslint from "typescript-eslint";

export default [
    powerbiVisualsConfigs.configs.recommended,
    ...tseslint.configs.recommended,
    {
        ignores: ["node_modules/**", "dist/**", ".vscode/**", ".tmp/**", "assets/**", "style/**", ".github/**"],
    },
];
