"use client";
import { usePathname } from "next/navigation";

const NotFoundPage = () => {
  const pathName = usePathname();
  return (
    <div className="bg-white h-screen">
      <h1 className="text-red-500 text-5xl text-centers flex justify-center items-center h-screen">
        Page {'"'}
        <span className="text-3xl italic text-gray-500 px-3">{pathName}</span>
        {'"'} you are searching, is Not Found!
      </h1>
    </div>
  );
};

export default NotFoundPage;
