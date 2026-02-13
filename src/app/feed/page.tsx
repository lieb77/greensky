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
    <div className="grid gap-4 p-4">
      <h1 className="text-2xl font-bold text-gray-100">Feed</h1>
      <div className="flex flex-col gap-4">
        {myfeed.map((post) => (
          <div
            key={post.cid}
            className="rounded-lg border border-gray-600 bg-gray-700/80 p-4 w-full max-w-2xl"
          >
            <Author data={post.author} />
            <p className="mt-2 text-sm text-gray-400">{post.created}</p>
            <p className="mt-1 text-gray-100">{post.text}</p>
            {post.title && <p className="mt-1 font-medium text-gray-200">{post.title}</p>}
            {post.images && post.images.length > 0 && (
              <div className="mt-3">
                <Images images={post.images} />
              </div>
            )}
            {(post.uri || post.description) && (
              <p className="mt-2">
                <Link
                  href={post.uri || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 underline hover:text-blue-300"
                >
                  {post.description}
                </Link>
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
