import { NextResponse } from "next/server";

// // This function can be marked `async` if using `await` inside
// export function middleware(request) {
//   //   return NextResponse.redirect(new URL("/home", request.url));
//   console.log("hello");

//   //   if (request.url.includes("dashboard")) {
//   return NextResponse.rewrite(new URL("/", request.url));
//   //   }
//   //   return NextResponse.next();
// }

// // See "Matching Paths" below to learn more
// export const config = {
//   matcher: ["/dashboard", "/about"],
// };

export function middleware(request, event) {
  event.waitUntil(
    setTimeout(() => {
      console.log("done!");
    }, 2000),
  );

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
