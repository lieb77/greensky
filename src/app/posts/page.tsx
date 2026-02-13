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
    <div className="grid gap-4 p-4">
      <h1 className="text-2xl font-bold text-gray-100">Posts</h1>
      <div className="flex flex-col gap-4">
        {myfeed.map((post) => (
          <div
            key={post.cid}
            className="rounded-lg border border-gray-600 bg-gray-700/80 p-4 w-full max-w-2xl"
          >
            <p className="text-sm text-gray-400">{post.created}</p>
            <p className="mt-1 text-gray-100">{post.text}</p>
            {post.title && <p className="mt-1 font-medium text-gray-200">{post.title}</p>}
            <p className="mt-2">
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href={post.uri}
                className="text-blue-400 underline hover:text-blue-300"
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

