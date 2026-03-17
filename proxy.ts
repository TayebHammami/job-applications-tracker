import { NextRequest, NextResponse } from "next/server";
import { getSession } from "./lib/auth/auth";

export default async function (request: NextRequest) {
  const session = await getSession();
  const isDashboard = request.nextUrl.pathname.startsWith("/dashboard");

  if (!session?.user && isDashboard) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  const isSignIn = request.nextUrl.pathname.startsWith("/sign-in");
  const isSignUp = request.nextUrl.pathname.startsWith("/sign-up");

  if (session?.user && (isSignIn || isSignUp)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  return NextResponse.next();
}
