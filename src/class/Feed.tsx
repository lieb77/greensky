// /class/Feed.tsx
import { AppBskyFeedDefs, AppBskyFeedPost } from "@atproto/api"
import { getBlobUrl } from "~/lib/api"
import { formatDate } from "~/lib/utils"

export interface AuthorData {
  did: string,
  avatar: string,
  handle: string,
  displayName: string,
}

export interface ImageData {
  ref: string,
  alt: string,
  aspect: string,
}

export interface FeedData {
  author: AuthorData,
  cid: string,
  created: string,
  text: string,
  description: string ,
  title: string,
  uri: string,
  images: ImageData[],
}


export class  Feed {

  myfeed: FeedData[] = []

  constructor(data) {

   data.forEach(post =>
   {
      let item = post.post
      if (!AppBskyFeedPost.isRecord(item.record))
        throw new Error("Expected a post with a record");

      let author  = item.author  // Several fields wrapped into this
      let cid     = item.cid     // Need this for a unique key
      let record  = item.record
      let created = formatDate(record.createdAt)
      let text    = record.text
      let description = ""
      let title       = ""
      let uri         = ""

      let images  = []

      // Dig down into the embed and look for images or external
      if('embed' in record){
        if ('images' in item.record.embed ){
          item.record.embed.images.forEach(image => {
             const iurl = getBlobUrl(author.did, image.image.original.ref)
             images.push({src: iurl})
           })
        }
        if ('external' in item.record.embed) {
          let external = item.record.embed.external
          let description = external.description
          let title = external.title
          let uri = external.uri
        }
        this.myfeed.push({
          author: author,
          cid: cid,
          created: created,
          text: text,
          description: description ,
          title: title,
          uri: uri,
          images: images,
          });
        }
    })
  }

public getFeed() : FeedData[] {
  return(this.myfeed)
}
