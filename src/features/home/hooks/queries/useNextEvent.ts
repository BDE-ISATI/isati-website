import pb from "@/shared/lib/pocketbase";
import { useQuery } from "@tanstack/react-query";
import { ClientResponseError } from "pocketbase";

export default function useNextEvent() {
  return useQuery({
    queryKey: ["events", "next"],
    queryFn: async () => {
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);
      try {
        return await pb.collection("events").getFirstListItem(
          pb.filter('poster != "" && date >= {:from}', { from: startOfToday }),
          { sort: "date" }
        );
      } catch (err) {
        if (err instanceof ClientResponseError && err.status === 404) return null;
        throw err;
      }
    },
    retry: false
  })
}
