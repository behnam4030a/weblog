import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const apiSlice = createApi({
    reducerPath:"api",
    baseQuery:fetchBaseQuery({baseUrl:"http://localhost:9000"}),
    tagTypes:["BLOG", "USER"],

    endpoints:(builder) =>({

        getBlogs:builder.query({
            query:() => "/blogs",
            providesTags:["BLOG"]
        }),

        getAuthors:builder.query({
            query:() => "/users",
            providesTags:["USER"]
        }),

        addNewAuthor:builder.mutation({
            query:(newAuthor) => ({
                url:"/users",
                method:"POST",
                body:newAuthor,
            }),
            invalidatesTags:["USER"]
        }),

        deleteAuthor:builder.mutation({
            query:(userId) => ({
                url:`/users/${userId}`,
                method:"DELETE",
            }),
            invalidatesTags:["USER"]
        }),

        getAuthor:builder.query({
            query: (userId) => `/users/${userId}`,
        }),

        getBlog:builder.query({
            query: (blogId) => `/blogs/${blogId}`,
        }),

        addNewPost:builder.mutation({
            query: (newPost) => ({
                url:"/blogs",
                method:"POST",
                body:newPost,
            }),
            async onQueryStarted(newPost, { dispatch, queryFulfilled }) {
                try {
                    const { data: savedPost } = await queryFulfilled;
                    dispatch(
                        apiSlice.util.updateQueryData('getBlogs', undefined, (draft) => {
                            draft.push(savedPost);
                        })
                    );
                } catch {}
            },
        }),
        
        editPost:builder.mutation({
            query: (blog) => ({
                url : `/blogs/${blog.id}`,
                method:"PUT",
                body:blog
            }),
            invalidatesTags:["BLOG"]
        })
    })
})

export const {useGetBlogsQuery,useGetBlogQuery,useAddNewPostMutation,useEditPostMutation,useGetAuthorsQuery,useGetAuthorQuery,useAddNewAuthorMutation,useDeleteAuthorMutation} = apiSlice
