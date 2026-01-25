// export const dynamic = "force-dynamic"; // defaults to auto

import getJokes from "@/utils/getJokes";
import RandJokes from "./_components/RandJokes";

const Home = async () => {
  const jokes = await getJokes();
  return (
    <main className="flex flex-col justify-center items-center min-h-screen p-24 gap-5">
      {/* Data Fetching, caching & revalidating */}
      <h1 className="text-2xl">{jokes.value}</h1>
      <RandJokes />
    </main>
  );
};

export default Home;
