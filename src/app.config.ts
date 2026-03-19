import { appConfigTheme } from "./theme/app-config-theme";

export default defineAppConfig({
  pages: ["pages/index/index"],
  window: {
    navigationBarTitleText: "miniapp-builder",
    backgroundColor: appConfigTheme.backgroundColor,
    navigationBarBackgroundColor: appConfigTheme.navigationBarBackgroundColor,
    navigationBarTextStyle: appConfigTheme.navigationBarTextStyle,
    backgroundTextStyle: appConfigTheme.backgroundTextStyle,
  },
});
