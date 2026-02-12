'use client'

import Image from "next/image";
import { redirect } from 'next/navigation';
import LoginForm from "./login";

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm sm:max-w-md bg-transparent text-center">
        <div className="flex justify-center pb-4">
          <img src="/images/logo.svg" alt="Logo" />
        </div>
        <h2 className="text-base sm:text-lg font-bold text-gray-800 mb-8">
        Sign in to your account
        </h2>
        <LoginForm />
      </div>
    </div>
  );
}
