import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios"

export const fetchProfile = createAsyncThunk("profile/fetchProfile" , async (_ , thunkAPI)  => {
    try {
        const res = await api.get("/profile");
        return res.data.user;

    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})

export const updateProfile = createAsyncThunk("profile/updateProfile", async ({id , data} , thunkAPI) => {
    try{
        const response = await api.patch(`/profile/${id}` , data);
        return response.data.user;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})

export const deleteAvatar = createAsyncThunk("profile/deleteAvatar" , async ({id} , thunkAPI) => {
    try{
        const response = await api.delete(`/profile/${id}/avatar`);
        return response.data.user;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

const profileSlice = createSlice({
    name: "profile",
    initialState: {
        loading: false,
        user: null,
        error: null
    },
    extraReducers: builder => {
        builder
            .addCase(fetchProfile.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload;
            })
            .addCase(fetchProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(updateProfile.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload; 
            })
            .addCase(updateProfile.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload; 
            })
            .addCase(deleteAvatar.pending, state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteAvatar.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload; 
            })
            .addCase(deleteAvatar.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload; 
            });
    }
});


export default profileSlice.reducer; 