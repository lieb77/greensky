import Image from "next/image";
import { redirect } from "next/navigation";
import { getAuthenticatedAgent } from "~/lib/session";

export const dynamic = "force-dynamic";

export default async function Profile() {
  const agent = await getAuthenticatedAgent();
  if (!agent) redirect("/");

  const did = agent.session?.did;
  if (!did) redirect("/");

  const followers = await agent.getFollowers({ actor: did, limit: 100 });
  const people = followers.data.followers;

  const follows = await agent.getFollows({ actor: did, limit: 100 });
  const folks = follows.data.follows;

  const personCard =
    "rounded-lg border border-gray-600 bg-gray-700/80 p-3 flex flex-row items-center gap-4";

  return (
    <div className="grid gap-4 p-4">
      <h1 className="text-2xl font-bold text-gray-100">Profile</h1>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-lg border border-gray-600 bg-gray-700/80 p-4">
          <h2 className="mb-3 text-lg font-semibold text-gray-100">Followers</h2>
          <div className="flex flex-col gap-3">
            {people.map((person) => (
              <div key={person.did} className={personCard}>
                {person.avatar && (
                  <Image
                    src={person.avatar}
                    alt={person.handle}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p className="font-medium text-gray-100">{person.displayName}</p>
                  <p className="text-sm text-gray-400">@{person.handle}</p>
                  {person.description && (
                    <p className="mt-1 text-sm text-gray-300">{person.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-gray-600 bg-gray-700/80 p-4">
          <h2 className="mb-3 text-lg font-semibold text-gray-100">Following</h2>
          <div className="flex flex-col gap-3">
            {folks.map((person) => (
              <div key={person.did} className={personCard}>
                {person.avatar && (
                  <Image
                    src={person.avatar}
                    alt={person.handle}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p className="font-medium text-gray-100">{person.displayName}</p>
                  <p className="text-sm text-gray-400">@{person.handle}</p>
                  {person.description && (
                    <p className="mt-1 text-sm text-gray-300">{person.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
