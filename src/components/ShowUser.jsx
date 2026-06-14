import { useSelector } from "react-redux";
import { selectUsersById } from "../reducers/usersSlice";

const ShowUser = ({userId}) =>{
    const user = useSelector(state => selectUsersById(state, userId))
    return(
        <span className="text-xs text-slate-500 font-medium">توسط {user ? user.fullName : "ناشناس"}</span>
    )
}
export default ShowUser;
