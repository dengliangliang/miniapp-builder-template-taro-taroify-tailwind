import { Image } from "@tarojs/components";
import type { CSSProperties } from "react";
import {
  iconManifest,
  type AppIconName,
  type AppIconTone,
} from "../theme/icons/manifest";

type AppIconSize = "sm" | "md" | "lg";

const iconSizes: Record<AppIconSize, CSSProperties> = {
  sm: {
    width: "var(--global-icon-size-sm)",
    height: "var(--global-icon-size-sm)",
  },
  md: {
    width: "var(--global-icon-size-md)",
    height: "var(--global-icon-size-md)",
  },
  lg: {
    width: "var(--global-icon-size-lg)",
    height: "var(--global-icon-size-lg)",
  },
};

export default function AppIcon({
  name,
  tone = "default",
  size = "md",
}: {
  name: AppIconName;
  tone?: AppIconTone;
  size?: AppIconSize;
}) {
  return (
    <Image
      mode="aspectFit"
      src={iconManifest[name][tone].src}
      style={iconSizes[size]}
    />
  );
}
