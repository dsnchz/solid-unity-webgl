import { onCleanup, onMount } from "solid-js";

import { isBrowserEnvironment } from "../constants";
import type { UnityEventListener, UnityEventParameter } from "../types/unity-event";

/**
 * Global array of dispatch functions — one per mounted event system instance.
 * This allows Unity to call dispatchSolidUnityEvent() and reach all active instances.
 */
const mountedEventDispatchers: ((eventName: string, ...parameters: UnityEventParameter[]) => UnityEventParameter)[] =
  [];

/**
 * Dispatches a Unity event to all mounted event system instances.
 * Unity code should call window.dispatchSolidUnityEvent(eventName, ...args).
 */
const dispatchSolidUnityEvent = (eventName: string, ...parameters: UnityEventParameter[]): UnityEventParameter => {
  let returnValue: UnityEventParameter = undefined;
  for (const dispatch of mountedEventDispatchers) {
    returnValue = dispatch(eventName, ...parameters);
  }
  return returnValue;
};

if (isBrowserEnvironment) {
  (window as unknown as Record<string, unknown>)["dispatchSolidUnityEvent"] = dispatchSolidUnityEvent;
  // Also alias the React name for builds that ship with react-unity-webgl naming
  (window as unknown as Record<string, unknown>)["dispatchReactUnityEvent"] = dispatchSolidUnityEvent;
}

type EventSystem = {
  readonly addEventListener: (
    eventName: string,
    callback: (...parameters: UnityEventParameter[]) => UnityEventParameter,
  ) => void;
  readonly removeEventListener: (
    eventName: string,
    callback: (...parameters: UnityEventParameter[]) => UnityEventParameter,
  ) => void;
};

/**
 * Creates an event system for receiving events dispatched from Unity.
 * Registers a dispatcher in the global array on mount and removes it on cleanup.
 */
const createEventSystem = (): EventSystem => {
  const listeners: UnityEventListener[] = [];

  const addEventListener = (
    eventName: string,
    callback: (...parameters: UnityEventParameter[]) => UnityEventParameter,
  ): void => {
    listeners.push({ eventName, callback });
  };

  const removeEventListener = (
    eventName: string,
    callback: (...parameters: UnityEventParameter[]) => UnityEventParameter,
  ): void => {
    const index = listeners.findIndex((l) => l.eventName === eventName && l.callback === callback);
    if (index !== -1) listeners.splice(index, 1);
  };

  const dispatchEvent = (eventName: string, ...parameters: UnityEventParameter[]): UnityEventParameter => {
    const listener = listeners.find((l) => l.eventName === eventName);
    return listener?.callback(...parameters);
  };

  onMount(() => {
    mountedEventDispatchers.push(dispatchEvent);
  });

  onCleanup(() => {
    const index = mountedEventDispatchers.indexOf(dispatchEvent);
    if (index !== -1) mountedEventDispatchers.splice(index, 1);
  });

  return { addEventListener, removeEventListener };
};

export { createEventSystem };
export type { EventSystem };
