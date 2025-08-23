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
    // Create a copy to avoid mutations during iteration
    const callbacks = [...callbacksRef.current];
    callbacks.forEach(({ callback, id }) => {
      try {
        callback({ id });
      } catch (error) {
        console.error('RAF callback error:', error);
      }
    });
    
    if (isRunningRef.current && callbacksRef.current.length > 0) {
      rafIdRef.current = requestAnimationFrame(raf);
    } else if (callbacksRef.current.length === 0) {
      // Auto-stop when no callbacks remain
      isRunningRef.current = false;
    }
  }, []);

  const start = useCallback(() => {
    if (!isRunningRef.current && callbacksRef.current.length > 0) {
      isRunningRef.current = true;
      rafIdRef.current = requestAnimationFrame(raf);
    }
  }, [raf]);

  const stop = useCallback(() => {
    isRunningRef.current = false;
    if (rafIdRef.current) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
  }, []);

  const add = useCallback((callback: RafCallback, id?: string): string => {
    const callbackId = id || genId();
    
    // Remove existing callback with same id if any
    callbacksRef.current = callbacksRef.current.filter(
      (entry) => entry.id !== callbackId
    );
    
    // Add new callback
    callbacksRef.current.push({ callback, id: callbackId });
    
    // Auto-start if not running
    if (!isRunningRef.current) {
      start();
    }
    
    return callbackId;
  }, [start]);

  const remove = useCallback((id: string) => {
    callbacksRef.current = callbacksRef.current.filter(
      (entry) => entry.id !== id
    );
    
    // Auto-stop if no callbacks remain
    if (callbacksRef.current.length === 0) {
      stop();
    }
  }, [stop]);

  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return { start, stop, add, remove };
};