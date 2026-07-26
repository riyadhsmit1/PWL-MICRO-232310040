"use client";

import AuthGuard from "@/components/auth/AuthGuard";
import { useState } from "react";
import { CREATE_BOOK } from "@/components/apis/BookServices";
import { useRouter } from "next/navigation";


export default function CreateBookPage() {

    const router = useRouter();


    const [form, setForm] = useState({

        title:"",
        author:"",
        rating:0,
        views:0,
        is_free:true,
        language:"",
        sinopsis:"",
        story:"",
        image:""

    });



    const handleChange = (
        e:any
    )=>{

        const {name,value,type,checked}=e.target;


        setForm({

            ...form,

            [name]:
            type==="checkbox"
            ? checked
            : value

        });

    };



    const handleSubmit = async(
        e:any
    )=>{

        e.preventDefault();


        const result =
        await CREATE_BOOK(form);



        if(result.success){

            alert("Buku berhasil ditambahkan");

            router.push("/books");

        }else{

            alert(result.message);

        }

    };




    return (
<AuthGuard>
        <main style={{padding:"30px"}}>


            <h1>
                Tambah Buku
            </h1>


            <form
            onSubmit={handleSubmit}
            >


                <input
                name="title"
                placeholder="Judul Buku"
                onChange={handleChange}
                />


                <br/><br/>


                <input
                name="author"
                placeholder="Author"
                onChange={handleChange}
                />


                <br/><br/>


                <input
                name="language"
                placeholder="Language"
                onChange={handleChange}
                />


                <br/><br/>


                <textarea
                name="sinopsis"
                placeholder="Sinopsis"
                onChange={handleChange}
                />


                <br/><br/>


                <textarea
                name="story"
                placeholder="Story"
                onChange={handleChange}
                />


                <br/><br/>


                <input
                name="image"
                placeholder="Image URL"
                onChange={handleChange}
                />


                <br/><br/>


                <label>

                <input
                type="checkbox"
                name="is_free"
                checked={form.is_free}
                onChange={handleChange}
                />

                Free Book

                </label>


                <br/><br/>


                <button>
                    Simpan
                </button>


            </form>


        </main>
</AuthGuard>
    );

}