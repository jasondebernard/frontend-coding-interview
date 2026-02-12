'use client'

import Image from "next/image";
import { redirect, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createClient, ErrorResponse, PhotosWithTotalResults } from 'pexels';
import { fetchData } from "../pexels/api";

export interface Photo {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographer_url: string;
  photographer_id: number;
  avg_color: string;
  src: {
    medium: string;
  };
  alt: string;
}

export default function Photos() {
  const router = useRouter();
  const storedAuthentication = typeof window !== 'undefined' ? localStorage.getItem("Authenticated") : "";

  // Could add to env file in future
  const baseUrl = "https://api.pexels.com";
  const query = '/v1/search?query=nature&per_page=10';

  const [data, setData] = useState<Photo[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    
    if(storedAuthentication === null || storedAuthentication != "true")
      router.push('/');

    async function loadData() {
      const pexelData = await fetchData(); 
      setData(pexelData);

    }
    loadData();
    const timer = setTimeout(() => "Timeout", 2000);
    return () => clearTimeout(timer);
  }, [router]);

  function toggleFavorite(photoId: number) {

    const favoriteArray = favorites;

    if(favoriteArray.includes(photoId)) {
      const favoritesList = favoriteArray.filter(favorite => favorite !== photoId);
      setFavorites(favoritesList);
    } else {
      const favoritesList = [...favoriteArray, photoId];
      setFavorites(favoritesList);
    }
  }

  function isFavorite(photoId: number) {
    const favoriteArray = favorites;
    return favoriteArray.includes(photoId);
  }

  return (

    <div className="min-h-screen flex items-start justify-center py-8">
      <div className="w-full max-w-3xl">
      
        <div className="flex items-left gap-4 mb-10 flex flex-col">
          <div className="rounded-full flex items-center justify-left">
            <img src="/images/logo.svg" alt="Logo" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">All photos</h1>
        </div>

        <div className="flex items-start gap-6">
          <div className="flex flex-col">

            {data && data.map((photo) => (
            <div key={photo.id} className="flex flex-row items-start gap-4 mt-2">
              <button
              onClick={() => toggleFavorite(photo.id)}
              className="object-top transition-transform hover:scale-110"
              >
                {isFavorite(photo.id) && (
                  <svg className="object-top w-5 h-auto fill-current text-[#FFD600] peer w-4 h-4 mx-2" viewBox="0 0 16 16"><path
                        d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                  </svg>
                )}
                {!isFavorite(photo.id) && (
                  <svg className="object-top w-5 h-auto fill-current text-[#FFFFFF] peer w-4 h-4 mx-2 stroke-gray-400 stroke-1" viewBox="0 0 16 16"><path
                        d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
                  </svg>
                )}
              </button>

              <div className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden shadow-sm bg-gray-300">
                <img
                  src={photo.src.medium}
                  alt={photo.alt}
                  className="object-cover w-24 h-24"
                />
              </div>
              
              <div className="text-sm text-gray-600 space-y-1 flex flex-col w-full object-top align-top">
                <p className="flex items-center justify-between w-full">
                  <span className="flex font-bold text-gray-700 align-left">{photo.photographer}</span>
                  <span className="flex font-medium text-indigo-600 align-right">
                    <img className="w-4 h-4" src="/images/links.svg" alt="Logo" />
                    <a className="text-sm" href={photo.photographer_url}>Portfolio</a>
                  </span>
                </p>
                <p>{photo.alt}</p>
                <div className="flex items-center gap-2">
                  <span>{photo.avg_color}</span>
                  <span className="w-3 h-3 rounded-sm inline-block" style={{ backgroundColor: photo.avg_color }}></span>
                </div>
              </div>
            </div>
            ))}

          </div>
        </div>
      </div>
    </div>
  );
}

