import Image from "next/image";
import images from "../images";

const SingleImagePage = ({ params: { id } }) => {
  const photo = images.find((img) => img.id === id);

  return (
    <div className="container mx-auto my-10">
      <div className="mx-auto w-1/2">
        <div>
          <h1 className="text-3xl font-bold text-center my-4">{photo.name}</h1>
        </div>
        <Image
          src={photo.src}
          alt={photo.name}
          className="w-full object-cover aspect-square"
        />
      </div>
    </div>
  );
};

export default SingleImagePage;
