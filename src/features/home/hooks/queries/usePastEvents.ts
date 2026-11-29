import pb from "@/shared/lib/pocketbase";
import { useQuery } from "@tanstack/react-query";
import { currentSeason } from "@/features/home/libs/season";

export default function usePastEvents() {
  const season = currentSeason();
  return useQuery({
    queryKey: ["events", "past", season.label],
    queryFn: async () => {
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);
      return await pb.collection("events").getFullList({
        filter: pb.filter('poster != "" && date < {:to} && date >= {:from}', { to: startOfToday, from: season.from }),
        sort: "-date"
      });
    }
  })
}
