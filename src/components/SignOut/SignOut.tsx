"use client"

import React from 'react'
import { useSession, signOut } from "next-auth/react";



const SignOut = () => {
    const { data: session, status } = useSession();

    console.log("sesstionData",session)

    function handleSignout(){
        signOut({ callbackUrl: "/signin" })
    }

    if(!session){
        return null
    }
  return (
   <button onClick={handleSignout}>Sign Out</button>
  )
}

export default SignOut