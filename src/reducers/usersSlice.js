import {  createSlice,createSelector } from "@reduxjs/toolkit";
import {apiSlice} from "../api/apiSlice"



export const selectUsersResult = apiSlice.endpoints.getAuthors.select();

export const selectAllUsers = createSelector(
    selectUsersResult,
    (resultUser) => resultUser?.data ?? [] 
)

export const selectUsersById = createSelector(
    selectAllUsers,(state ,userId) => userId,
    (users,userId) => users.find(user => user.id === userId)
)

const usersSlice = createSlice({
    name : "users",
    initialState:[],
    reducers:{},

})



export default usersSlice.reducer