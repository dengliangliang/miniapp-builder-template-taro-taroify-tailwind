import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateTokenSources } from "../../../scripts/token-source-validator.mjs";
import {
  ensureCssVariableStructure,
  ensureDirectoryHasFiles,
  ensureNoForbiddenImportPatterns,
  ensurePathExists,
  ensureScssTokenStructure,
  ensureStructuredMapping,
  ensureStructuredObjectMapping,
  ensureThemeFileStructure,
  ensureTemplateConfigShape,
  ensureTsTokenStructure,
  readJsonFile,
  runNodeStep,
  runNpmStep,
} from "../../../scripts/template-prepublish-utils.mjs";

const templateRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const repoRoot = path.resolve(templateRoot, "..", "..");

const expectedTemplate = {
  id: "taro-react-taroify-tailwind",
  templatePath: "starter-templates/taro-react-taroify-tailwind",
};

const config = readJsonFile(templateRoot, "template.config.json");

console.log("Running taro-react-taroify-tailwind prepublish checks...");

runNodeStep(
  "template contract",
  path.join(repoRoot, "scripts", "check-template-contract.mjs"),
  repoRoot,
);

ensureTemplateConfigShape(config, expectedTemplate);
ensurePathExists(templateRoot, "style-dictionary.config.mjs");
ensurePathExists(templateRoot, "package.json");
ensurePathExists(templateRoot, "weapp-tailwindcss.config.ts");
ensurePathExists(templateRoot, "postcss.config.cjs");
ensurePathExists(templateRoot, "src/styles/tailwind.css");
ensurePathExists(templateRoot, "src/components/AppIcon.tsx");
ensurePathExists(templateRoot, "src/theme/taroify-theme.ts");
ensurePathExists(templateRoot, "src/theme/app-config-theme.ts");

ensureNoForbiddenImportPatterns(
  templateRoot,
  ["src", "config"],
  [
    {
      pattern:
        /from\s+["'][^"']*tokens\/(?:base|light|dark|brand-default)\.json["']/,
      label: "runtime code must not import source token JSON",
    },
    {
      pattern:
        /require\(\s*["'][^"']*tokens\/(?:base|light|dark|brand-default)\.json["']\s*\)/,
      label: "runtime code must not require source token JSON",
    },
  ],
);

runNpmStep("typecheck", ["run", "typecheck"], templateRoot);
runNpmStep("build:weapp", ["run", "build:weapp"], templateRoot);

const tokenWarnings = validateTokenSources(templateRoot, expectedTemplate.id);
for (const warning of tokenWarnings) {
  console.warn(`[token warning] ${warning.message}`);
}

ensureCssVariableStructure(templateRoot, "src/theme/tokens.css", {
  requiredScopeMarkers: [":root", "page"],
  requiredVariablePrefixes: ["global-color-", "global-space-", "theme-"],
  allowedVariablePrefixes: ["global-", "theme-"],
});
ensureScssTokenStructure(templateRoot, "src/theme/tokens.scss", {
  requiredVariablePrefixes: [
    "global-color-",
    "global-space-",
    "global-typography-",
    "theme-",
  ],
});
ensureTsTokenStructure(templateRoot, "src/theme/tokens.ts", {
  requiredTopLevelKeys: ["global", "theme"],
  requiredNestedMarkers: [
    "color:",
    "space:",
    "radius:",
    "shadow:",
    "typography:",
    "brandDefault:",
  ],
});
ensureStructuredObjectMapping(templateRoot, "src/theme/app-config-theme.ts", {
  requiredMarkers: [
    "export const appConfigTheme",
    'from "./tokens"',
    "backgroundColor: tokens.theme.light.color.surface.page",
    "tokens.theme.light.color.surface.card",
  ],
  minimumTokenReferences: 1,
});
ensureStructuredObjectMapping(templateRoot, "src/theme/taroify-theme.ts", {
  requiredMarkers: [
    "export const taroifyTheme",
    "tokens.theme.brandDefault.component.taroify",
  ],
  minimumTokenReferences: 4,
});
ensureStructuredMapping(templateRoot, "config/index.ts", {
  requiredMarkers: [
    "UnifiedViteWeappTailwindcssPlugin",
    "weappTailwindcssOptions",
    "vitePlugins: weappTailwindcssPlugins",
    "sassLoaderOption",
    'silenceDeprecations: ["legacy-js-api"]',
  ],
  minimumVarUsages: 0,
  variableNeedle: "weappTailwindcssPlugins",
});
ensureStructuredMapping(templateRoot, "src/styles/tailwind.css", {
  requiredMarkers: [
    '@import "tailwindcss";',
    '@import "weapp-tailwindcss/css";',
  ],
  minimumVarUsages: 0,
  variableNeedle: "weapp-tailwindcss",
});
ensureStructuredMapping(templateRoot, "src/pages/index/index.scss", {
  requiredMarkers: ['@use "../../theme/tokens.scss" as *;'],
  minimumVarUsages: 0,
  variableNeedle: "$global-",
});
ensureStructuredMapping(templateRoot, "postcss.config.cjs", {
  requiredMarkers: [
    "@tailwindcss/postcss",
    "weapp-tailwindcss/postcss-html-transform",
  ],
  minimumVarUsages: 0,
  variableNeedle: "weapp-tailwindcss",
});
ensureStructuredMapping(templateRoot, "package.json", {
  requiredMarkers: [
    '"weapp-tailwindcss"',
    '"tailwind:patch": "weapp-tw patch"',
    '"postinstall": "npm run tailwind:patch"',
  ],
  minimumVarUsages: 0,
  variableNeedle: "weapp-tailwindcss",
});
ensureStructuredObjectMapping(templateRoot, "weapp-tailwindcss.config.ts", {
  requiredMarkers: [
    "weappTailwindcssOptions",
    'appType: "taro"',
    "cssEntries:",
    "src/styles/tailwind.css",
    "rem2rpx: true",
  ],
  minimumTokenReferences: 0,
  tokenNeedle: "appType",
});
ensureStructuredMapping(templateRoot, "src/theme/icons/manifest.ts", {
  requiredMarkers: ["iconManifest", "src:"],
  minimumVarUsages: 0,
  variableNeedle: "src:",
});
ensureStructuredMapping(templateRoot, "src/components/AppIcon.tsx", {
  requiredMarkers: ["../theme/icons/manifest", "iconManifest"],
  minimumVarUsages: 0,
  variableNeedle: "iconManifest",
});
ensureThemeFileStructure(templateRoot, "src/theme/themes/light.css", {
  requiredScopeMarkers: [":root", '[data-theme="light"]'],
  requiredVariablePrefixes: ["theme-light-"],
});
ensureThemeFileStructure(templateRoot, "src/theme/themes/dark.css", {
  requiredScopeMarkers: ['[data-theme="dark"]'],
  requiredVariablePrefixes: ["theme-dark-"],
});
ensureThemeFileStructure(templateRoot, "src/theme/themes/brand-default.css", {
  requiredScopeMarkers: [":root", '[data-brand="default"]'],
  requiredVariablePrefixes: ["theme-brand-default-"],
});
ensureDirectoryHasFiles(templateRoot, "src/theme/icons/assets", (entry) =>
  entry.endsWith(".svg"),
);

console.log("\ntaro-react-taroify-tailwind prepublish checks passed.");
