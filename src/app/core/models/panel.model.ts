export interface LoginInfo {
  id: number,
  token: string,
  admin: boolean
}
export interface EditRequest
{
   id: number,
   userId: number,
   field: "bio" | "site",
   value: string | null
}
