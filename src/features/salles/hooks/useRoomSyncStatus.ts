import pb from "@/shared/lib/pocketbase";
import { useQuery } from "@tanstack/react-query";
import type { RoomSyncStatus } from "@/features/salles/sallesTypes";
import useRealtimeInvalidate from "@/features/salles/hooks/useRealtimeInvalidate";

const QUERY_KEY = ["roomSyncStatus"] as const;

// Statut public de la dernière synchro ICS (null si aucune config).
export default function useRoomSyncStatus() {
  useRealtimeInvalidate("room_sync_config", QUERY_KEY);

  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      const list = await pb.collection("room_sync_config").getList<RoomSyncStatus>(1, 1, {
        fields: "id,last_sync_at,last_success_at,last_sync_status,last_sync_message",
      });
      return list.items[0] ?? null;
    },
    refetchInterval: 5 * 60_000,
  });
}
