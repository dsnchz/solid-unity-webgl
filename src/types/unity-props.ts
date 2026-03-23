import type { JSX } from "solid-js";
import type { UnityProvider } from "./unity-provider";

type UnityProps = {
  /** The Unity provider returned from createUnityContext(). */
  readonly unityProvider: UnityProvider;
  /** Optional canvas element ID. Auto-generated if omitted. */
  readonly id?: string;
  /** Canvas tab index. */
  readonly tabIndex?: number;
  /** Inline styles for the canvas element. */
  readonly style?: JSX.CSSProperties;
  /** CSS class for the canvas element. */
  readonly class?: string;
  /** Device pixel ratio override. */
  readonly devicePixelRatio?: number;
  /** Whether to match WebGL resolution to canvas size. */
  readonly matchWebGLToCanvasSize?: boolean;
  /** Canvas events to disable (e.g. contextmenu). */
  readonly disabledCanvasEvents?: string[];
};

export type { UnityProps };
