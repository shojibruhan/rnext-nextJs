import axios from "axios";

export default async function getJokesAxios() {
  return axios.get("https://api.chucknorris.io/jokes/random");
}
