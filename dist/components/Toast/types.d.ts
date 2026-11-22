import type { CSSProperties, ReactNode } from "react";
import type { Id, ToastPosition } from "react-toastify";
export type ToastVariant = "default" | "success" | "error" | "warning" | "info" | "loading";
export type ToastTransitionName = "slide" | "bounce" | "zoom" | "flip";
export type ToastTheme = "light" | "dark" | "auto";
export interface ToastAction {
    label: string;
    /** Получает функцию закрытия, чтобы можно было закрыть тост после клика. */
    onClick?: (close: () => void) => void;
}
export interface ToastContentOptions {
    title?: ReactNode;
    description?: ReactNode;
    /** Своя иконка. `false` — скрыть иконку. */
    icon?: ReactNode | false;
    action?: ToastAction;
}
export interface ShowToastOptions extends ToastContentOptions {
    variant?: ToastVariant;
    /** Показывать кнопку закрытия. По умолчанию `true` (кроме `loading`). */
    closable?: boolean;
    /** Время жизни в мс. `false` — не закрывать автоматически. */
    duration?: number | false;
    position?: ToastPosition;
    /** Фиксированный id — защищает от дублей и позволяет обновлять тост. */
    id?: Id;
    showProgress?: boolean;
    pauseOnHover?: boolean;
    pauseOnFocusLoss?: boolean;
    draggable?: boolean;
    closeOnClick?: boolean;
    transition?: ToastTransitionName;
    /** Переопределяет акцентный цвет (иконка, прогресс, кнопка действия). */
    accentColor?: string;
    className?: string;
    style?: CSSProperties;
    delay?: number;
    data?: unknown;
    onOpen?: () => void;
    onClose?: () => void;
}
