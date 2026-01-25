"use client";

import { useRouter } from "next/navigation";

const Button = ({ path, children }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(path);
  };
  return (
    <button
      onClick={handleClick}
      className="bg-orange-300 px-3 py-2 rounded-md text-gray-600 font-semibold"
    >
      {children}
    </button>
  );
};

export default Button;
