import { Bounce, Flip, Slide, Zoom } from "react-toastify";

export const DEFAULT_DURATION = 5000;

export const TRANSITIONS = {
  slide: Slide,
  bounce: Bounce,
  zoom: Zoom,
  flip: Flip,
} as const;

export const cx = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(" ");

export const clean = <T extends object>(obj: T): T =>
  Object.fromEntries(
    Object.entries(obj).filter(([, value]) => value !== undefined),
  ) as T;
