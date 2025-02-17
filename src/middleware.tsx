

import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
 // const token = req.cookies.get("token")?.value;

  // Redirect to login if not authenticated
 // if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

 // return NextResponse.next(); // Allow request to continue
//}
 
// Apply middleware only to protected routes
export const config = {
  matcher: ["/about/:path*"], // Paths where middleware runs 




};
