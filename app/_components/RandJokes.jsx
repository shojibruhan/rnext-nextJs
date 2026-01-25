import getJokesAxios from "@/utils/getJokexAxios";

const RandJokes = async () => {
  const jokes = await getJokesAxios();
  return <h2 className="mt-5">{jokes.data.value}</h2>;
};

export default RandJokes;
