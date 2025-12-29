import Link from "next/link";

const Folder4 = () => {
  return (
    <div className="p-20  flex flex-col gap-10">
      <h1 className="text-3xl text-green-700">Folder 4</h1>
      <Link href="/folder1/folder3">Folder 3</Link>
      <Link href="/contact" className="text-yellow-100">
        Contact
      </Link>
    </div>
  );
};

export default Folder4;
