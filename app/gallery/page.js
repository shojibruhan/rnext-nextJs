import Image from "next/image";
import Link from "next/link";
import images from "./images";

const page = () => {
  return (
    <div className="container mx-auto my-10">
      <h1 className="text-3xl font-bold text-center my-4">
        Photos of a lost guy
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {images.map(({ id, src, name }) => (
          <Link key={id} href={`/gallery/${id}`}>
            <Image
              src={src}
              alt={name}
              className="w-full object-cover aspect-square"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default page;
