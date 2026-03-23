type UnityEventParameter = string | number | boolean | undefined;

type UnityEventListener = {
  readonly eventName: string;
  readonly callback: (...parameters: UnityEventParameter[]) => UnityEventParameter;
};

export type { UnityEventParameter, UnityEventListener };
