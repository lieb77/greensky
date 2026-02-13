import { AppBskyFeedPost } from "@atproto/api";
import { getBlobUrl } from "~/lib/api";
import { formatDate } from "~/lib/utils";
import type { FeedPostData, ImageData, PostLinkData } from "~/types";

export type { AuthorData, FeedPostData, ImageData, PostLinkData } from "~/types";

/** Accepts getTimeline and getAuthorFeed response items (FeedViewPost from @atproto/api) */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseFeedData(posts: any[]): FeedPostData[] {
  return posts
    .map((post) => {
      const item = post.post;
      if (!AppBskyFeedPost.isRecord(item.record)) {
        return null;
      }

      const author = {
        ...item.author,
        avatar: item.author.avatar ?? "",
        displayName: item.author.displayName ?? "",
      };
      const cid = item.cid;
      const record = item.record;
      const created = formatDate(record.createdAt);
      const text = record.text;
      let description = "";
      let title = "";
      let uri = "";
      const images: ImageData[] = [];

      if ("embed" in record && record.embed) {
        const embed = record.embed as {
          images?: Array<{ image: { original: { ref: string } } }>;
          external?: { description?: string; title?: string; uri?: string };
        };

        if (embed.images) {
          embed.images.forEach((image) => {
            const iurl = getBlobUrl(author.did, image.image.original.ref);
            images.push({ ref: image.image.original.ref, alt: "", aspect: "", src: iurl });
          });
        }
        if (embed.external) {
          description = embed.external.description ?? "";
          title = embed.external.title ?? "";
          uri = embed.external.uri ?? "";
        }
      }

      return {
        author,
        cid,
        created,
        text,
        description,
        title,
        uri,
        images,
      };
    })
    .filter((item): item is FeedPostData => item !== null);
}

/**
 * Parse author feed to extract posts with external link embeds only.
 * Used by the Posts page.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parsePostsData(posts: any[]): PostLinkData[] {
  const result: PostLinkData[] = [];

  for (const post of posts) {
    const item = post.post;
    if (!AppBskyFeedPost.isRecord(item.record)) continue;

    const record = item.record;
    const embed = record.embed as { external?: { description?: string; title?: string; uri?: string } } | undefined;
    if (!embed?.external) continue;

    const external = embed.external;

    result.push({
      cid: item.cid,
      created: formatDate(record.createdAt),
      text: record.text,
      description: external.description ?? "",
      title: external.title ?? "",
      uri: external.uri ?? "",
    });
  }

  return result;
}
