import { redirect } from "next/navigation";
import { getAuthenticatedAgent } from "~/lib/session";
import { parsePostsData } from "~/lib/feed";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Posts() {
  const agent = await getAuthenticatedAgent();
  if (!agent) redirect("/");

  const did = agent.session?.did;
  if (!did) redirect("/");

  const { data } = await agent.getAuthorFeed({
    actor: did,
    filter: "posts_and_author_threads",
    limit: 25,
  });

  const myfeed = parsePostsData(data.feed);
  return (
    <div className="grid gap-4">
      <div className="bg-gray-100 p-4 place-items-center">
        <h1 className="biggest">Posts</h1>
        {myfeed.map((post) => (
          <div key={post.cid} className="warpme wide">
            <p>{post.created}</p>
            <p>{post.text}</p>
            <p>{post.title}</p>
            <p>
              <Link target="_blank" rel="noopener noreferrer" className="oldstyle" href={post.uri}>
                {post.description}
              </Link>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

