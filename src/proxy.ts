import { NextResponse,NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";



export async function proxy(request:NextRequest){

   const token = await getToken({
    req:request,
    secret: process.env.BETTER_AUTH_SECRET, 
})

   const url = request.nextUrl;

   const isAuthPage =
   url.pathname.startsWith('/signin') ||
   url.pathname.startsWith('/signup') ||
   url.pathname.startsWith('/verify')

   if(token && isAuthPage){
    return NextResponse.redirect(new URL('/dashboard',request.url))
   }

   if (!token && url.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

    //return NextResponse.redirect(new URL('/signin',request.url))
    return NextResponse.next();
}

export const config = {
    matcher:[
        "/signin",
        "/signup",
        "/dashboard/:path*"
    ]
}