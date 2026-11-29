import type { Create, Update } from "@/shared/types/pocketbase-types";

export type OrganigrammeMemberCreateData = Omit<Create<"organigramme_member">, "avatar"> & { avatar?: File | null }
export type OrganigrammeMemberUpdateData = Omit<Update<"organigramme_member">, "avatar"> & { avatar?: File | null }
