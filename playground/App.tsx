import { Show } from "solid-js";

import { Unity, createUnityContext } from "../src";

/**
 * Playground — swap these URLs for your actual Unity WebGL build output.
 * Run `bun dev` to start the dev server.
 */
const App = () => {
  const { unityProvider, isLoaded, loadingProgression, initialisationError } = createUnityContext({
    loaderUrl: "/Build/MyGame.loader.js",
    dataUrl: "/Build/MyGame.data",
    frameworkUrl: "/Build/MyGame.framework.js",
    codeUrl: "/Build/MyGame.wasm",
  });

  return (
    <div style={{ padding: "2rem" }}>
      <h1>solid-unity-webgl playground</h1>

      <Show when={initialisationError()}>
        {(err) => <p style={{ color: "red" }}>Error: {err().message}</p>}
      </Show>

      <Show when={!isLoaded()}>
        <p>Loading... {Math.round(loadingProgression() * 100)}%</p>
      </Show>

      <Unity
        unityProvider={unityProvider}
        style={{ width: "960px", height: "540px", visibility: isLoaded() ? "visible" : "hidden" }}
      />
    </div>
  );
};

export { App };
