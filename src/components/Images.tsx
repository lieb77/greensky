import Image from "next/image";
import type { ImageData } from "~/types";

interface ImagesProps {
  images: ImageData[];
}

export function Images({ images }: ImagesProps) {
  return (
    <div key="images" className="flex flex-wrap gap-2">
      {images.map(
        (image) =>
          image.src && (
            <Image
              key={image.src}
              alt={image.alt || "Image"}
              src={image.src}
              width={400}
              height={400}
              className="max-w-full rounded-md object-cover"
            />
          )
      )}
    </div>
  );
}
