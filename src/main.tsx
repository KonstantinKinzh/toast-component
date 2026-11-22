import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ToastProvider } from "./components/Toast/ToastProvider.tsx";
import App from "./App.tsx";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <ToastProvider
      position="bottom-right" // top-right (по умолчанию), top-left, top-center, bottom-*...
      theme="auto" // "light" | "dark" | "auto" (по умолчанию, следует за системной темой)
      transition="bounce" // "slide" (по умолчанию) | "bounce" | "zoom" | "flip"
      autoClose={4000} // время жизни по умолчанию, мс
      limit={3} // максимум тостов одновременно
      newestOnTop
      hideProgressBar={false}
    />
  </StrictMode>,
);
