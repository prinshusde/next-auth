"use client"

import React from 'react'

import { useSession, signOut } from "next-auth/react";

const page = () => {
  return (
    <div>Dashboard</div>
  )
}

export default page