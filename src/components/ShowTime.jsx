import { formatDistanceToNow, parseISO } from "date-fns-jalali";

const ShowTime = ({date}) =>{
    let timeAgo = '';
    const datePost = parseISO(date) ;
    const time = formatDistanceToNow(datePost);

    timeAgo = `${time} قبل`
    return(
        <span className="text-xs text-slate-400">{timeAgo}</span>
    )
}
export default ShowTime
