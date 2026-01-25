export const dynamic = "force-dynamic"; // defaults to auto

const getJokes = async () => {
  const res = await fetch("https://api.chucknorris.io/jokes/random");

  if (!res.ok) {
    throw new Error("Fetch Error...");
  }
  return res.json();
};

export default getJokes;
