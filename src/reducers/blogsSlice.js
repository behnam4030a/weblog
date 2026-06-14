import { createAsyncThunk, createEntityAdapter, createSelector, createSlice } from "@reduxjs/toolkit";
import { createBlog, deletedBlog, getAllBlogs, updateBlog } from "../services/blogsServices";

export const fetchBlogs = createAsyncThunk("/blogs/fechBlogs",async () => {
    const response =await getAllBlogs();
    return response.data
})

export const addNewBlog = createAsyncThunk("/blogs/addNewBlog",async (initialblog) =>{
    const response = await createBlog(initialblog)
    return  response.data
})

export const deleteBlog = createAsyncThunk("/blogs/deleteBlogs",async (blogId) =>{
    await deletedBlog(blogId);
    return blogId;
})

export const editBlog = createAsyncThunk("/blogs/editBlog", async (blog) =>{
    const response = await updateBlog(blog,blog.id)
    return response.data;
})

const blogAdapter = createEntityAdapter({
    sortComparer : (a,b) => b.date.localeCompare(a.date)
})


const blogSlice = createSlice({
    name:"blogs",
    initialState:blogAdapter.getInitialState({
        status:"none",
        error:null
    }),
    reducers:{

            addAction: (state,action) =>{
                const {id , nameAction} = action.payload;
                const blogAction = state.entities[id]
                blogAction.reactions[nameAction]++
            },

    },
    extraReducers:(builder) => {
        builder
            .addCase(fetchBlogs.pending , (state,action) =>{
                state.status = "Loading"
            })
            .addCase(fetchBlogs.fulfilled , (state,action) =>{
                state.status = "Completed",
                blogAdapter.upsertMany(state,action.payload)
            })
            .addCase(fetchBlogs.rejected , (state,action) =>{
                state.status = "Failed",
                state.error = action.error.message
            })
            .addCase(addNewBlog.fulfilled , blogAdapter.addOne)
            .addCase (deleteBlog.fulfilled, blogAdapter.removeOne)
            .addCase (editBlog.fulfilled, blogAdapter.updateOne)
    }
});
    // export const allBlog = (state) => state.blogs.blogs
    export const{selectAll:allBlogs,selectById,selectIds} = blogAdapter.getSelectors((state) => state.blogs)

    export const selectUserBlog = createSelector(
        [allBlogs,(state,userId) => userId],
        (blogs,userId) => blogs.filter((blog) =>blog.userId == userId)
    )
export const {createPost,editPost,deletePost,addAction} = blogSlice.actions
export default blogSlice.reducer