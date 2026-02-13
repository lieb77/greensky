import Image from "next/image";
import { nagent } from "~/lib/api";

interface ProfileProps {
  did: string | null;
}

export default async function Profile({ did }: ProfileProps) {
  if (!did) {
    return (
      <div className="grid gap-4 bg-gray-100">
        <div className="p-4 place-items-center">
          <p className="text-gray-600">Sign in on the home page to see your profile.</p>
        </div>
      </div>
    );
  }

  const { data } = await nagent.getProfile({ actor: did });

  return (
    <div className="grid gap-4 bg-gray-100">
      <div className="p-4 place-items-center">
        {data.banner && (
          <Image
            className="banner"
            alt="Banner"
            src={data.banner}
            width={1200}
            height={300}
          />
        )}
        <div className="w-full max-w-lg">
          <div className="flex flex-row items-center">
            {data.avatar && (
              <Image
                src={data.avatar}
                alt={data.handle}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full"
              />
            )}
            <div className="ml-4 p-4">
              <p className="text-lg font-large">
                {data.displayName} @{data.handle}
              </p>
              <p>{data.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
