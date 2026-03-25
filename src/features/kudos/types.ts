export type Recipient = {
  id: number;
  name: string;
  email: string;
  avatar_url: string | null;
  department_id: number | null;
};

export type HashtagItem = {
  id: number;
  name: string;
  slug: string;
};

export type WriteKudoFormState = {
  recipient: Recipient | null;
  title: string;
  bodyHtml: string;
  selectedHashtags: HashtagItem[];
  images: string[];
  isAnonymous: boolean;
};

export type FieldErrors = {
  recipient?: string;
  title?: string;
  bodyHtml?: string;
  hashtags?: string;
};

export type CreateKudoPayload = {
  receiver_id: number;
  title: string;
  content: string;
  hashtag_ids: number[];
  image_urls: string[];
  is_anonymous: boolean;
};

export type CreateKudoResponse = {
  id: number;
};

export type UserSearchResult = {
  results: Recipient[];
};

export type ApiError = {
  error: string;
};
