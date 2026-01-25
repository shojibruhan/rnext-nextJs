import Link from "next/link";

const NavBar = () => {
  return (
    <nav className="mt-5 text-yellow-200 font-bold border-b p-4">
      <ul className="flex justify-evenly items-start">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/">Assignment</Link>
        </li>
        <li>
          <Link href="/">Notification</Link>
        </li>
        <li>
          <Link href="/">Quiz</Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
