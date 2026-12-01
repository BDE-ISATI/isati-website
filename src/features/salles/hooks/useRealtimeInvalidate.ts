import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { UnsubscribeFunc } from "pocketbase";
import pb from "@/shared/lib/pocketbase";

// Invalide `queryKey` à chaque changement temps réel sur `collection`.
export default function useRealtimeInvalidate(collection: string, queryKey: readonly unknown[]) {
  const queryClient = useQueryClient();
  const key = JSON.stringify(queryKey);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe: UnsubscribeFunc | undefined;

    pb.collection(collection)
      .subscribe("*", () => {
        queryClient.invalidateQueries({ queryKey: JSON.parse(key) });
      })
      .then((fn) => {
        if (cancelled) fn();
        else unsubscribe = fn;
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [collection, key, queryClient]);
}
