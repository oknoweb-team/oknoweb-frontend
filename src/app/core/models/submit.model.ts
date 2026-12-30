export interface SubmitPayload {
  name: string;
  author: string;
  link: string;
  additionalInfo: string;
  tags: string[];
  token: string | null;
}

export interface SubmissionEditPayload {
  name: string;
  link: string;
  additionalInfo: string;
  author: string;
  author_id: number | null;
  tags: string[];
  date: string;
  token: string | null;
}

export interface SubmitInfo {
  id: string;
  userId: number | null
  status: SubmitStatus;
  name: string;
  author: string;
  link: string;
  additionalInfo: string;
  tags: string[];
  date: string;
  coverImage: string;
  rating: number,
  rate: "up" | "down" | null
  screenshotsCount: number
}

export interface TagInfo {
  tag: string;
  category: string;
}

export interface TagCategoryInfo {
  category: string;
  panelOnly: boolean;
  order: number;
}

export interface SubmissionReview {
  id: number;
  submissionId: string;
  author: string;
  link: string;
  rating: number;
}

export type SubmitStatus = "unverified" | "verified" | "rejected";
