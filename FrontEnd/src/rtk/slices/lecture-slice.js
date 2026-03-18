import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const addLecture = createAsyncThunk("/lecture/addLecture" , async(data , thunkApi) => {
    try{
        const response = await api.post("/lectures" , data);
        return response.data.lecture;
    }catch(error){
        return  thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

export const updateLecture = createAsyncThunk("/lecture/updateLecture" , async({id , data} , thunkApi) => {
    try{
        const response = await api.patch(`/lectures/${id}` , data);
        return response.data.lecture;
    }catch(error){
        return  thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

export const deleteLecture = createAsyncThunk("/lecture/deleteLecture" , async({id} , thunkApi) => {
    try{
        const response = await api.delete(`/lectures/${id}`);
        return response.data.status;
    }catch(error){
        return  thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})


const lectureSlice = createSlice({
    name : "lecture",
    initialState : {
        loading : null,
        error : null,
        status : null,
        lecture : null
    },
    extraReducers : builder => {
        builder
            .addCase(addLecture.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addLecture.fulfilled, (state, action) => {
                state.loading = false;
                state.lecture = action.payload;
            })
            .addCase(addLecture.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(updateLecture.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateLecture.fulfilled, (state, action) => {
                state.loading = false;
                state.lecture = action.payload;
            })
            .addCase(updateLecture.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(deleteLecture.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteLecture.fulfilled, (state, action) => {
                state.loading = false;
                state.status = action.payload;
            })
            .addCase(deleteLecture.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
})

export default lectureSlice.reducer;