/**
 * Shared types for the Greensky application
 */

// Bluesky/ATProto profile and feed types

export interface AuthorData {
  did: string;
  avatar: string;
  handle: string;
  displayName: string;
}

export interface ImageData {
  ref: string;
  alt: string;
  aspect: string;
  src?: string;
}

export interface FeedPostData {
  author: AuthorData;
  cid: string;
  created: string;
  text: string;
  description: string;
  title: string;
  uri: string;
  images: ImageData[];
}

/** Simplified post data for the posts page (author feed with external links only) */
export interface PostLinkData {
  cid: string;
  created: string;
  text: string;
  description: string;
  title: string;
  uri: string;
}

export interface ProfileData {
  did: string;
  handle: string;
  displayName: string;
  description?: string;
  avatar?: string;
  banner?: string;
}

/** DID (Decentralized Identifier) - e.g. did:plc:xxx */
export type DID = string;
