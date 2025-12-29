import Link from "next/link";

const Folder1 = () => {
  return (
    <div className="p-20  flex flex-col gap-10">
      <h1 className="text-3xl text-green-700">Folder 1</h1>
      <Link href="/folder1/folder2">Folder 2</Link>
    </div>
  );
};

export default Folder1;
