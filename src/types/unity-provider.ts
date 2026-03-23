import type { Setter } from "solid-js";
import type { UnityCacheControlMode } from "./unity-cache-control-mode";
import type { UnityInstance } from "./unity-instance";

type UnityProvider = {
  readonly loaderUrl: string;
  readonly dataUrl: string;
  readonly frameworkUrl: string;
  readonly codeUrl: string;
  readonly memoryUrl?: string;
  readonly symbolsUrl?: string;
  readonly workerUrl?: string;
  readonly streamingAssetsUrl?: string;
  readonly companyName?: string;
  readonly productName?: string;
  readonly productVersion?: string;
  readonly webglContextAttributes?: WebGLContextAttributes;
  readonly cacheControl?: UnityCacheControlMode;
  readonly autoSyncPersistentDataPath?: boolean;
  readonly setUnityInstance: Setter<UnityInstance | null>;
  readonly setLoadingProgression: Setter<number>;
  readonly setIsLoaded: Setter<boolean>;
  readonly setInitialisationError: Setter<Error | undefined>;
};

export type { UnityProvider };
