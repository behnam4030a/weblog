import { configureStore } from "@reduxjs/toolkit";
import blogsSlice from "../reducers/blogsSlice"
import usersSlice from "../reducers/usersSlice"
import { apiSlice } from "../api/apiSlice";

export const store = configureStore({
    reducer:{
        blogs:blogsSlice,
        users:usersSlice,
        [apiSlice.reducerPath] : apiSlice.reducer,
    },
    middleware:(getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware)
    
})

// store.dispatch(fetchUsers())
store.dispatch(apiSlice.endpoints.getAuthors.initiate())