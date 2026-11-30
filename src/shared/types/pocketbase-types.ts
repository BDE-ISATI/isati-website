/**
* This file was @generated using pocketbase-typegen
*/

import type PocketBase from 'pocketbase'
import type { RecordService } from 'pocketbase'

export const Collections = {
	Authorigins: "_authOrigins",
	Externalauths: "_externalAuths",
	Mfas: "_mfas",
	Otps: "_otps",
	Superusers: "_superusers",
	Articles: "articles",
	ChallengeCategories: "challenge_categories",
	Challenges: "challenges",
	ClubActivities: "club_activities",
	ClubDetails: "club_details",
	ClubMember: "club_member",
	Clubs: "clubs",
	Events: "events",
	Factions: "factions",
	Locations: "locations",
	NavLinks: "nav_links",
	OrganigrammeMember: "organigramme_member",
	ParticipationScores: "participation_scores",
	Participations: "participations",
	Policies: "policies",
	Roles: "roles",
	RoomSyncConfig: "room_sync_config",
	Rooms: "rooms",
	Status: "status",
	TeamScores: "team_scores",
	Teams: "teams",
	Users: "users",
	Validations: "validations",
	WeiScoreEvents: "wei_score_events",
	Weis: "weis",
} as const
export type Collections = typeof Collections[keyof typeof Collections]

// Alias types for improved usability
export type IsoDateString = string
export type IsoAutoDateString = string & { readonly autodate: unique symbol }
export type RecordIdString = string
export type FileNameString = string & { readonly filename: unique symbol }
export type HTMLString = string

type ExpandType<T> = unknown extends T
	? T extends unknown
		? { expand?: unknown }
		: { expand: T }
	: { expand: T }

// System fields
export type BaseSystemFields<T = unknown> = {
	id: RecordIdString
	collectionId: string
	collectionName: Collections
} & ExpandType<T>

export type AuthSystemFields<T = unknown> = {
	email: string
	emailVisibility: boolean
	username: string
	verified: boolean
} & BaseSystemFields<T>

// Record types for each collection

export type AuthoriginsRecord = {
	collectionRef: string
	created: IsoAutoDateString
	fingerprint: string
	id: string
	recordRef: string
	updated: IsoAutoDateString
}

export type ExternalauthsRecord = {
	collectionRef: string
	created: IsoAutoDateString
	id: string
	provider: string
	providerId: string
	recordRef: string
	updated: IsoAutoDateString
}

export type MfasRecord = {
	collectionRef: string
	created: IsoAutoDateString
	id: string
	method: string
	recordRef: string
	updated: IsoAutoDateString
}

export type OtpsRecord = {
	collectionRef: string
	created: IsoAutoDateString
	id: string
	password: string
	recordRef: string
	sentTo?: string
	updated: IsoAutoDateString
}

export type SuperusersRecord = {
	created: IsoAutoDateString
	email: string
	emailVisibility?: boolean
	id: string
	password: string
	tokenKey: string
	updated: IsoAutoDateString
	verified?: boolean
}

export type ArticlesRecord = {
	author_id?: string
	content?: string
	created: IsoAutoDateString
	editor_id?: string
	id: string
	modified_at?: IsoDateString
	published_at?: IsoDateString
	title?: string
	updated: IsoAutoDateString
}

export type ChallengeCategoriesRecord = {
	color?: string
	created: IsoAutoDateString
	id: string
	name?: string
	updated: IsoAutoDateString
}

export const ChallengesDifficultyOptions = {
	"E1": "1",
	"E2": "2",
	"E3": "3",
	"E4": "4",
	"E5": "5",
} as const
export type ChallengesDifficultyOptions = typeof ChallengesDifficultyOptions[keyof typeof ChallengesDifficultyOptions]

export const ChallengesPhaseOptions = {
	"parcours": "parcours",
	"olympiades": "olympiades",
} as const
export type ChallengesPhaseOptions = typeof ChallengesPhaseOptions[keyof typeof ChallengesPhaseOptions]

export const ChallengesScopeOptions = {
	"individual": "individual",
	"team": "team",
} as const
export type ChallengesScopeOptions = typeof ChallengesScopeOptions[keyof typeof ChallengesScopeOptions]

export const ChallengesProofTypeOptions = {
	"image": "image",
	"video": "video",
	"link": "link",
} as const
export type ChallengesProofTypeOptions = typeof ChallengesProofTypeOptions[keyof typeof ChallengesProofTypeOptions]
export type ChallengesRecord = {
	category?: RecordIdString[]
	color?: string
	created: IsoAutoDateString
	description?: string
	difficulty?: ChallengesDifficultyOptions
	end_date?: IsoDateString
	id: string
	image?: FileNameString
	location?: RecordIdString
	max_validations?: number
	phase?: ChallengesPhaseOptions
	points?: number
	proof_count?: number
	proof_type?: ChallengesProofTypeOptions[]
	scope?: ChallengesScopeOptions
	start_date?: IsoDateString
	title?: string
	updated: IsoAutoDateString
	wei?: RecordIdString
}

export type ClubActivitiesRecord = {
	club?: RecordIdString
	created: IsoAutoDateString
	date?: IsoDateString
	description?: string
	id: string
	location?: string
	title?: string
	updated: IsoAutoDateString
}

export type ClubDetailsRecord = {
	created: IsoAutoDateString
	description?: string
	discord?: string
	icon?: FileNameString
	id: string
	name?: string
	poster?: FileNameString
	updated: IsoAutoDateString
}

export const ClubMemberRoleOptions = {
	"member": "member",
	"president": "president",
} as const
export type ClubMemberRoleOptions = typeof ClubMemberRoleOptions[keyof typeof ClubMemberRoleOptions]
export type ClubMemberRecord = {
	club?: RecordIdString
	created: IsoAutoDateString
	id: string
	joined_at?: IsoDateString
	role?: ClubMemberRoleOptions
	updated: IsoAutoDateString
	user?: RecordIdString
}

export type ClubsRecord = {
	created: IsoAutoDateString
	description?: string
	id: string
	name?: string
	updated: IsoAutoDateString
}

export type EventsRecord = {
	created: IsoAutoDateString
	date: IsoDateString
	description?: string
	id: string
	link?: string
	location?: string
	poster?: FileNameString
	title: string
	updated: IsoAutoDateString
}

export type FactionsRecord = {
	color?: string
	created: IsoAutoDateString
	description?: string
	id: string
	logo?: FileNameString
	name?: string
	updated: IsoAutoDateString
	wei?: RecordIdString
}

export type LocationsRecord = {
	created: IsoAutoDateString
	hidden?: boolean
	id: string
	label?: string
	updated: IsoAutoDateString
}

export type NavLinksRecord = {
	created: IsoAutoDateString
	enabled?: boolean
	id: string
	label?: string
	updated: IsoAutoDateString
	url?: string
}

export const OrganigrammeMemberPoleOptions = {
	"Restreint": "Restreint",
	"Evèvenement": "Evèvenement",
	"Communication": "Communication",
	"Sport & Culture": "Sport & Culture",
	"Santé": "Santé",
	"Formation": "Formation",
} as const
export type OrganigrammeMemberPoleOptions = typeof OrganigrammeMemberPoleOptions[keyof typeof OrganigrammeMemberPoleOptions]
export type OrganigrammeMemberRecord = {
	avatar?: FileNameString
	created: IsoAutoDateString
	id: string
	instagram?: string
	name?: string
	pole?: OrganigrammeMemberPoleOptions
	role?: string
	updated: IsoAutoDateString
}

export const ParticipationScoresRoleOptions = {
	"team_leader": "team_leader",
	"student": "student",
} as const
export type ParticipationScoresRoleOptions = typeof ParticipationScoresRoleOptions[keyof typeof ParticipationScoresRoleOptions]

export const ParticipationScoresStateOptions = {
	"pending": "pending",
	"assigned": "assigned",
	"cancelled": "cancelled",
} as const
export type ParticipationScoresStateOptions = typeof ParticipationScoresStateOptions[keyof typeof ParticipationScoresStateOptions]
export type ParticipationScoresRecord = {
	id: string
	role?: ParticipationScoresRoleOptions
	score?: number
	state?: ParticipationScoresStateOptions
	team?: RecordIdString
	user?: RecordIdString
	validations_count?: number
	wei?: RecordIdString
}

export const ParticipationsRoleOptions = {
	"team_leader": "team_leader",
	"student": "student",
} as const
export type ParticipationsRoleOptions = typeof ParticipationsRoleOptions[keyof typeof ParticipationsRoleOptions]

export const ParticipationsStateOptions = {
	"pending": "pending",
	"assigned": "assigned",
	"cancelled": "cancelled",
} as const
export type ParticipationsStateOptions = typeof ParticipationsStateOptions[keyof typeof ParticipationsStateOptions]
export type ParticipationsRecord = {
	created: IsoAutoDateString
	id: string
	registered_at?: IsoDateString
	role?: ParticipationsRoleOptions
	state?: ParticipationsStateOptions
	team?: RecordIdString
	updated: IsoAutoDateString
	user?: RecordIdString
	wei?: RecordIdString
}

export type PoliciesRecord = {
	action: string
	created: IsoAutoDateString
	id: string
	name?: string
	resource: string
	updated: IsoAutoDateString
}

export type RolesRecord = {
	code: string
	color: string
	created: IsoAutoDateString
	description?: string
	id: string
	label: string
	policies?: RecordIdString[]
	updated: IsoAutoDateString
}

export const RoomSyncConfigLastSyncStatusOptions = {
	"success": "success",
	"error": "error",
} as const
export type RoomSyncConfigLastSyncStatusOptions = typeof RoomSyncConfigLastSyncStatusOptions[keyof typeof RoomSyncConfigLastSyncStatusOptions]
export type RoomSyncConfigRecord<Troom_names = unknown> = {
	created: IsoAutoDateString
	ics_url: string
	id: string
	last_success_at?: IsoDateString
	last_sync_at?: IsoDateString
	last_sync_message?: string
	last_sync_status?: RoomSyncConfigLastSyncStatusOptions
	room_names: null | Troom_names
	updated: IsoAutoDateString
}

export type RoomsRecord<Tedt = unknown> = {
	checksum?: string
	created: IsoAutoDateString
	edt?: null | Tedt
	id: string
	name: string
	updated: IsoAutoDateString
}

export type StatusRecord = {
	author?: RecordIdString
	created: IsoAutoDateString
	expires_at?: IsoDateString
	id: string
	issued_at?: IsoDateString
	reason?: string
	type?: string
	updated: IsoAutoDateString
	user?: RecordIdString
}

export type TeamScoresRecord = {
	color?: string
	description?: string
	faction?: RecordIdString
	id: string
	name?: string
	score?: number
	validations_count?: number
	wei?: RecordIdString
}

export type TeamsRecord = {
	color?: string
	created: IsoAutoDateString
	description?: string
	faction?: RecordIdString
	id: string
	image?: FileNameString
	name?: string
	updated: IsoAutoDateString
	wei?: RecordIdString
}

export const UsersSchoolYearOptions = {
	"E1": "1",
	"E2": "2",
	"E3": "3",
} as const
export type UsersSchoolYearOptions = typeof UsersSchoolYearOptions[keyof typeof UsersSchoolYearOptions]

export const UsersLevelOptions = {
	"ingenieur": "ingenieur",
	"preparatoire": "preparatoire",
} as const
export type UsersLevelOptions = typeof UsersLevelOptions[keyof typeof UsersLevelOptions]

export const UsersSpecialityOptions = {
	"info": "info",
	"tis": "tis",
	"mat": "mat",
	"snr": "snr",
} as const
export type UsersSpecialityOptions = typeof UsersSpecialityOptions[keyof typeof UsersSpecialityOptions]
export type UsersRecord = {
	account_type?: string
	avatar?: FileNameString
	created: IsoAutoDateString
	deleted?: IsoDateString
	email: string
	emailVisibility?: boolean
	id: string
	level?: UsersLevelOptions
	password: string
	roles?: RecordIdString[]
	school_year?: UsersSchoolYearOptions
	speciality?: UsersSpecialityOptions
	tokenKey: string
	updated: IsoAutoDateString
	username: string
	username_changed_at?: IsoDateString
	verified?: boolean
}

export const ValidationsStatusOptions = {
	"accepted": "accepted",
	"pending": "pending",
	"refused": "refused",
} as const
export type ValidationsStatusOptions = typeof ValidationsStatusOptions[keyof typeof ValidationsStatusOptions]
export type ValidationsRecord = {
	archived?: boolean
	challenge?: RecordIdString
	created: IsoAutoDateString
	id: string
	points_awarded?: number
	proof_file?: FileNameString[]
	proof_text?: string
	public?: boolean
	reason?: string
	reviewed_at?: IsoDateString
	status?: ValidationsStatusOptions
	submitted_at?: IsoDateString
	team?: RecordIdString
	updated: IsoAutoDateString
	user?: RecordIdString
	validator?: RecordIdString
}

export const WeiScoreEventsScopeOptions = {
	"individual": "individual",
	"team": "team",
} as const
export type WeiScoreEventsScopeOptions = typeof WeiScoreEventsScopeOptions[keyof typeof WeiScoreEventsScopeOptions]
export type WeiScoreEventsRecord = {
	challenge?: RecordIdString
	id: string
	points_awarded?: number
	reviewed_at?: IsoDateString
	scope?: WeiScoreEventsScopeOptions
	team?: RecordIdString
	user?: RecordIdString
	wei?: RecordIdString
}

export type WeisRecord = {
	created: IsoAutoDateString
	description?: string
	id: string
	location?: RecordIdString
	parcours_starts_at?: IsoDateString
	registration_opens_at?: IsoDateString
	theme?: string
	title?: string
	updated: IsoAutoDateString
	weekend_ends_at?: IsoDateString
	weekend_starts_at?: IsoDateString
	year?: string
}

// Response types include system fields and match responses from the PocketBase API
export type AuthoriginsResponse<Texpand = unknown> = Required<AuthoriginsRecord> & BaseSystemFields<Texpand>
export type ExternalauthsResponse<Texpand = unknown> = Required<ExternalauthsRecord> & BaseSystemFields<Texpand>
export type MfasResponse<Texpand = unknown> = Required<MfasRecord> & BaseSystemFields<Texpand>
export type OtpsResponse<Texpand = unknown> = Required<OtpsRecord> & BaseSystemFields<Texpand>
export type SuperusersResponse<Texpand = unknown> = Required<SuperusersRecord> & AuthSystemFields<Texpand>
export type ArticlesResponse<Texpand = unknown> = Required<ArticlesRecord> & BaseSystemFields<Texpand>
export type ChallengeCategoriesResponse<Texpand = unknown> = Required<ChallengeCategoriesRecord> & BaseSystemFields<Texpand>
export type ChallengesResponse<Texpand = unknown> = Required<ChallengesRecord> & BaseSystemFields<Texpand>
export type ClubActivitiesResponse<Texpand = unknown> = Required<ClubActivitiesRecord> & BaseSystemFields<Texpand>
export type ClubDetailsResponse<Texpand = unknown> = Required<ClubDetailsRecord> & BaseSystemFields<Texpand>
export type ClubMemberResponse<Texpand = unknown> = Required<ClubMemberRecord> & BaseSystemFields<Texpand>
export type ClubsResponse<Texpand = unknown> = Required<ClubsRecord> & BaseSystemFields<Texpand>
export type EventsResponse<Texpand = unknown> = Required<EventsRecord> & BaseSystemFields<Texpand>
export type FactionsResponse<Texpand = unknown> = Required<FactionsRecord> & BaseSystemFields<Texpand>
export type LocationsResponse<Texpand = unknown> = Required<LocationsRecord> & BaseSystemFields<Texpand>
export type NavLinksResponse<Texpand = unknown> = Required<NavLinksRecord> & BaseSystemFields<Texpand>
export type OrganigrammeMemberResponse<Texpand = unknown> = Required<OrganigrammeMemberRecord> & BaseSystemFields<Texpand>
export type ParticipationScoresResponse<Texpand = unknown> = Required<ParticipationScoresRecord> & BaseSystemFields<Texpand>
export type ParticipationsResponse<Texpand = unknown> = Required<ParticipationsRecord> & BaseSystemFields<Texpand>
export type PoliciesResponse<Texpand = unknown> = Required<PoliciesRecord> & BaseSystemFields<Texpand>
export type RolesResponse<Texpand = unknown> = Required<RolesRecord> & BaseSystemFields<Texpand>
export type RoomSyncConfigResponse<Troom_names = unknown, Texpand = unknown> = Required<RoomSyncConfigRecord<Troom_names>> & BaseSystemFields<Texpand>
export type RoomsResponse<Tedt = unknown, Texpand = unknown> = Required<RoomsRecord<Tedt>> & BaseSystemFields<Texpand>
export type StatusResponse<Texpand = unknown> = Required<StatusRecord> & BaseSystemFields<Texpand>
export type TeamScoresResponse<Texpand = unknown> = Required<TeamScoresRecord> & BaseSystemFields<Texpand>
export type TeamsResponse<Texpand = unknown> = Required<TeamsRecord> & BaseSystemFields<Texpand>
export type UsersResponse<Texpand = unknown> = Required<UsersRecord> & AuthSystemFields<Texpand>
export type ValidationsResponse<Texpand = unknown> = Required<ValidationsRecord> & BaseSystemFields<Texpand>
export type WeiScoreEventsResponse<Texpand = unknown> = Required<WeiScoreEventsRecord> & BaseSystemFields<Texpand>
export type WeisResponse<Texpand = unknown> = Required<WeisRecord> & BaseSystemFields<Texpand>

// Types containing all Records and Responses, useful for creating typing helper functions

export type CollectionRecords = {
	_authOrigins: AuthoriginsRecord
	_externalAuths: ExternalauthsRecord
	_mfas: MfasRecord
	_otps: OtpsRecord
	_superusers: SuperusersRecord
	articles: ArticlesRecord
	challenge_categories: ChallengeCategoriesRecord
	challenges: ChallengesRecord
	club_activities: ClubActivitiesRecord
	club_details: ClubDetailsRecord
	club_member: ClubMemberRecord
	clubs: ClubsRecord
	events: EventsRecord
	factions: FactionsRecord
	locations: LocationsRecord
	nav_links: NavLinksRecord
	organigramme_member: OrganigrammeMemberRecord
	participation_scores: ParticipationScoresRecord
	participations: ParticipationsRecord
	policies: PoliciesRecord
	roles: RolesRecord
	room_sync_config: RoomSyncConfigRecord
	rooms: RoomsRecord
	status: StatusRecord
	team_scores: TeamScoresRecord
	teams: TeamsRecord
	users: UsersRecord
	validations: ValidationsRecord
	wei_score_events: WeiScoreEventsRecord
	weis: WeisRecord
}

export type CollectionResponses = {
	_authOrigins: AuthoriginsResponse
	_externalAuths: ExternalauthsResponse
	_mfas: MfasResponse
	_otps: OtpsResponse
	_superusers: SuperusersResponse
	articles: ArticlesResponse
	challenge_categories: ChallengeCategoriesResponse
	challenges: ChallengesResponse
	club_activities: ClubActivitiesResponse
	club_details: ClubDetailsResponse
	club_member: ClubMemberResponse
	clubs: ClubsResponse
	events: EventsResponse
	factions: FactionsResponse
	locations: LocationsResponse
	nav_links: NavLinksResponse
	organigramme_member: OrganigrammeMemberResponse
	participation_scores: ParticipationScoresResponse
	participations: ParticipationsResponse
	policies: PoliciesResponse
	roles: RolesResponse
	room_sync_config: RoomSyncConfigResponse
	rooms: RoomsResponse
	status: StatusResponse
	team_scores: TeamScoresResponse
	teams: TeamsResponse
	users: UsersResponse
	validations: ValidationsResponse
	wei_score_events: WeiScoreEventsResponse
	weis: WeisResponse
}

// Utility types for create/update operations

type ProcessCreateAndUpdateFields<T> = Omit<{
	// Omit AutoDate fields
	[K in keyof T as Extract<T[K], IsoAutoDateString> extends never ? K : never]: 
		// Convert FileNameString to File
		T[K] extends infer U ? 
			U extends (FileNameString | FileNameString[]) ? 
				U extends any[] ? File[] : File 
			: U
		: never
}, 'id'>

// Create type for Auth collections
export type CreateAuth<T> = {
	id?: RecordIdString
	email: string
	emailVisibility?: boolean
	password: string
	passwordConfirm: string
	verified?: boolean
} & ProcessCreateAndUpdateFields<T>

// Create type for Base collections
export type CreateBase<T> = {
	id?: RecordIdString
} & ProcessCreateAndUpdateFields<T>

// Update type for Auth collections
export type UpdateAuth<T> = Partial<
	Omit<ProcessCreateAndUpdateFields<T>, keyof AuthSystemFields>
> & {
	email?: string
	emailVisibility?: boolean
	oldPassword?: string
	password?: string
	passwordConfirm?: string
	verified?: boolean
}

// Update type for Base collections
export type UpdateBase<T> = Partial<
	Omit<ProcessCreateAndUpdateFields<T>, keyof BaseSystemFields>
>

// Get the correct create type for any collection
export type Create<T extends keyof CollectionResponses> =
	CollectionResponses[T] extends AuthSystemFields
		? CreateAuth<CollectionRecords[T]>
		: CreateBase<CollectionRecords[T]>

// Get the correct update type for any collection
export type Update<T extends keyof CollectionResponses> =
	CollectionResponses[T] extends AuthSystemFields
		? UpdateAuth<CollectionRecords[T]>
		: UpdateBase<CollectionRecords[T]>

// Type for usage with type asserted PocketBase instance
// https://github.com/pocketbase/js-sdk#specify-typescript-definitions

export type TypedPocketBase = {
	collection<T extends keyof CollectionResponses>(
		idOrName: T
	): RecordService<CollectionResponses[T]>
} & PocketBase
