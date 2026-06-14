import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { selectUserBlog } from "../reducers/blogsSlice";

const UserPage = () =>{
    const {userId} = useParams();

    const userBlogs = useSelector((state) => selectUserBlog(state,userId))

    return(
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">پست‌های این نویسنده</h2>
            {
                userBlogs.length > 0 ? userBlogs.map((blog) =>(
                    <div key={blog.id} className="p-3 rounded-xl hover:bg-indigo-50 transition-colors mb-1">
                        <Link className="text-indigo-600 text-base font-medium hover:text-indigo-800 transition-colors block" to={`/blogs/${blog.id}`}>{blog.title}</Link>
                    </div>
                )) :
                <p className="text-slate-500 text-center py-8">این نویسنده هنوز پستی ایجاد نکرده است</p>
            }
        </div>
    )
}
export default UserPage;
