type Role = "admin" | "super_admin" | "okno_unit" | "submit_moderator"

export interface OknoId {
  id: number,
  username: string | null,
  first_name: string,
  roles: Role[],
  is_banned: boolean,
  reputation: number,
  bio: string | null,

  itch: string | null,
  youtube: string | null,
  tg_channel: string | null,
  soundcloud: string | null,
  bandcamp: string | null,
  github: string | null,
  boosty: string | null,
  site: string | null,

  respect: number,
}

export interface OknoIdEdit {
  bio: string | null,

  itch: string | null,
  youtube: string | null,
  tg_channel: string | null,
  soundcloud: string | null,
  bandcamp: string | null,
  github: string | null,
  boosty: string | null,
  site: string | null,
}

export interface Notification {
  id: number;
  title: string;
  body: string;
}
