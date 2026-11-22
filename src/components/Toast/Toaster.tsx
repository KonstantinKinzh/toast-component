import type { CSSProperties, ReactNode } from "react";
import { toast, type Id, type ToastOptions } from "react-toastify";
import { DEFAULT_DURATION, TRANSITIONS, clean, cx } from "./constants";
import { ToastBody } from "./ToastBody";
import type {
  ShowToastOptions,
  ToastContentOptions,
  ToastVariant,
} from "./types";

/**
 * `explicit` нужен для `toast.update`: при смене loading → success
 * приходится заново задать autoClose / draggable / closeOnClick.
 */
function build(options: ShowToastOptions, explicit = false) {
  const variant = options.variant ?? "default";
  const isLoading = variant === "loading";

  const content = (
    <ToastBody
      variant={variant}
      title={options.title}
      description={options.description}
      icon={options.icon}
      action={options.action}
      closable={options.closable ?? !isLoading}
    />
  );

  const style = options.accentColor
    ? ({
        "--rt-accent": options.accentColor,
        ...options.style,
      } as CSSProperties)
    : options.style;

  const toastOptions: ToastOptions = clean({
    toastId: options.id,
    type: isLoading ? "default" : variant,
    isLoading,
    position: options.position,
    autoClose: isLoading
      ? false
      : (options.duration ?? (explicit ? DEFAULT_DURATION : undefined)),
    hideProgressBar: isLoading
      ? true
      : options.showProgress === undefined
        ? explicit
          ? false
          : undefined
        : !options.showProgress,
    closeOnClick: isLoading
      ? false
      : (options.closeOnClick ?? (explicit ? false : undefined)),
    draggable: isLoading
      ? false
      : (options.draggable ?? (explicit ? true : undefined)),
    pauseOnHover: options.pauseOnHover,
    pauseOnFocusLoss: options.pauseOnFocusLoss,
    transition: options.transition
      ? TRANSITIONS[options.transition]
      : undefined,
    delay: options.delay,
    data: options.data,
    onOpen: options.onOpen,
    onClose: options.onClose,
    className: cx("rt-toast", `rt-toast--${variant}`, options.className),
    progressClassName: "rt-progress",
    style,
    icon: false,
    closeButton: false,
  });

  return { content, toastOptions };
}

type ShortcutOptions = Omit<ShowToastOptions, "variant" | "title">;

type PromiseMessage = string | ToastContentOptions;
type MaybeFn<Arg> = PromiseMessage | ((arg: Arg) => PromiseMessage);

export interface PromiseMessages<T> {
  pending: PromiseMessage;
  success: MaybeFn<T>;
  error: MaybeFn<unknown>;
}

const normalize = (message: PromiseMessage): ToastContentOptions =>
  typeof message === "string" ? { title: message } : message;

const resolve = <Arg,>(message: MaybeFn<Arg>, arg: Arg): ToastContentOptions =>
  normalize(typeof message === "function" ? message(arg) : message);

function show(options: ShowToastOptions): Id {
  const { content, toastOptions } = build(options);
  return toast(content, toastOptions);
}

function update(id: Id, options: ShowToastOptions) {
  const { content, toastOptions } = build(options, true);
  const { toastId: _ignored, ...rest } = toastOptions;
  toast.update(id, { ...rest, render: content });
}

const shortcut =
  (variant: ToastVariant) =>
  (title: ReactNode, options: ShortcutOptions = {}) =>
    show({ ...options, title, variant });

function promise<T>(
  task: Promise<T>,
  messages: PromiseMessages<T>,
  options: Omit<ShortcutOptions, keyof ToastContentOptions> = {},
): Promise<T> {
  const id = show({
    ...options,
    ...normalize(messages.pending),
    variant: "loading",
  });

  task.then(
    (value) =>
      update(id, {
        ...options,
        ...resolve(messages.success, value),
        variant: "success",
      }),
    (error) =>
      update(id, {
        ...options,
        ...resolve(messages.error, error),
        variant: "error",
      }),
  );

  return task;
}

/**
 * Императивный API:
 *
 *   toaster.success('Сохранено', { description: 'Изменения применены' });
 *   toaster.promise(save(), { pending: 'Сохраняем…', success: 'Готово', error: 'Не удалось сохранить' });
 */
export const toaster = {
  show,
  update,
  promise,
  success: shortcut("success"),
  error: shortcut("error"),
  warning: shortcut("warning"),
  info: shortcut("info"),
  loading: shortcut("loading"),
  dismiss: (id?: Id) => toast.dismiss(id),
  clear: () => toast.dismiss(),
  isActive: (id: Id) => toast.isActive(id),
};
