import { cookies, headers } from "next/headers";

const GET = async (request) => {
  const requestHeaders = new Headers(request.headers);
  const headerList = headers();
  cookies().set("page", "2");
  console.log(requestHeaders.get("Authorization"));
  console.log(headerList.get("Authorization"));
  console.log(request.cookies.get("theme"));
  console.log(cookies().get("page"));
  return new Response("Profile", {
    headers: {
      "Set-Cookie": "theme=dark",
    },
  });
};

export { GET };
