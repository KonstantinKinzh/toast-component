import { ToastContainer, type ToastContainerProps } from "react-toastify";
// В react-toastify v11 стили подключаются автоматически, а в v10 и ниже этот импорт нужен.
import "react-toastify/dist/ReactToastify.css";
import "./Toast.css";
import { DEFAULT_DURATION, TRANSITIONS, cx } from "./constants";
import type { ToastTheme, ToastTransitionName } from "./types";

export interface ToastProviderProps extends Omit<
  ToastContainerProps,
  "theme" | "transition"
> {
  /** `auto` следует за prefers-color-scheme. */
  theme?: ToastTheme;
  transition?: ToastTransitionName;
  className?: string;
}

/** Рендерится один раз в корне приложения. */
export const ToastProvider = ({
  theme = "auto",
  transition = "slide",
  position = "top-right",
  autoClose = DEFAULT_DURATION,
  limit = 5,
  newestOnTop = true,
  hideProgressBar = false,
  closeOnClick = false,
  pauseOnHover = true,
  pauseOnFocusLoss = true,
  draggable = true,
  className,
  ...rest
}: ToastProviderProps) => {
  return (
    <ToastContainer
      {...rest}
      position={position}
      autoClose={autoClose}
      limit={limit}
      newestOnTop={newestOnTop}
      hideProgressBar={hideProgressBar}
      closeOnClick={closeOnClick}
      pauseOnHover={pauseOnHover}
      pauseOnFocusLoss={pauseOnFocusLoss}
      draggable={draggable}
      theme={theme === "dark" ? "dark" : "light"}
      transition={TRANSITIONS[transition]}
      className={cx(theme === "auto" && "rt-auto", className)}
      closeButton={false}
      icon={false}
    />
  );
}
