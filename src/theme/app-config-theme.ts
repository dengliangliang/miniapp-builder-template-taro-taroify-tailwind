import { tokens } from "./tokens";

export const appConfigTheme = {
  backgroundColor: tokens.theme.light.color.surface.page,
  navigationBarBackgroundColor: tokens.theme.light.color.surface.card,
  navigationBarTextStyle: "black",
  backgroundTextStyle: "light",
} as const;
