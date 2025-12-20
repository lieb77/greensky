// src/app/page.tsx
import { AppBskyFeedDefs, AppBskyFeedPost } from "@atproto/api";
import { agent } from "~/lib/api";
import Link from 'next/link'
import { formatDate } from "~/lib/utils"

// Login and retreive DID
await agent.login({ identifier: process.env.HANDLE, password: process.env.PASS})
const did = agent.session.did

const { data } = await agent.getAuthorFeed({
	actor: did,
  filter: 'posts_and_author_threads',
  limit: 25,
});
const { feed: feed, cursor: nextPage } = data

const myfeed = []

feed.map(post =>
{
	var item = post.post
	var cid = item.cid
	var record = item.record
	var created = formatDate(record.createdAt)
	var text = record.text

	if('embed' in record){
		if ('external' in item.record.embed) {
			var external = item.record.embed.external
			var description = external.description
			var title = external.title
			var uri = external.uri
			myfeed.push({
        'cid': cid,
        'created': created,
        'text': text,
        'description': description,
        'title': title,
        'uri': uri
			});
		}
	}
})

export default async function Posts() {
    return (
      <div className="grid gap-4">
       <div className="bg-gray-100 p-4 place-items-center">
        <h1 className="biggest">Posts</h1>
          {myfeed.map(post =>
            <div key={post.cid} className='warpme wide'>
              <p>{post.created}</p>
              <p>{post.text}</p>
              <p>{post.title}</p>
              <p><Link target="new" className='oldstyle' href={post.uri}>{post.description}</Link></p>
            </div>
          )}
      </div>
    </div>
  );
}

