import type { ReactNode } from "react";
import type { ToastContentOptions, ToastVariant } from "./types";

const svgProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const ICONS: Record<ToastVariant, ReactNode> = {
  default: (
    <svg {...svgProps}>
      <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </svg>
  ),
  success: (
    <svg {...svgProps}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  ),
  error: (
    <svg {...svgProps}>
      <path d="M7 7l10 10M17 7 7 17" />
    </svg>
  ),
  warning: (
    <svg {...svgProps}>
      <path d="M12 4 2.8 19.5h18.4L12 4Z" />
      <path d="M12 10v4.2M12 17.2h.01" />
    </svg>
  ),
  info: (
    <svg {...svgProps}>
      <path d="M12 11v6M12 7.2h.01" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  loading: (
    <svg {...svgProps} className="rt-spinner">
      <path d="M12 3a9 9 0 1 0 9 9" />
    </svg>
  ),
};

export interface ToastBodyProps extends ToastContentOptions {
  variant: ToastVariant;
  closable: boolean;
  /** Прокидывается react-toastify автоматически. */
  closeToast?: () => void;
}

export function ToastBody({
  variant,
  title,
  description,
  icon,
  action,
  closable,
  closeToast,
}: ToastBodyProps) {
  const close = () => closeToast?.();

  return (
    <div className="rt-content">
      {icon !== false && (
        <div className="rt-icon">{icon ?? ICONS[variant]}</div>
      )}

      <div className="rt-body">
        {title != null && <div className="rt-title">{title}</div>}
        {description != null && (
          <div className="rt-description">{description}</div>
        )}
        {action && (
          <button
            type="button"
            className="rt-action"
            onClick={() => (action.onClick ? action.onClick(close) : close())}
          >
            {action.label}
          </button>
        )}
      </div>

      {closable && (
        <button
          type="button"
          className="rt-close"
          aria-label="Закрыть уведомление"
          onClick={close}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </div>
  );
}
