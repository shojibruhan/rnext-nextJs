import Link from "next/link";

const Navbar = () => {
  return (
    <ul className="flex justify-around items-center gap-8 mt-5 border-b-2 mb-1">
      <li>
        <Link href="\">Home</Link>
      </li>
      <li>
        <Link href="/dashboard">Dashboard</Link>
      </li>
      <li>
        <Link href="/about">About Us</Link>
      </li>
    </ul>
  );
};

export default Navbar;
