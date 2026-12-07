import { grey } from "@mui/material/colors";
import { defaultTheme } from "react-admin";

export const softDarkTheme = {
  palette: {
    primary: {
      main: "#60a5fa",
    },
    secondary: {
      main: "#ec4899",
    },
    mode: "dark" as "dark",
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
  sidebar: {
    width: 200,
  },
  components: {
    ...defaultTheme.components,
    RaMenuItemLink: {
      styleOverrides: {
        root: {
          borderInlineStart: "3px solid #17212f",
          "&.RaMenuItemLink-active": {
            borderInlineStart: "3px solid #93c5fd",
          },
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {},
    },
    MuiAppBar: {
      styleOverrides: {
        colorSecondary: {
          color: "#f0f7ff",
          backgroundColor: "#212d3d",
        },
      },
      defaultProps: {
        elevation: 1,
      },
    },
    RaToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: "#212d3d",
        },
      },
    },
  },
};

export const softLightTheme = {
  palette: {
    primary: {
      main: "#60a5fa",
    },
    secondary: {
      light: "#f9a8d4",
      main: "#ec4899",
      dark: "#be185d",
      contrastText: "#ffffff",
    },
    success: {
      main: "#2ec4b6",
      light: "#d8f5f0",
    },
    background: {
      default: "#f4eff7",
    },
    mode: "light" as "light",
  },
  typography: {
    fontFamily: "'Inter', sans-serif",
  },
  shape: {
    borderRadius: 10,
  },
  sidebar: {
    width: 200,
  },
  components: {
    ...defaultTheme.components,
    RaMenuItemLink: {
      styleOverrides: {
        root: {
          borderInlineStart: "3px solid #fff",
          "&.RaMenuItemLink-active": {
            borderInlineStart: "3px solid #60a5fa",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        elevation1: {
          boxShadow: "none",
        },
        root: {
          border: "1px solid #e8e0ee",
          backgroundClip: "padding-box",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        colorSecondary: {
          color: "#302838",
          backgroundColor: "#fff",
        },
      },
      defaultProps: {
        elevation: 1,
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        colorPrimary: {
          backgroundColor: "#e0f2fe",
        },
        barColorPrimary: {
          backgroundColor: "#60a5fa",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:last-child td": { border: 0 },
        },
      },
    },
    RaToolbar: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        standardSuccess: {
          backgroundColor: "#d8f5f0",
          color: "#0f766e",
          "& .MuiAlert-icon": {
            color: "#0f766e",
          },
        },
      },
    },
  },
};
