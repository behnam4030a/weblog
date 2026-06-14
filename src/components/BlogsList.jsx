import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteBlog} from "../reducers/blogsSlice"
import ShowTime from "./ShowTime";
import ShowUser from "./ShowUser";
import ReactionsButton from "./ReactionsButton";
import Spinner from "../components/Spinner"
import { useGetBlogsQuery } from "../api/apiSlice";

const BlogsList = () =>{

    const {isLoading,error,data:blogs,isSuccess,isError} = useGetBlogsQuery();

    const dispatch = useDispatch();

    const orderedBlogs = blogs?.slice().sort((a,b) => b.date.localeCompare(a.date)) ?? []

    const handelDeletePost = (id) => {
        dispatch(deleteBlog(id))
    }

    return(
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-800">لیست بلاگ‌ها</h2>
                <Link className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors duration-200" to={`blogs/createBlog`}>+ پست جدید</Link>
            </div>
            {isLoading && <Spinner text="در حال بارگزاری ..." />}
            {isError && <p className="text-red-500 bg-red-50 border border-red-100 p-4 rounded-xl">{error}</p>}
            {
                isSuccess &&
                orderedBlogs.map((blog) =>(
                    <div key={blog.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-4 hover:shadow-md transition-shadow duration-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-2 leading-relaxed">{blog.title}</h3>
                        <div className="flex gap-2 items-center mb-3">
                            <ShowTime date={blog.date} />
                            <span className="text-slate-300 text-xs">|</span>
                            <ShowUser userId={blog.userId} />
                        </div>
                        <p className="text-sm text-slate-600 mb-4 leading-relaxed line-clamp-3">{blog.content}</p>
                        <div className="flex gap-2 pt-3 border-t border-slate-100 mb-3">
                            <Link className="rounded-xl px-3 py-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors" to={`blogs/${blog.id}`}>مشاهده پست</Link>
                            <Link className="rounded-xl px-3 py-1.5 text-xs font-semibold text-amber-600 bg-amber-50 hover:bg-amber-100 transition-colors" to={`blogs/editPost/${blog.id}`}>ویرایش</Link>
                            <button onClick={() => handelDeletePost(blog.id)} className="rounded-xl px-3 py-1.5 text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer">حذف</button>
                        </div>
                        <ReactionsButton blog={blog} />
                    </div>
                ))
            }
        </div>
    )
}
export default BlogsList;
