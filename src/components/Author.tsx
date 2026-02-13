import Image from "next/image";
import type { AuthorData } from "~/types";

interface AuthorProps {
  data: AuthorData;
}

export function Author({ data }: AuthorProps) {
  return (
    <div key={data.did} className="flex items-center gap-3">
      {data.avatar && (
        <Image
          src={data.avatar}
          alt={data.handle}
          width={48}
          height={48}
          className="h-12 w-12 rounded-full shrink-0"
        />
      )}
      <h3 className="text-lg font-semibold text-gray-100">{data.displayName}</h3>
    </div>
  );
}
