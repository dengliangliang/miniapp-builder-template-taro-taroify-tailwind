import path from "node:path";
import type { UserDefinedOptions } from "weapp-tailwindcss";

export const weappTailwindcssOptions: UserDefinedOptions = {
  appType: "taro",
  cssEntries: [path.resolve(process.cwd(), "src/styles/tailwind.css")],
  rem2rpx: true,
};

export default weappTailwindcssOptions;
