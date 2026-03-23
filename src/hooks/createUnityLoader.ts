import { createEffect, createSignal, onCleanup, type Accessor } from "solid-js";

import { isBrowserEnvironment } from "../constants";
import type { UnityLoaderStatus } from "../types/unity-loader-status";

/**
 * Injects the Unity loader script into the document and tracks its load status.
 * Reacts to loaderUrl changes — safe to use with dynamic configs.
 *
 * @param loaderUrl - Reactive accessor returning the Unity loader script URL.
 * @returns Reactive accessor for the current loader status.
 */
const createUnityLoader = (loaderUrl: Accessor<string>): Accessor<UnityLoaderStatus> => {
  const [status, setStatus] = createSignal<UnityLoaderStatus>("Loading");

  createEffect(() => {
    const url = loaderUrl();

    if (!isBrowserEnvironment) return;

    if (!url) {
      setStatus("Idle");
      return;
    }

    let script = window.document.querySelector<HTMLScriptElement>(`script[src="${url}"]`);

    if (!script) {
      script = window.document.createElement("script");
      script.type = "text/javascript";
      script.src = url;
      script.async = true;
      script.setAttribute("data-status", "loading");
      window.document.body.appendChild(script);
      script.addEventListener("load", () => script?.setAttribute("data-status", "loaded"));
      script.addEventListener("error", () => script?.setAttribute("data-status", "error"));
    } else {
      setStatus(script.getAttribute("data-status") === "loaded" ? "Loaded" : "Error");
    }

    const setStateFromEvent = (event: Event): void => setStatus(event.type === "load" ? "Loaded" : "Error");

    script.addEventListener("load", setStateFromEvent);
    script.addEventListener("error", setStateFromEvent);

    onCleanup(() => {
      script?.removeEventListener("load", setStateFromEvent);
      script?.removeEventListener("error", setStateFromEvent);
      script?.remove();
    });
  });

  return status;
};

export { createUnityLoader };
