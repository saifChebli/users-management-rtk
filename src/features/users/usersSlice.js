import { createSlice } from "@reduxjs/toolkit";









const usersSlice = createSlice({
    name : "users",
    initialState : {
        loading : false,
        error : null,
        usersList : []
    }
    
})








export default usersSlice.reducer