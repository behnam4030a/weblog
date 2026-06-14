import { Link } from "react-router-dom";

const Navbar = () => {
    return(
        <nav className="bg-gradient-to-l from-indigo-600 to-violet-600 rounded-2xl shadow-lg mb-8 px-6 py-4 flex items-center justify-between">
            <h1 className="text-white text-xl font-bold tracking-wide">✍️ وب‌سایت ریداکسی من</h1>
            <div className="flex gap-2">
                <Link className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 transition-all duration-200 rounded-xl px-4 py-2 text-sm font-medium" to="/">وبلاگ</Link>
                <Link className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 transition-all duration-200 rounded-xl px-4 py-2 text-sm font-medium" to="/users">نویسندگان</Link>
            </div>
        </nav>
    )
}
export default Navbar;
