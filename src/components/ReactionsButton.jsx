import { useDispatch } from "react-redux";
import { apiSlice } from "../api/apiSlice";

const ReactionsButton = ({blog}) =>{
const dispatch = useDispatch();
const reactionEmoji = {
    like: "👍",
    hooray: "🎉",
    heart: "❤️",
    rocket: "🚀",
    eyes: "👀",
};

    const handleReaction = (name) => {
        dispatch(apiSlice.util.updateQueryData('getBlogs', undefined, (draft) => {
            const target = draft.find(b => b.id === blog.id);
            if (target) target.reactions[name]++;
        }));
        dispatch(apiSlice.util.updateQueryData('getBlog', blog.id, (draft) => {
            if (draft) draft.reactions[name]++;
        }));
    };

    const reactionButtons = Object.entries(reactionEmoji).map(([name,emoji]) =>{
        return(
            <button key={name} onClick={() => handleReaction(name)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm bg-slate-50 hover:bg-slate-100 border border-slate-200 cursor-pointer transition-all duration-150 hover:scale-105 active:scale-95">
                {emoji} <span className="text-xs text-slate-500 font-medium">{blog.reactions[name]}</span>
            </button>
        )
    })

    return(
        <div className="flex gap-1.5 flex-wrap items-center">{reactionButtons}</div>
    )
}
export default ReactionsButton;
