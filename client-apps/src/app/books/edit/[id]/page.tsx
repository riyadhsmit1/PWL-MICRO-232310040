"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  GET_BOOK_BY_ID,
  UPDATE_BOOK
} from "@/components/apis/BookServices";

export default function EditBookPage() {

  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    author: "",
    rating: 0,
    views: 0,
    is_free: true,
    language: "",
    sinopsis: "",
    story: "",
    image: ""
  });

  const fetchBook = async () => {

    try {

      const result =
      await GET_BOOK_BY_ID(
        Number(params.id)
      );

      if (result.success) {

        setForm(
          result.data.data
        );

      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    if (params.id) {

      fetchBook();

    }

  }, [params.id]);



  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement
    >
  ) => {

    const {
      name,
      value
    } = e.target;

    setForm({

      ...form,

      [name]:
        name === "rating" ||
        name === "views"
          ? Number(value)
          : value

    });

  };



  const handleCheckbox = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    setForm({

      ...form,

      is_free:
        e.target.checked

    });

  };



  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    const result =
    await UPDATE_BOOK(
      Number(params.id),
      form
    );

    if (result.success) {

      alert(
        "Buku berhasil diupdate"
      );

      router.push(
        "/books"
      );

    } else {

      alert(
        result.message
      );

    }

  };



  if (loading) {

    return (
      <main style={{ padding: "30px" }}>
        <h1>Loading...</h1>
      </main>
    );

  }



  return (

    <main style={{ padding: "30px" }}>

      <h1>
        Edit Buku
      </h1>

      <form
        onSubmit={handleSubmit}
      >

        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="language"
          placeholder="Language"
          value={form.language}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="rating"
          type="number"
          value={form.rating}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="sinopsis"
          placeholder="Sinopsis"
          value={form.sinopsis}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="story"
          placeholder="Story"
          value={form.story}
          onChange={handleChange}
        />

        <br /><br />

        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />

        <br /><br />

        <label>

          <input
            type="checkbox"
            checked={form.is_free}
            onChange={handleCheckbox}
          />

          Free Book

        </label>

        <br /><br />

        <button
          type="submit"
        >

          Update Buku

        </button>

      </form>

    </main>

  );

}