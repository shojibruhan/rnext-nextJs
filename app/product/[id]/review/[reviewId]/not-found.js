"use client";
import { useParams, usePathname } from "next/navigation";

const NotFoundPage = ({ params }) => {
  const { id, reviewId } = useParams();
  const pathName = usePathname();
  return (
    <div className="bg-white h-screen">
      <h1 className="text-red-500 text-5xl text-centers flex justify-center items-center h-screen">
        Review of id:{reviewId} of your product {id} you are searching, is Not
        Found!
      </h1>
    </div>
  );
};

export default NotFoundPage;
