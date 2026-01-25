import wait from "@/app/lib/wait";

const page = async () => {
  await wait(2);
  return (
    <div className="text-xl p-4 row-span-2 border border-gray-200 rounded h-[745px] flex items-center justify-center">
      NOTIFICATIONS
    </div>
  );
};

export default page;
