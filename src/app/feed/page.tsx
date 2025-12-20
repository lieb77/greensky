import { agent } from "~/lib/api"
import { Feed } from "~/class/Feed"
import Link from 'next/link'
import { Author } from "~/components/Author"
import { Images } from "~/components/Images"

export default async function Page() {

  // Login and retreive DID
  await agent.login({ identifier: process.env.HANDLE, password: process.env.PASS})
  const did = agent.session.did

  const { data } = await agent.getTimeline({});
  const { feed: postsArray, cursor: nextPage } = data
  const feed = new Feed(postsArray)
  const myfeed = feed.getFeed()

    return (
      <div className="grid gap-4">
       <div className="bg-gray-100 p-4 place-items-center">
        <h1>Feed</h1>
          {myfeed.map(post =>
            <div key={post.cid} className='warpme wide'>
              <Author data={post.author} />
              <p>Date: {post.created}</p>
              <p>{post.text}</p>
              <p>{post.title}</p>
              {post.images &&
                <Images images={post.images} />
              }
              <p><Link className='oldstyle' href={post.uri}>{post.description}</Link></p>
            </div>
          )}
      </div>
    </div>
  );
}
