import Image from "next/image";
import { redirect } from 'next/navigation';

// Mock API
export async function authenticate(username: String, password: String) {

  if(!username || !password)
    return false;

  const userDatabase = [
    {username: "John@testing.com", password: "password"},
    {username: "testing@testing.com", password: "password"},
  ];

  const exists = userDatabase.some(
    user => (user.username.toLowerCase() === username.toLowerCase() && user.password === password)
  );

  return exists;

}
