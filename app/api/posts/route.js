export const dynamic = "force-dynamic"; // defaults to auto

import getJokes from "@/utils/getJokes";

export async function GET() {
  const posts = await getJokes();

  return Response.json(posts);
}
