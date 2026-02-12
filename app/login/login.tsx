'use client'

import Image from "next/image";
import { redirect, useRouter } from 'next/navigation';
import { FormEvent, useState, useEffect } from 'react';
import { authenticate } from '../api/api';

export default function LoginForm() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  if(typeof window !== 'undefined') {
    localStorage.setItem("Authenticated", "false");
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const authenticated = await authenticate(username, password);

    if(authenticated) {
      localStorage.setItem("Username", username);
      localStorage.setItem("Password", password);
      localStorage.setItem("Authenticated", "true");
      router.push("/photos");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="text-left space-y-6">
      <div>
        <label className="block text-xs font-bold text-gray-700 mb-2">
          Username
        </label>
        <input className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-sm bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        type="text" name="username" placeholder="Username" value={username} onChange={e => setUsername(e.currentTarget.value)} required />
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-xs font-bold text-gray-700">
          Password
          </label>
          <a href="#" className="text-xs text-indigo-600 hover:underline">
          Forgot password?
          </a>
        </div>
        <input className="w-full px-4 py-2.5 border border-gray-300 rounded-md text-sm bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
        type="password" name="password" placeholder="Password" value={password} onChange={e => setPassword(e.currentTarget.value)} required />
      </div>

      <button className="w-full bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 text-white text-sm font-semibold py-2.5 rounded-md transition duration-200" type="submit">Sign In</button>
    </form>
  )
}
