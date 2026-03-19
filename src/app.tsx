import type { PropsWithChildren } from "react";
import { useLaunch } from "@tarojs/taro";
import "./styles/tailwind.css";
import "./theme/tokens.css";
import "./theme/themes/light.css";
import "./theme/themes/dark.css";
import "./theme/themes/brand-default.css";
import "./app.scss";

function App({ children }: PropsWithChildren) {
  useLaunch(() => {
    console.log("miniapp-builder Taro template launched");
  });

  return children;
}

export default App;
