import Image from "next/image";
import { redirect } from 'next/navigation';

export async function fetchData() {
  
  // Could add to env file in future
  const baseUrl = "https://api.pexels.com";
  const query = '/v1/search?query=nature&per_page=10';
  const api_key = process.env.NEXT_PUBLIC_PEXELS_API_KEY;

  const res = await fetch(baseUrl+query, {
    headers: {
        Authorization: api_key,
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data.photos;
    

}
