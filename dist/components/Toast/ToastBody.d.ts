import type { ToastContentOptions, ToastVariant } from "./types";
export interface ToastBodyProps extends ToastContentOptions {
    variant: ToastVariant;
    closable: boolean;
    /** Прокидывается react-toastify автоматически. */
    closeToast?: () => void;
}
export declare function ToastBody({ variant, title, description, icon, action, closable, closeToast, }: ToastBodyProps): import("react").JSX.Element;
