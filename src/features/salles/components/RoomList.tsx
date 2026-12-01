import useRooms from "@/features/salles/hooks/useRooms";
import useRoomSyncStatus from "@/features/salles/hooks/useRoomSyncStatus";
import type { Course, RoomAvailability, RoomState, RoomSyncStatus } from "@/features/salles/sallesTypes";
import useNow from "@/shared/hooks/useNow";
import cn from "@/shared/utils/cn";

const TIME_ZONE = "Europe/Paris";
// Un cours qui commence dans 15 min ou moins : salle "bientôt occupée".
const SOON_MINUTES = 15;
// Au-delà d'1 h sans synchro réussie, les horaires ne sont plus fiables.
const STALE_AFTER_MS = 60 * 60_000;
const MAX_UPCOMING = 3;

const STATE_STYLES: Record<RoomState, { card: string; text: string; label: string }> = {
  free: { card: "bg-status-success/70", text: "text-black", label: "Libre" },
  soon: { card: "bg-status-warning/80", text: "text-black", label: "Bientôt occupée" },
  busy: { card: "bg-status-critical/60", text: "text-white", label: "Occupée" },
  unknown: { card: "bg-neutral-600", text: "text-white", label: "État inconnu" },
};

function toMinutes(hour: string): number {
  const [h = 0, m = 0] = hour.split(":").map(Number);
  return h * 60 + m;
}

// Les dates PocketBase ("2026-11-29 20:13:22.606Z") ne sont pas de l'ISO strict.
function parsePbDate(value: string | undefined): Date | null {
  if (!value) return null;
  const date = new Date(value.replace(" ", "T"));
  return Number.isNaN(date.getTime()) ? null : date;
}

function parisClock(now: Date) {
  return {
    today: now.toLocaleDateString("fr-CA", { timeZone: TIME_ZONE }),
    currentHour: now.toLocaleTimeString("fr-FR", { timeZone: TIME_ZONE, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }),
  };
}

function isStale(status: RoomSyncStatus | null | undefined, now: number): boolean {
  const lastSuccess = parsePbDate(status?.last_success_at);
  return !lastSuccess || now - lastSuccess.getTime() > STALE_AFTER_MS;
}

function roomAvailability(edt: Course[] | null, today: string, currentHour: string, stale: boolean): RoomAvailability {
  const upcoming = (edt ?? [])
    .filter((course) => course.day === today && course.endHour > currentHour)
    .sort((a, b) => a.startHour.localeCompare(b.startHour));

  if (stale) return { state: "unknown", nextChange: null, upcoming };

  const next = upcoming[0];
  if (!next) return { state: "free", nextChange: null, upcoming };
  if (next.startHour <= currentHour) return { state: "busy", nextChange: next.endHour, upcoming };

  const minutesUntil = toMinutes(next.startHour) - toMinutes(currentHour);
  return { state: minutesUntil <= SOON_MINUTES ? "soon" : "free", nextChange: next.startHour, upcoming };
}

function detailText({ state, nextChange }: RoomAvailability): string {
  switch (state) {
    case "free": return nextChange ? `jusqu'à ${nextChange}` : "jusqu'à la fin de journée";
    case "soon": return `cours à ${nextChange}`;
    case "busy": return `se libère à ${nextChange}`;
    case "unknown": return "horaires non à jour";
  }
}

function StaleBanner({ status }: { status: RoomSyncStatus | null | undefined }) {
  const lastSuccess = parsePbDate(status?.last_success_at);
  const when = lastSuccess
    ? lastSuccess.toLocaleString("fr-FR", { timeZone: TIME_ZONE, day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })
    : null;

  return (
    <div role="status" className="mb-6 border border-status-warning/60 bg-status-warning/15 p-4 text-center text-sm text-foreground">
      <strong>Horaires non à jour.</strong>{" "}
      {when ? `Dernière synchronisation réussie : ${when}.` : "Aucune synchronisation réussie pour le moment."}{" "}
      L'état des salles ne peut pas être garanti.
    </div>
  );
}

function RoomCardSkeleton() {
  return <div className="h-48 animate-pulse bg-muted" aria-hidden="true" />;
}

export default function RoomList() {

  const now = useNow(60_000, { align: true });
  const rooms = useRooms();
  const syncStatus = useRoomSyncStatus();

  const isPending = rooms.isPending || syncStatus.isPending;
  const stale = !syncStatus.isPending && isStale(syncStatus.data, now);
  const { today, currentHour } = parisClock(new Date(now));

  return (
    <div className="w-full bg-background p-4 pt-14 pb-64">
      {!isPending && !rooms.error && stale && <StaleBanner status={syncStatus.data} />}

      {rooms.error ? (
        <p className="p-6 text-center text-muted-foreground">Impossible de charger les salles pour le moment.</p>
      ) : !isPending && rooms.data.length === 0 ? (
        <p className="p-6 text-center text-muted-foreground">Aucune salle n'est configurée pour le moment.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-busy={isPending}>
          {isPending
            ? Array.from({ length: 4 }, (_, i) => <RoomCardSkeleton key={i} />)
            : rooms.data.map((room) => {
              const availability = roomAvailability(room.edt, today, currentHour, stale);
              const style = STATE_STYLES[availability.state];
              const upcoming = availability.upcoming.slice(0, MAX_UPCOMING);

              return (
                <article
                  key={room.id}
                  aria-label={`${room.name} : ${style.label}, ${detailText(availability)}`}
                  className={cn("flex flex-col", style.card)}
                >
                  <div className="border-b border-white/5 bg-black/30 p-4 backdrop-blur-md">
                    <h3 className="truncate text-center text-2xl font-extrabold uppercase tracking-wider text-white">
                      {room.name}
                    </h3>
                  </div>

                  <div className={cn("flex grow flex-col items-center justify-center gap-1 p-6 text-center", style.text)}>
                    <span className="text-3xl font-bold">{style.label}</span>
                    <span className="font-mono text-lg opacity-80">{detailText(availability)}</span>

                    {upcoming.length > 0 && (
                      <ul className="mt-3 space-y-0.5 font-mono text-xs opacity-70">
                        {upcoming.map((course) => (
                          <li key={course.startHour}>{course.startHour} – {course.endHour}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })}
        </div>
      )}
    </div>
  );
}
