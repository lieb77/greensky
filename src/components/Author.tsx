import Image from "next/image";
import type { AuthorData } from "~/types";

interface AuthorProps {
  data: AuthorData;
}

export function Author({ data }: AuthorProps) {
  return (
    <div key={data.did}>
      <h3>{data.displayName}</h3>
      {data.avatar && (
        <Image
          src={data.avatar}
          alt={data.handle}
          width={48}
          height={48}
          className="h-12 w-12 rounded-full"
        />
      )}
    </div>
  );
}
