import type { RoomsResponse, RoomSyncConfigResponse } from "@/shared/types/pocketbase-types";

// Créneau occupé, déjà fusionné par le backend (heure de Paris, "HH:MM").
export type Course = {
  day: string
  startHour: string
  endHour: string
}

export type Room = RoomsResponse<Course[]>

export type RoomSyncStatus = Pick<
  RoomSyncConfigResponse,
  "id" | "last_sync_at" | "last_success_at" | "last_sync_status" | "last_sync_message"
>

export type RoomState = "free" | "soon" | "busy" | "unknown"

export type RoomAvailability = {
  state: RoomState
  // Heure du prochain changement d'état, ou null si plus rien aujourd'hui.
  nextChange: string | null
  // Créneaux restants de la journée (en cours compris).
  upcoming: Course[]
}
