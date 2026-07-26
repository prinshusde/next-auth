"use client"

import React, { useState } from 'react'
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const page = () => {
    const [error, setError] = useState("");
    const router = useRouter()

  const [form,setForm] = useState({
    email:"",
    password:""
  })

 async function handleSubmit(event: React.FormEvent<HTMLFormElement>){
      event.preventDefault()
  
      const result = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false, // handle redirect yourself
        callbackUrl: "/dashboard",
      });

      console.log("result",result)

      if (result?.error) {
        setError("Invalid email or password");
        return;
      }
      if (result?.ok) {
        router.replace("/dashboard");
        router.refresh();
      }
     
 }

 const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>)=>{
  const {name,value}  = event.target;

  setForm((prev)=>({
      ...prev,
      [name]:value
  }))
 }

 console.log("form,",form)


 return (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
        <p className="text-gray-500 mt-2">
          Sign In to get started
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 text-black">


        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            onChange={handleInputChange}
            placeholder="Enter your email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            onChange={handleInputChange}
            placeholder="Create a password"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-3 rounded-lg"
        >
          Sign In
        </button>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600">
          Dont have an account?{" "}
          <a
            href="/signup"
            className="text-blue-600 hover:underline font-medium"
          >
            Sign Up
          </a>
        </p>
      </form>
    </div>
  </div>
);
}

export default page