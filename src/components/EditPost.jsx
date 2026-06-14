import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useEditPostMutation, useGetAuthorsQuery, useGetBlogQuery } from "../api/apiSlice";

const EditPost = () =>{
    const {blogId} = useParams();

    const {data:post, isLoading:postLoading} = useGetBlogQuery(blogId);
    const {data:allAuthor, isLoading:authorsLoading} = useGetAuthorsQuery();
    const [editPost] = useEditPostMutation();

    const [title , setTitle] = useState("");
    const [content , setContent] = useState("");
    const [userId , setUserId] = useState("");

    useEffect( () =>{
        if(post){
            setTitle(post.title)
            setContent(post.content)
            setUserId(post.userId)
        }
    },[post])

    const navigate = useNavigate();

    const onSubmitForm = () => {
        if(title && content){
            editPost({
                id: blogId,
                title,
                date: new Date().toISOString(),
                content,
                userId,
                reactions: post.reactions,
            });
            navigate("/");
        }
    }

    if(postLoading || authorsLoading) return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <p className="text-slate-500 text-center py-8">در حال بارگزاری...</p>
        </div>
    );

    return(
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">ویرایش پست</h2>
            <form>
                <div className="mb-4">
                    <label htmlFor="title" className="block mb-2 text-sm font-medium text-slate-700">عنوان پست</label>
                    <input onChange={(e) => setTitle(e.target.value)} value={title} id="title" className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all" name="title" />
                </div>
                <div className="mb-4">
                    <label htmlFor="author" className="block mb-2 text-sm font-medium text-slate-700">نویسنده پست</label>
                    <select value={userId} name="author" id="author" onChange={(e) => setUserId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all">
                        <option value="">انتخاب نویسنده...</option>
                        {
                            allAuthor?.map((author) => (
                                <option key={author.id} value={author.id}>{author.fullName}</option>
                            ))
                        }
                    </select>
                </div>
                <div className="mb-6">
                    <label htmlFor="blogContent" className="block mb-2 text-sm font-medium text-slate-700">محتوای پست</label>
                    <textarea onChange={(e) => setContent(e.target.value)} value={content} id="blogContent" rows={7} className="w-full border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all resize-none" name="blogContent" />
                </div>
                <button onClick={onSubmitForm} type="button" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition-colors duration-200 cursor-pointer">ویرایش پست</button>
            </form>
        </div>
    )
}
export default EditPost;
