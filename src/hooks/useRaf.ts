import { useRef, useCallback, useEffect } from "react";
import type { RafCallback, RafCallbackEntry } from "@/types/common.types";
import { genId } from "@/utils/animation";

/**
 * Hook for managing requestAnimationFrame callbacks
 */
export const useRaf = () => {
  const rafIdRef = useRef<number>(0);
  const callbacksRef = useRef<RafCallbackEntry[]>([]);
  const isRunningRef = useRef(false);

  const raf = useCallback(() => {
    callbacksRef.current.forEach(({ callback, id }) => callback({ id }));
    if (isRunningRef.current) {
      rafIdRef.current = requestAnimationFrame(raf);
    }
  }, []);

  const start = useCallback(() => {
    if (!isRunningRef.current) {
      isRunningRef.current = true;
      raf();
    }
  }, [raf]);

  const stop = useCallback(() => {
    isRunningRef.current = false;
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
    }
  }, []);

  const add = useCallback((callback: RafCallback, id?: string): string => {
    const callbackId = id || genId();
    callbacksRef.current.push({ callback, id: callbackId });
    return callbackId;
  }, []);

  const remove = useCallback((id: string) => {
    callbacksRef.current = callbacksRef.current.filter(
      (entry) => entry.id !== id
    );
  }, []);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return { start, stop, add, remove };
};
