import { type ToastContainerProps } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Toast.css";
import type { ToastTheme, ToastTransitionName } from "./types";
export interface ToastProviderProps extends Omit<ToastContainerProps, "theme" | "transition"> {
    /** `auto` следует за prefers-color-scheme. */
    theme?: ToastTheme;
    transition?: ToastTransitionName;
    className?: string;
}
/** Рендерится один раз в корне приложения. */
export declare const ToastProvider: ({ theme, transition, position, autoClose, limit, newestOnTop, hideProgressBar, closeOnClick, pauseOnHover, pauseOnFocusLoss, draggable, className, ...rest }: ToastProviderProps) => import("react").JSX.Element;
