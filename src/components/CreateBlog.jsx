import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { nanoid } from "@reduxjs/toolkit";
import { useAddNewPostMutation, useGetAuthorsQuery } from "../api/apiSlice";

const CreateBlog = () =>{
    const [title , setTitle] = useState("");
    const [content , setContent] = useState("");
    const [userId , setUserId] = useState("");

    const navigate = useNavigate()

    const [addNewPost,{isLoading}] = useAddNewPostMutation()
    const {data:allAuthor} = useGetAuthorsQuery()

    const onSubmitForm = async ()=>{
        if(title && content && userId && !isLoading){
            await addNewPost({
                id:nanoid(),
                title,
                date: new Date().toISOString(),
                content,
                userId,
                reactions:{
                    like:0,
                    hooray:0,
                    heart:0,
                    rocket:0,
                    eyes:0,
                }
            });
            setTitle("");
            setContent("");
            setUserId("");
            navigate("/");
        }
    }

    return(
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">ایجاد پست جدید</h2>
            <form>
                <div className="mb-4">
                    <label htmlFor="title" className="block mb-2 text-sm font-medium text-slate-700">عنوان پست</label>
                    <input onChange={(e) => setTitle(e.target.value)} value={title} id="title" className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all placeholder:text-slate-300" name="title" placeholder="عنوان پست را وارد کنید" />
                </div>
                <div className="mb-4">
                    <label htmlFor="author" className="block mb-2 text-sm font-medium text-slate-700">نویسنده پست</label>
                    <select value={userId} name="author" id="author" onChange={(e) => setUserId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all">
                        <option value="" >انتخاب نویسنده...</option>
                        {
                            allAuthor?.map((author) => (
                                <option key={author.id} value={author.id} >{author.fullName}</option>
                            ))
                        }
                    </select>
                </div>
                <div className="mb-6">
                    <label htmlFor="blogContent" className="block mb-2 text-sm font-medium text-slate-700">محتوای پست</label>
                    <textarea onChange={(e) => setContent(e.target.value)} value={content} id="blogContent" rows={7} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all resize-none placeholder:text-slate-300" name="blogContent" placeholder="محتوای پست را بنویسید..." />
                </div>
                <button onClick={onSubmitForm} type="button" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition-colors duration-200 cursor-pointer">ذخیره پست</button>
            </form>
        </div>
    )
}
export default CreateBlog;
