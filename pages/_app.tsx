import { ApolloProvider } from "@apollo/client";
import type { AppProps } from "next/app";
import { appWithTranslation } from "next-i18next";
import { CssBaseline } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useState } from "react";
import { useApollo } from "@/apollo/client";
import { light } from "@/scss/MaterialTheme";
import "@/scss/app.scss";
import "@/scss/pc/main.scss";
import "@/scss/mobile/main.scss";

const App = ({ Component, pageProps }: AppProps) => {
  const [theme, setTheme] = useState(
    createTheme(light as any, {
      typography: {
        h1: { fontSize: 36, fontWeight: 700 },
        body2: { fontSize: 15, fontWeight: 400 },
        button: { fontSize: 14, fontWeight: 400, textTransform: "none" },
      },
    }),
  );
  const client = useApollo(pageProps.initialApolloState);

  return (
    <ApolloProvider client={client}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Component {...pageProps} />
      </ThemeProvider>
    </ApolloProvider>
  );
};

export default appWithTranslation(App);
