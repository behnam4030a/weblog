import { useParams } from "react-router-dom";
import ShowTime from "./ShowTime";
import ShowUser from "./ShowUser";
import ReactionsButton from "./ReactionsButton";
import { useGetBlogQuery } from "../api/apiSlice";
import Spinner from "./Spinner";

const SingleBlog = () =>{
    const {blogId} = useParams()
    const {data:blog,isSuccess,isFetching} = useGetBlogQuery(blogId)

    return(
        <>
            {isFetching && <Spinner text="در حال بارگزاری ..." />}
            {
                isSuccess &&
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <h2 className="text-2xl font-bold text-slate-800 mb-3 leading-relaxed">{blog.title}</h2>
                    <div className="flex gap-2 items-center mb-5 pb-4 border-b border-slate-100">
                        <ShowTime date={blog.date} />
                        <span className="text-slate-300 text-xs">|</span>
                        <ShowUser userId={blog.userId} />
                    </div>
                    <p className="text-slate-700 leading-loose mb-6 text-sm">{blog.content}</p>
                    <div className="pt-4 border-t border-slate-100">
                        <ReactionsButton blog={blog} />
                    </div>
                </div>
            }
        </>
    )
}
export default SingleBlog;
