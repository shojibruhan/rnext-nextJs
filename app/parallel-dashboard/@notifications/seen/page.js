import wait from "@/app/lib/wait";
import Link from "next/link";

export default async function Notifications() {
  await wait(2000);
  return (
    <div className="text-xl p-4 row-span-2 border border-gray-200 rounded h-[745px] flex items-center justify-center gap-5">
      <span>SEEN NOTIFICATIONS ALL</span>
      <div>
        <Link href="/parallel-dashboard" className="text-blue-400">
          ALL NOTIFICATIONS
        </Link>
      </div>
    </div>
  );
}
