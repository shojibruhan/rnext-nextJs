import { cookies, headers } from "next/headers";

export async function GET(req) {
  const requestHeaders = new Headers(req.headers);
  const headerList = headers();
  cookies().set("page", "2");
  console.log(requestHeaders.get("Authorization"));
  console.log(headerList.get("Authorization"));
  console.log(req.cookies.get("theme"));
  console.log(cookies().get("page"));

  return new Response("Profile API", {
    headers: {
      "set-cookie": "theme=dark",
    },
  });
}
