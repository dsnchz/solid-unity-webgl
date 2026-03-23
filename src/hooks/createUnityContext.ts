import { createSignal } from "solid-js";

import { createEventSystem } from "./createEventSystem";
import type { UnityConfig } from "../types/unity-config";
import type { UnityContext } from "../types/unity-context";
import type { UnityEventParameter } from "../types/unity-event";
import type { UnityInstance, UnityMessageParameter } from "../types/unity-instance";
import type { UnityProvider } from "../types/unity-provider";

/**
 * Creates a Unity context for a Unity WebGL instance.
 *
 * Call this at the top level of your component (like a primitive).
 * Pass the returned `unityProvider` to the `<Unity>` component.
 *
 * @example
 * ```tsx
 * const { unityProvider, isLoaded, loadingProgression } = createUnityContext({
 *   loaderUrl: "/build/MyGame.loader.js",
 *   dataUrl: "/build/MyGame.data",
 *   frameworkUrl: "/build/MyGame.framework.js",
 *   codeUrl: "/build/MyGame.wasm",
 * });
 *
 * return <Unity unityProvider={unityProvider} style={{ width: "800px", height: "600px" }} />;
 * ```
 */
const createUnityContext = (unityConfig: UnityConfig): UnityContext => {
  const [unityInstance, setUnityInstance] = createSignal<UnityInstance | null>(null);
  const [loadingProgression, setLoadingProgression] = createSignal(0);
  const [isLoaded, setIsLoaded] = createSignal(false);
  const [initialisationError, setInitialisationError] = createSignal<Error | undefined>(undefined);

  const eventSystem = createEventSystem();

  const unityProvider: UnityProvider = {
    companyName: unityConfig.companyName,
    productName: unityConfig.productName,
    productVersion: unityConfig.productVersion,
    codeUrl: unityConfig.codeUrl,
    dataUrl: unityConfig.dataUrl,
    frameworkUrl: unityConfig.frameworkUrl,
    loaderUrl: unityConfig.loaderUrl,
    memoryUrl: unityConfig.memoryUrl,
    symbolsUrl: unityConfig.symbolsUrl,
    streamingAssetsUrl: unityConfig.streamingAssetsUrl,
    workerUrl: unityConfig.workerUrl,
    webglContextAttributes: unityConfig.webglContextAttributes,
    cacheControl: unityConfig.cacheControl,
    autoSyncPersistentDataPath: unityConfig.autoSyncPersistentDataPath,
    setUnityInstance,
    setLoadingProgression,
    setIsLoaded,
    setInitialisationError,
  };

  const requestFullscreen = (enabled: boolean): void => {
    unityInstance()?.SetFullscreen(enabled ? 1 : 0);
  };

  const requestPointerLock = (): void => {
    unityInstance()?.Module.canvas?.requestPointerLock();
  };

  const sendMessage = (gameObjectName: string, methodName: string, parameter?: UnityMessageParameter): void => {
    unityInstance()?.SendMessage(gameObjectName, methodName, parameter);
  };

  const takeScreenshot = (dataType?: string, quality?: number): string | undefined => {
    return unityInstance()?.Module.canvas?.toDataURL(dataType, quality);
  };

  const unload = (): Promise<void> => {
    return unityInstance()?.Quit() ?? Promise.reject(new Error("Unity instance is not loaded"));
  };

  const getMetricsInfo = () => {
    return unityInstance()?.GetMetricsInfo?.();
  };

  const addEventListener = (
    eventName: string,
    callback: (...parameters: UnityEventParameter[]) => UnityEventParameter,
  ): void => {
    eventSystem.addEventListener(eventName, callback);
  };

  const removeEventListener = (
    eventName: string,
    callback: (...parameters: UnityEventParameter[]) => UnityEventParameter,
  ): void => {
    eventSystem.removeEventListener(eventName, callback);
  };

  return {
    unityProvider,
    get loadingProgression() {
      return loadingProgression();
    },
    get isLoaded() {
      return isLoaded();
    },
    get initialisationError() {
      return initialisationError();
    },
    get UNSAFE__unityInstance() {
      return unityInstance();
    },
    requestFullscreen,
    requestPointerLock,
    sendMessage,
    takeScreenshot,
    unload,
    getMetricsInfo,
    addEventListener,
    removeEventListener,
  };
};

export { createUnityContext };
