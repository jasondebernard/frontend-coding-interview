'use client'

import Image from "next/image";
import { redirect } from 'next/navigation';
import Photos from "./photos";

export default function Page() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <Photos />
    </div>
  );
}
