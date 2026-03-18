import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from  "../../api/axios"
export const addComment = createAsyncThunk("comment/addComment" , async({id , description} , thunkApi) => {
    try{
        const response = await api.post(`/blogs/${id}/comment` , {description});
        return response.data;
    }catch(error){
        return  thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

export const updateComment = createAsyncThunk("comment/updateComment" , async({id , description} , thunkApi) => {
    try{
        const response = await api.patch(`/comments/${id}` , {description});
        return response.data;
    }catch(error){
        return  thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

export const deleteComment = createAsyncThunk("comment/deleteComment" , async({id} , thunkApi) => {
    try{
        const response = await api.delete(`/comments/${id}`);
        return response.data.status;
    }catch(error){
        return  thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

const comment = createSlice({
    name : "comment",
    initialState : {
        data : null,
        status : null,
        error : null,
        loading : null
    },
    extraReducers : builder => {
        builder
            .addCase(addComment.pending , state => {
                state.loading = true;
            })
            .addCase(addComment.fulfilled , (state , action) => {
                state.loading = false;
                state.data = action.payload; 
            })
            .addCase(addComment.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload; 
            })
            .addCase(updateComment.pending , state => {
                state.loading = true;
            })
            .addCase(updateComment.fulfilled , (state , action) => {
                state.loading = false;
                state.data = action.payload; 
            })
            .addCase(updateComment.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload; 
            })
            .addCase(deleteComment.pending , state => {
                state.loading = true;
            })
            .addCase(deleteComment.fulfilled , (state , action) => {
                state.loading = false;
                state.status = action.payload; 
            })
            .addCase(deleteComment.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload; 
            })
    }
})

export default comment.reducer;