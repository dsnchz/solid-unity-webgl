import type { UnityMetricsInfo } from "./unity-metrics-info";

type UnityInstance = {
  readonly SendMessage: (gameObjectName: string, methodName: string, parameter?: UnityMessageParameter) => void;
  readonly SetFullscreen: (fullscreen: 0 | 1) => void;
  readonly Quit: () => Promise<void>;
  readonly GetMetricsInfo?: () => UnityMetricsInfo;
  readonly Module: {
    canvas?: HTMLCanvasElement;
  };
};

type UnityMessageParameter = string | number | boolean;

export type { UnityInstance, UnityMessageParameter };
