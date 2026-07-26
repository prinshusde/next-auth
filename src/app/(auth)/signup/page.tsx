"use client"

import React, { useState } from 'react'
import {authClient} from "@/lib/auth-client"
import { redirect } from 'next/navigation'

const page = () => {

  const [form,setForm] = useState({
    name:"",
    username:"",
    email:"",
    password:""
  })

 async function handleSubmit(event: React.FormEvent<HTMLFormElement>){
      event.preventDefault()
  const { data, error } = await await authClient.signUp.email({
        name: form.name, // required
        email: form.email, // required
        password: form.password, // required
        username:form.username,
        callbackURL: "http://localhost:3000/signin",
},
{
  onRequest: (ctx) => {
    console.log("making request")
},
onSuccess: (ctx) => {
    //redirect to the dashboard or sign in page
    redirect("/dashboard")
},
onError: (ctx) => {
    // display the error message
    alert(ctx.error.message);
    console.log("request failed",ctx)
},
}
);
console.log("data",data)
     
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
          Sign up to get started
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 text-black">
        {/* Name */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            onChange={handleInputChange}
            placeholder="Enter your full name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Username */}
        <div>
          <label
            htmlFor="username"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            onChange={handleInputChange}
            placeholder="Choose a username"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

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
          Sign Up
        </button>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a
            href="/signin"
            className="text-blue-600 hover:underline font-medium"
          >
            Login
          </a>
        </p>
      </form>
    </div>
  </div>
);
}

export default page