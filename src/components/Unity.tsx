import { createEffect, createSignal, onCleanup, type Component } from "solid-js";

import { createUnityLoader } from "../hooks/createUnityLoader";
import type { UnityInstance } from "../types/unity-instance";
import type { UnityProps } from "../types/unity-props";

declare global {
  interface Window {
    createUnityInstance: (
      canvas: HTMLCanvasElement,
      config: Record<string, unknown>,
      onProgress?: (progress: number) => void,
    ) => Promise<UnityInstance>;
  }
}

let _canvasCounter = 0;
const generateCanvasId = (id?: string): string => id ?? `solid-unity-webgl-canvas-${String(++_canvasCounter)}`;

/**
 * Renders the Unity WebGL canvas.
 * Pass the `unityProvider` from `createUnityContext()` to bind this component
 * to the corresponding Unity context.
 *
 * @example
 * ```tsx
 * <Unity
 *   unityProvider={unityProvider}
 *   style={{ width: "800px", height: "600px" }}
 * />
 * ```
 */
const Unity: Component<UnityProps> = (props) => {
  let canvasRef: HTMLCanvasElement | undefined;
  const [unityInstance, setUnityInstance] = createSignal<UnityInstance | null>(null);
  const [canvasId] = createSignal(generateCanvasId(props.id));
  const loaderStatus = createUnityLoader(() => props.unityProvider.loaderUrl);

  createEffect(() => {
    const status = loaderStatus();
    const instance = unityInstance();

    if (!canvasRef || instance || status !== "Loaded") return;

    const provider = props.unityProvider;

    // Reset state before initialising
    provider.setUnityInstance(null);
    provider.setLoadingProgression(0);
    provider.setIsLoaded(false);
    provider.setInitialisationError(undefined);

    const config: Record<string, unknown> = {
      companyName: provider.companyName,
      productName: provider.productName,
      productVersion: provider.productVersion,
      dataUrl: provider.dataUrl,
      frameworkUrl: provider.frameworkUrl,
      codeUrl: provider.codeUrl,
      workerUrl: provider.workerUrl,
      memoryUrl: provider.memoryUrl,
      symbolsUrl: provider.symbolsUrl,
      streamingAssetsUrl: provider.streamingAssetsUrl,
      devicePixelRatio: props.devicePixelRatio,
      webglContextAttributes: provider.webglContextAttributes,
      cacheControl: provider.cacheControl,
      autoSyncPersistentDataPath: provider.autoSyncPersistentDataPath,
      matchWebGLToCanvasSize: props.matchWebGLToCanvasSize,
      disabledCanvasEvents: props.disabledCanvasEvents,
    };

    // Remove undefined keys — Unity loader is sensitive to extra undefined props
    for (const key of Object.keys(config)) {
      if (config[key] === undefined || config[key] === null) {
        // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
        delete config[key];
      }
    }

    const canvas = canvasRef;

    void window
      .createUnityInstance(canvas, config, (progress) => {
        provider.setLoadingProgression(progress);
        if (progress === 1) provider.setIsLoaded(true);
      })
      .then((createdInstance) => {
        setUnityInstance(createdInstance);
        provider.setUnityInstance(createdInstance);
      })
      .catch((error: unknown) => {
        console.error("solid-unity-webgl: error initialising Unity instance", error);
        provider.setInitialisationError(error instanceof Error ? error : new Error(String(error)));
      });

    onCleanup(() => {
      const current = unityInstance();
      if (!current || !canvas) return;

      provider.setUnityInstance(null);
      setUnityInstance(null);
      provider.setLoadingProgression(0);
      provider.setIsLoaded(false);
      provider.setInitialisationError(undefined);

      // Move Unity's canvas reference to a hidden cleanup node before Quit()
      // to avoid Unity trying to render to a detached/removed DOM node.
      const cleanupCanvas = document.createElement("canvas");
      cleanupCanvas.id = canvas.id;
      cleanupCanvas.setAttribute("solid-unity-webgl-role", "cleanup");
      cleanupCanvas.style.display = "none";
      document.body.appendChild(cleanupCanvas);
      current.Module.canvas = cleanupCanvas;

      void current.Quit().finally(() => {
        document.body.removeChild(cleanupCanvas);
      });
    });
  });

  return (
    <canvas
      ref={canvasRef}
      id={canvasId()}
      style={props.style}
      class={props.class}
      tabIndex={props.tabIndex}
    />
  );
};

export { Unity };
