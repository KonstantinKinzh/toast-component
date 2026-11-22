export declare const DEFAULT_DURATION = 5000;
export declare const TRANSITIONS: {
    readonly slide: ({ children, position, preventExitTransition, done, nodeRef, isIn, playToast }: import("react-toastify").ToastTransitionProps) => React.JSX.Element;
    readonly bounce: ({ children, position, preventExitTransition, done, nodeRef, isIn, playToast }: import("react-toastify").ToastTransitionProps) => React.JSX.Element;
    readonly zoom: ({ children, position, preventExitTransition, done, nodeRef, isIn, playToast }: import("react-toastify").ToastTransitionProps) => React.JSX.Element;
    readonly flip: ({ children, position, preventExitTransition, done, nodeRef, isIn, playToast }: import("react-toastify").ToastTransitionProps) => React.JSX.Element;
};
export declare const cx: (...parts: Array<string | false | undefined>) => string;
export declare const clean: <T extends object>(obj: T) => T;
