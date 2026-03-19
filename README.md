# Taro Starter Template

This starter is the official `miniapp-builder` Taro route:

- Taro 4
- React + TypeScript
- Taroify
- Tailwind CSS
- weapp-tailwindcss
- Style Dictionary token pipeline
- Tokens Studio compatible token sources
- Iconify subset pipeline with a single AppIcon wrapper

Use this as the second official route after the `uni-app`/`unibest` line.

Theme source of truth lives in `tokens/*.json`, and generated outputs land in `src/theme/` and `src/theme/themes/`.

## Commands

- `npm install`
- `npm run build:weapp`
- `npm run build:h5`
- `npm run typecheck`
- `npm run tokens:build`
- `npm run icons:build`
- `npm run design:build`
- `npm run prepublish:check`
- `npm run starter:ci-gate -- --target taro-react-taroify-tailwind`

## Gate

This starter is designed to work with the reusable gate workflow hosted in:

- `dengliangliang/miniapp-builder-workflows`

If you publish this starter as its own repository, keep these files:

- `template.config.json`
- `AI_RULES.md`
- `tokens/*`
- `src/theme/*`
- `.github/workflows/gate.yml`

The gate entrypoint is:

- `npm run starter:ci-gate -- --target taro-react-taroify-tailwind`
