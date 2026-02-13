import Image from "next/image";
import { nagent } from "~/lib/api";

interface ProfileProps {
  did: string | null;
}

export default async function Profile({ did }: ProfileProps) {
  if (!did) {
    return (
      <div className="rounded-lg border border-gray-600 bg-gray-700/80 p-4">
        <p className="text-gray-300">Sign in on the home page to see your profile.</p>
      </div>
    );
  }

  const { data } = await nagent.getProfile({ actor: did });

  return (
    <div className="rounded-lg border border-gray-600 bg-gray-700/80 p-4">
      {data.banner && (
        <Image
          alt="Banner"
          src={data.banner}
          width={1200}
          height={300}
          className="mb-4 max-h-[300px] w-full rounded-md object-cover"
        />
      )}
      <div className="flex flex-row items-center gap-4">
        {data.avatar && (
          <Image
            src={data.avatar}
            alt={data.handle}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full"
          />
        )}
        <div>
          <p className="text-lg font-semibold text-gray-100">
            {data.displayName} @{data.handle}
          </p>
          <p className="text-gray-300">{data.description}</p>
        </div>
      </div>
    </div>
  );
}
