import { redirect } from "next/navigation";
import { getAuthenticatedAgent } from "~/lib/session";
import { parseFeedData } from "~/lib/feed";
import Link from "next/link";
import { Author } from "~/components/Author";
import { Images } from "~/components/Images";

export const dynamic = "force-dynamic";

export default async function Page() {
  const agent = await getAuthenticatedAgent();
  if (!agent) redirect("/");

  const { data } = await agent.getTimeline({});
  const { feed: postsArray } = data;
  const myfeed = parseFeedData(postsArray);

  return (
    <div className="grid gap-4">
      <div className="bg-gray-100 p-4 place-items-center">
        <h1>Feed</h1>
        {myfeed.map((post) => (
          <div key={post.cid} className="warpme wide">
            <Author data={post.author} />
            <p>Date: {post.created}</p>
            <p>{post.text}</p>
            <p>{post.title}</p>
            {post.images && post.images.length > 0 && (
              <Images images={post.images} />
            )}
            <p>
              <Link
                className="oldstyle"
                href={post.uri || "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                {post.description}
              </Link>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
