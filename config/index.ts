import { defineConfig, type UserConfigExport } from "@tarojs/cli";
import { UnifiedViteWeappTailwindcssPlugin } from "weapp-tailwindcss/vite";
import devConfig from "./dev";
import prodConfig from "./prod";
import weappTailwindcssOptions from "../weapp-tailwindcss.config";

export default defineConfig<"vite">(async (merge, { mode }) => {
  const weappTailwindcssPlugins =
    UnifiedViteWeappTailwindcssPlugin(weappTailwindcssOptions) ?? [];
  const sassLoaderOption = {
    sassOptions: {
      silenceDeprecations: ["legacy-js-api"],
    },
  } as const;

  const baseConfig: UserConfigExport<"vite"> = {
    projectName: "miniapp-builder-taro-template",
    date: "2026-03-13",
    sourceRoot: "src",
    outputRoot: "dist",
    framework: "react",
    compiler: {
      type: "vite",
      vitePlugins: weappTailwindcssPlugins,
    },
    plugins: [
      "@tarojs/plugin-generator",
      "@tarojs/plugin-platform-weapp",
      "@tarojs/plugin-platform-h5",
    ],
    deviceRatio: {
      640: 2.34 / 2,
      750: 1,
      375: 2,
      828: 1.81 / 2,
    },
    mini: {
      sassLoaderOption,
      postcss: {
        pxtransform: {
          enable: true,
          config: {},
        },
      },
    },
    h5: {
      publicPath: "/",
      staticDirectory: "static",
      sassLoaderOption,
      postcss: {
        autoprefixer: {
          enable: true,
          config: {},
        },
      },
    },
  };

  if (mode === "development") {
    return merge({}, baseConfig, devConfig);
  }

  return merge({}, baseConfig, prodConfig);
});
