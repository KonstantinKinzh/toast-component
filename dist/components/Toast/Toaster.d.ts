import type { ReactNode } from "react";
import { type Id } from "react-toastify";
import type { ShowToastOptions, ToastContentOptions } from "./types";
type ShortcutOptions = Omit<ShowToastOptions, "variant" | "title">;
type PromiseMessage = string | ToastContentOptions;
type MaybeFn<Arg> = PromiseMessage | ((arg: Arg) => PromiseMessage);
export interface PromiseMessages<T> {
    pending: PromiseMessage;
    success: MaybeFn<T>;
    error: MaybeFn<unknown>;
}
declare function show(options: ShowToastOptions): Id;
declare function update(id: Id, options: ShowToastOptions): void;
declare function promise<T>(task: Promise<T>, messages: PromiseMessages<T>, options?: Omit<ShortcutOptions, keyof ToastContentOptions>): Promise<T>;
/**
 * Императивный API:
 *
 *   toaster.success('Сохранено', { description: 'Изменения применены' });
 *   toaster.promise(save(), { pending: 'Сохраняем…', success: 'Готово', error: 'Не удалось сохранить' });
 */
export declare const toaster: {
    show: typeof show;
    update: typeof update;
    promise: typeof promise;
    success: (title: ReactNode, options?: ShortcutOptions) => Id;
    error: (title: ReactNode, options?: ShortcutOptions) => Id;
    warning: (title: ReactNode, options?: ShortcutOptions) => Id;
    info: (title: ReactNode, options?: ShortcutOptions) => Id;
    loading: (title: ReactNode, options?: ShortcutOptions) => Id;
    dismiss: (id?: Id) => void;
    clear: () => void;
    isActive: (id: Id) => boolean;
};
export {};
