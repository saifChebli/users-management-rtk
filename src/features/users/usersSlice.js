import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchUsersApi } from "./usersApi";



// Fetch users
export const fetchUsersList = createAsyncThunk(
    "users/fetchUsersList",
    async () => {
        const response = await fetchUsersApi()
        return response.data
    }
)





const usersSlice = createSlice({
    name : "users",
    initialState : {
        loading : false,
        error : null,
        usersList : []
    },
    reducers : {} , // Create normal logic ( without asynchronous logic )
    extraReducers : (builder) => {
        builder.addCase(fetchUsersList.pending , (state) =>{
            state.loading = true
        })
        .addCase(fetchUsersList.fulfilled , (state , action) => {
            state.loading = false
            state.usersList = action.payload
        })
    }
})








export default usersSlice.reducer