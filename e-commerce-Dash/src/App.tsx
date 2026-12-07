import polyglotI18nProvider from "ra-i18n-polyglot";
import {
  Admin,
  CustomRoutes,
  Resource,
  localStorageStore,
  useStore,
  StoreContextProvider,
  RaThemeOptions,
} from "react-admin";
import { Route } from "react-router";
import { GlobalStyles } from "@mui/material";

import authProvider from "./authProvider";
import { AuthProvider } from "./context/AuthContext";
import categories from "./categories";
import banners from "./banners";
import subcategories from "./subcategories";
import { Dashboard } from "./dashboard";
import dataProviderFactory from "./dataProvider";
import englishMessages from "./i18n/en";
import { Layout, Login } from "./layout";
import orders from "./orders";
import products from "./products";
import users from "./users";
import { themes, ThemeName, Theme as DashboardTheme } from "./themes/themes";

const i18nProvider = polyglotI18nProvider(
  (locale) => {
    return englishMessages;
  },
  "en-PK",
  [{ locale: "en-PK", name: "English (Pakistan)" }],
);

const store = localStorageStore(undefined, "ECommerce");

const withGroup1Colors = (
  theme: RaThemeOptions | undefined,
): RaThemeOptions | undefined => {
  if (!theme) return undefined;
  const isDark = theme.palette?.mode === "dark";

  return {
    ...theme,
    palette: {
      ...theme.palette,
      primary: {
        ...theme.palette?.primary,
        main: "#60a5fa",
        light: "#93c5fd",
        dark: "#2563eb",
        contrastText: "#ffffff",
      },
      secondary: {
        ...theme.palette?.secondary,
        main: "#ec4899",
        light: "#f9a8d4",
        dark: "#be185d",
        contrastText: "#ffffff",
      },
      background: {
        ...theme.palette?.background,
        default: isDark ? "#17212f" : "#f0f7fd",
        paper: isDark ? "#212d3d" : "#ffffff",
      },
      text: {
        ...theme.palette?.text,
        primary: isDark ? "#f0f7ff" : "#273849",
        secondary: isDark ? "#c5d5e5" : "#71839a",
      },
      divider: isDark ? "rgba(240, 247, 255, 0.12)" : "#dceaf5",
    },
    typography: {
      ...theme.typography,
      fontFamily: "'Inter', sans-serif",
    },
  };
};

const App = () => {
  const [themeName] = useStore<ThemeName>("themeName", "soft");
  const selectedTheme: DashboardTheme | undefined = themes.find(
    (theme) => theme.name === themeName,
  );
  const singleTheme = withGroup1Colors(selectedTheme?.single);
  const lightTheme = withGroup1Colors(selectedTheme?.light);
  const darkTheme = withGroup1Colors(selectedTheme?.dark);
  return (
    <>
      <GlobalStyles
        styles={{
          "html, body, #root": {
            fontFamily: "'Inter', sans-serif",
          },
          "button, input, textarea, select": {
            fontFamily: "inherit",
          },
          ".MuiTypography-root, .MuiInputBase-root, .MuiInputLabel-root, .MuiButtonBase-root, .MuiTableCell-root":
            {
              fontFamily: "'Inter', sans-serif !important",
            },
        }}
      />
      <Admin
        title="Admin Dashboard"
        dataProvider={dataProviderFactory(import.meta.env.VITE_API_URL || "")}
        store={store}
        authProvider={authProvider}
        dashboard={Dashboard}
        loginPage={Login}
        layout={Layout}
        i18nProvider={i18nProvider}
        disableTelemetry
        theme={singleTheme}
        lightTheme={lightTheme}
        darkTheme={darkTheme}
        defaultTheme="light"
        requireAuth
      >
        <Resource name="categories" {...categories} />
        <Resource name="banners" {...banners} />
        <Resource name="subcategories" {...subcategories} />
        <Resource name="products" {...products} />
        <Resource name="orders" {...orders} />
        <Resource name="users" {...users} />
      </Admin>
    </>
  );
};

const AppWrapper = () => (
  <StoreContextProvider value={store}>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StoreContextProvider>
);

export default AppWrapper;

