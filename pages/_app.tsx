import "../styles/globals.css";
import "@mantine/core/styles.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import { createTheme, MantineProvider } from "@mantine/core";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [pageLoading, setPageLoading] = useState<boolean>(false);
  useEffect(() => {
    const handleStart = () => {
      setPageLoading(true);
    };
    const handleComplete = () => {
      setPageLoading(false);
    };

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleComplete);
    router.events.on("routeChangeError", handleComplete);
  }, [router]);

  const theme = createTheme({
    colors: {
      // Primary brand red
      redBrand: [
        "#ffe5ec", // 0 – very light tint
        "#fbc2d0", // 1
        "#f29aac", // 2
        "#ea6f88", // 3
        "#e24866", // 4
        "#da0037", // 5 ← your exact main-red
        "#c40031", // 6
        "#ad002b", // 7
        "#970025", // 8
        "#82001f", // 9 – darkest
      ],

      // Neutral grayscale
      grayDark: [
        "#ededed", // 0 ← your lightest-gray
        "#d6d6d6",
        "#bfbfbf",
        "#a8a8a8",
        "#919191",
        "#7a7a7a",
        "#5f5f5f",
        "#444444", // 7 ← your medium-gray
        "#1c1c1c", // 8 ← your dark-gray
        "#171717", // 9 ← your darkest-gray
      ],
    },

    primaryColor: "redBrand",
    primaryShade: { light: 5, dark: 5 },

    black: "#171717",
    white: "#ededed",

    defaultRadius: "md",

    components: {
      Button: {
        defaultProps: {
          color: "redBrand",
        },
      },
    },
  });

  return pageLoading ? (
    <Loading />
  ) : (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Component {...pageProps} />
    </MantineProvider>
  );
}
