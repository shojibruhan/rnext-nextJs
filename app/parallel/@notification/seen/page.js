import Link from "next/link";

const page = async () => {
  return (
    <div className="text-xl p-4 row-span-2 border border-gray-200 rounded h-[745px] gap-5 flex items-center justify-center">
      <span>SEEN NOTIFICATIONS</span>
      <div>
        <Link href="/parallel" className="text-blue-400">
          ALL
        </Link>
      </div>
    </div>
  );
};

export default page;
