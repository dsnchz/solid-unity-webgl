import type { UnityEventParameter } from "./unity-event";
import type { UnityInstance, UnityMessageParameter } from "./unity-instance";
import type { UnityMetricsInfo } from "./unity-metrics-info";
import type { UnityProvider } from "./unity-provider";

type UnityContext = {
  /** Pass to the <Unity> component to bind it to this context. */
  readonly unityProvider: UnityProvider;
  /** Loading progression from 0 to 1. */
  readonly loadingProgression: number;
  /** Whether the Unity instance has fully loaded. */
  readonly isLoaded: boolean;
  /** Error encountered during initialisation, if any. */
  readonly initialisationError: Error | undefined;
  /** Request the Unity canvas to enter or exit fullscreen. */
  readonly requestFullscreen: (enabled: boolean) => void;
  /** Request pointer lock on the Unity canvas. */
  readonly requestPointerLock: () => void;
  /** Send a message to a Unity GameObject. */
  readonly sendMessage: (gameObjectName: string, methodName: string, parameter?: UnityMessageParameter) => void;
  /** Capture a screenshot of the Unity canvas as a base64 data URL. */
  readonly takeScreenshot: (dataType?: string, quality?: number) => string | undefined;
  /** Unload the Unity instance and free resources. */
  readonly unload: () => Promise<void>;
  /** Get current Unity performance metrics. */
  readonly getMetricsInfo: () => UnityMetricsInfo | undefined;
  /** Register a listener for events dispatched from Unity via SendMessage. */
  readonly addEventListener: (
    eventName: string,
    callback: (...parameters: UnityEventParameter[]) => UnityEventParameter,
  ) => void;
  /** Remove a previously registered Unity event listener. */
  readonly removeEventListener: (
    eventName: string,
    callback: (...parameters: UnityEventParameter[]) => UnityEventParameter,
  ) => void;
  /** Unsafe direct access to the Unity instance — use with caution. */
  readonly UNSAFE__unityInstance: UnityInstance | null;
};

export type { UnityContext };
