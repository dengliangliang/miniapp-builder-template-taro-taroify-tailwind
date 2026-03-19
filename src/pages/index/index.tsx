import { Button, ConfigProvider } from "@taroify/core";
import { Text, View } from "@tarojs/components";
import AppIcon from "../../components/AppIcon";
import { taroifyTheme } from "../../theme/taroify-theme";
import "./index.scss";

export default function IndexPage() {
  return (
    <ConfigProvider theme={taroifyTheme}>
      <View className="page-shell flex min-h-screen items-center justify-center p-6">
        <View className="hero-card w-full max-w-md">
          <View className="eyebrow-row">
            <AppIcon name="sparkles" tone="brand" size="lg" />
            <View className="eyebrow">Taro + Taroify + Tailwind</View>
          </View>
          <Text className="page-title">miniapp-builder Taro starter</Text>
          <Text className="page-copy">
            This route keeps React teams inside mini-program constraints while
            reusing the shared token pipeline and Iconify wrapper.
          </Text>
          <View className="meta-card">
            <View className="meta-row">
              <AppIcon name="layout-grid" tone="brand" />
              <Text className="meta-title">Token-backed layout</Text>
            </View>
            <Text className="meta-copy">
              Tailwind and weapp-tailwindcss stay in the productivity layer.
              Runtime colors, spacing, radius, and shadows still come from Style
              Dictionary outputs.
            </Text>
          </View>
          <Button color="primary" shape="round" block>
            <View className="button-row">
              <Text>Build a weapp page</Text>
              <AppIcon name="arrow-right" tone="brand" />
            </View>
          </Button>
        </View>
      </View>
    </ConfigProvider>
  );
}
