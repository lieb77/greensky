import { AppBskyFeedDefs, AppBskyFeedPost } from "@atproto/api"
import { agent } from "~/lib/api"
import Link from 'next/link'

// Login and retreive DID
await agent.login({ identifier: process.env.HANDLE, password: process.env.PASS})
const did = agent.session.did



const getCid = (blobCid: String) => {
	const regex = /CID\((.+)\)/
	return String(blobCid).replace(regex, "$1");
};


const imageUrl = (cid: String, did: String) => {
	return "https://cdn.bsky.app/img/feed_thumbnail/plain/" + did + "/" + cid + "@jpeg"
};

async function getBlob(cid: String, authorDid: String){
console.log(did, cid) 

// 	const { bata } = await agent.com.atproto.sync.getBlob({
// 		did: authorDid,
// 		cid: cid,
// 	});
// 	console.log(did, cid) 
 
}

async function getPost(uri: String){
	const { thread } = await agent.getPostThread({
		uri: uri,
		depth: 4,
	});
	console.log(thread)
}


const { data } = await agent.getTimeline({});
const { feed: postsArray, cursor: nextPage } = data

	
const myfeed = []

 postsArray.map(post =>
 {
		var item = post.post 	
		if (!AppBskyFeedPost.isRecord(item.record))
      throw new Error("Expected a post with a record");
      
    const cid     = item.cid
    const record  = item.record
    const created = record.createdAt
		const text    = record.text
		
		var img   = "/logo.png"
		var title = "Post"
		var description = "This is a post"
		var uri = "https://paullieberman.org"
		
		
		if('embed' in record){
			if ('images' in item.record.embed) {
				const authorDid = item.author.did
				const blobCid   = item.record.embed.images[0].image.ref
				img = imageUrl(getCid(blobCid), authorDid)
			}
			if ('external' in item.record.embed) {
				const external = item.record.embed.external
				description = external.description
				title = external.title
				uri = external.uri
			}
			myfeed.push({
				'cid': cid,
				'created': created,
				'text': text,
				'description': description,
				'title': title, 
				'uri': uri,
				'img': img
			 });
    } 
})

export default async function Feed() {
    return (
      <div className="grid gap-4">
       <div className="bg-gray-100 p-4 place-items-center">                 
        <h1 className="biggest">Feed</h1>
          {myfeed.map(post =>
            <div key={post.cid} className='warpme wide'>
              <p>Date: {post.created}</p>
              <p>{post.text}</p>
              <p>{post.title}</p>
              <p><Link target="new" className='oldstyle' href={post.uri}>{post.description}</Link></p>
              <img className="postimg" alt="picture" src={post.img} />
            </div>
          )}
      </div>
    </div>
  );
}
