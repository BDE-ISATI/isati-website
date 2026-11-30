import pb from "@/shared/lib/pocketbase";
import { useQuery } from "@tanstack/react-query";
import type { Room } from "@/features/salles/sallesTypes";
import useRealtimeInvalidate from "@/features/salles/hooks/useRealtimeInvalidate";

const QUERY_KEY = ["rooms"] as const;
const collator = new Intl.Collator("fr", { numeric: true, sensitivity: "base" });

export default function useRooms() {
  useRealtimeInvalidate("rooms", QUERY_KEY);

  return useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => {
      const rooms = await pb.collection("rooms").getFullList<Room>();
      // Tri naturel : B2 avant B10.
      return rooms.sort((a, b) => collator.compare(a.name, b.name));
    },
    // Filet de sécurité si le temps réel décroche.
    refetchInterval: 5 * 60_000,
  });
}
