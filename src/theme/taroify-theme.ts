import { tokens } from "./tokens";

export const taroifyTheme = {
  primaryColor: tokens.theme.brandDefault.component.taroify.primary,
  buttonPrimaryBackgroundColor:
    tokens.theme.brandDefault.component.taroify.primary,
  buttonPrimaryBorderColor: tokens.theme.brandDefault.component.taroify.primary,
  buttonPrimaryColor: tokens.theme.brandDefault.component.taroify.primaryText,
  buttonBorderRadius: tokens.theme.brandDefault.component.taroify.radius,
} as const;
