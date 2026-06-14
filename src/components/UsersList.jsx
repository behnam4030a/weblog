import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useGetAuthorsQuery, useAddNewAuthorMutation, useDeleteAuthorMutation } from "../api/apiSlice";
import { selectAllUsers } from "../reducers/usersSlice";

const UsersList = () => {
    useGetAuthorsQuery()
    const users = useSelector(selectAllUsers)
    const [addNewAuthor] = useAddNewAuthorMutation()
    const [deleteAuthor] = useDeleteAuthorMutation()
    const [author, setAuthor] = useState("")

    const handelSubmitForm = async () => {
        if (author) {
            await addNewAuthor({ fullName: author })
            setAuthor("")
        }
    }

    const handeldeleteAuthor = async (userId) => {
        await deleteAuthor(userId)
    }

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
            <h2 className="text-xl font-bold text-slate-800 mb-6">مدیریت نویسندگان</h2>
            <form className="mb-6 pb-6 border-b border-slate-100">
                <label htmlFor="author" className="block mb-2 text-sm font-medium text-slate-700">نام نویسنده جدید</label>
                <input onChange={(e) => setAuthor(e.target.value)} value={author} id="author" className="w-full border border-slate-200 rounded-xl p-3 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all placeholder:text-slate-300" name="author" placeholder="نام نویسنده را وارد کنید" />
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors duration-200 cursor-pointer" type="button" onClick={() => handelSubmitForm()}>افزودن نویسنده</button>
            </form>
            <ul className="space-y-1">
                {
                    users.map((user) => (
                        <li key={user.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                            <Link className="text-indigo-600 font-medium hover:text-indigo-800 transition-colors" to={`/users/${user.id}`}>{user.fullName}</Link>
                            <button onClick={() => handeldeleteAuthor(user.id)} className="text-slate-400 hover:text-red-500 hover:bg-red-50 w-8 h-8 flex items-center justify-center rounded-lg transition-all cursor-pointer text-sm">✕</button>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}
export default UsersList
