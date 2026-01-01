const { NextResponse } = require("next/server");

const middleware = (request) => {
  //   console.log("middleware console");
  //   return NextResponse.next();
  //   return NextResponse.json({
  //     hello: "I'm a middleware",
  //   });

  //   console.log(request.url);
  //   if (request.url.includes("dashboard")) {
  return NextResponse.redirect(new URL("/", request.url));

  return NextResponse.next();
};

export { middleware };
export const config = {
  matcher: "/dashboard",
};
