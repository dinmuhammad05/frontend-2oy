import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider, type ThemeConfig } from "antd";
import uzUZ from "antd/locale/uz_UZ";
import "./index.css";

const myTheme:ThemeConfig = {
  token: {
    // Global tokenlar (barcha komponentlarga ta'sir qiladi)
    colorPrimary: "#ff18ff", // primary rang
    colorSuccess: "#52c41a",
    colorWarning: "#faad14",
    colorError: "#ff4d4f",
    borderRadius: 8,
    fontFamily: '"Oswald", sans-serif',
    fontSize: 15,
  },
  components:{

  }
};

createRoot(document.getElementById("root")!).render(
  <ConfigProvider
    locale={uzUZ}
    theme={{
      // yoki theme.defaultAlgorithm, theme.compactAlgorithm
      ...myTheme,
    }}
  >
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ConfigProvider>
);
