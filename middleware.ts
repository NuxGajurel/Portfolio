import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse, type NextRequest, type NextFetchEvent } from "next/server";

export default function middleware(req: NextRequest, ev: NextFetchEvent) {
  // If Clerk keys are missing, bypass middleware instead of crashing the entire site
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    console.warn("NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY is missing in environment variables.");
    return NextResponse.next();
  }
  return clerkMiddleware()(req, ev);
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
