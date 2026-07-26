import { RequestAPI } from "@/hooks/request-api";


export type Book = {
  id?: number;
  title: string;
  author: string;
  sinopsis: string;
  story: string;
  is_free: boolean;
  image?: string;
};


const API_URL =
  process.env.NEXT_PUBLIC_API_GATEWAY_URL;

console.log("API URL =", API_URL);

// Header request
const getHeaders = (): Record<string, string> => {

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };


  if (typeof window !== "undefined") {

    const token =
      localStorage.getItem("accessToken");


    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

  }


  return headers;

};


// GET ALL BOOK
const GET_ALL_BOOK = () => {

  return RequestAPI<any>(
    "GET",
    `${API_URL}/api/books`,
    getHeaders()
  );

};



// GET BOOK BY ID
const GET_BOOK_BY_ID = (
  book_id:number
) => {

  return RequestAPI<Book>(
    "GET",
    `${API_URL}/api/books/${book_id}`,
    getHeaders()
  );

};



// CREATE BOOK
const CREATE_BOOK = (
  payload: Book
) => {

  return RequestAPI<Book>(
    "POST",
    `${API_URL}/api/books`,
    getHeaders(),
    payload
  );

};



// UPDATE BOOK
const UPDATE_BOOK = (
  book_id:number,
  payload:Book
) => {

  return RequestAPI<Book>(
    "PUT",
    `${API_URL}/api/books/${book_id}`,
    getHeaders(),
    payload
  );

};



// DELETE BOOK
const DELETE_BOOK = (
  book_id:number
) => {

  return RequestAPI<void>(
    "DELETE",
    `${API_URL}/api/books/${book_id}`,
    getHeaders()
  );

};



export {
  GET_ALL_BOOK,
  GET_BOOK_BY_ID,
  CREATE_BOOK,
  UPDATE_BOOK,
  DELETE_BOOK
};