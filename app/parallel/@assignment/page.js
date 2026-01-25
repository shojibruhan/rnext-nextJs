import wait from "@/app/lib/wait";

const page = async () => {
  await wait(1);
  return (
    <div className="text-xl p-4 border border-gray-200 rounded h-[360px] flex items-center justify-center">
      ASSIGNMENTS
    </div>
  );
};

export default page;
