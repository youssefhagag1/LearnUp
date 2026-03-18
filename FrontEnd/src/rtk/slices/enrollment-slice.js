import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const studentIsEnroll = createAsyncThunk("enrollment/studentIsEnroll" ,async ({id} , thunkAPI) => {
    try{
        const response = await api.get(`/enrollment/${id}`);
        return response.data.enrolled;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const enrollFree = createAsyncThunk("enrollment/enrollFree" , async ({id} , thunkAPI) => {
    try{
        const response = await api.post(`/enrollment/free` , {id});
        return response.data.enrolled;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

const enrollment = createSlice({
    initialState : {
        loading : false,
        error : null,
        enrolled : null,
    },
    name : "enrollment",
    extraReducers : builder => {
        builder
            .addCase(studentIsEnroll.pending , state => {
                state.loading = true;
            })
            .addCase(studentIsEnroll.fulfilled , (state , action) => {
                state.loading = false;
                state.enrolled = action.payload;
            })
            .addCase(studentIsEnroll.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(enrollFree.pending , state => {
                state.loading = true;
            })
            .addCase(enrollFree.fulfilled , (state , action) => {
                state.loading = false;
                state.enrolled = action.payload;
            })
            .addCase(enrollFree.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
});

export default enrollment.reducer;