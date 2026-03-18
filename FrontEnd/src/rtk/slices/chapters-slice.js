import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
export const getChapter = createAsyncThunk("/chapters/getCgapter", async ({id}, thunkAPI) => {
    try {
        const response = await api.get(`/chapters/${id}`);
        return response.data.chapter;
    } catch(error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})
export const createChapter =  createAsyncThunk("/chapters/createChapter" , async (data , thunkAPI) => {
    try{
        const response = await api.post('/chapters' , data);
        return response.data.chapter;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})
export const updateChapter =  createAsyncThunk("/chapters/updateChapter" , async ({data , id} , thunkAPI) => {
    try{
        const response = await api.patch(`/chapters/${id}` , data);
        return response.data.chapter;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})

export const deleteChapter = createAsyncThunk("/chapters/deleteChapter" , async({id} , thunkAPI) => {
    try {
        const response = await api.delete(`/chapters/${id}`);
        return response.data.status;
    } catch(error) {
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
})

const chapters = createSlice({
    initialState:{
        chapter : null,
        error : null,
        loading : null,
        status : null 
    },
    name : "chapters",
   reducers : {
    reset : state => {
      state.chapter = null,
      state.error = null
    }
  },
    extraReducers : builder => {
        builder
            .addCase(getChapter.pending , state => {
                state.loading = true;
            })
            .addCase(getChapter.fulfilled , (state , action) => {
                state.loading = false;
                state.chapter = action.payload;
            })
            .addCase(getChapter.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(createChapter.pending , state => {
                state.loading = true;
            })
            .addCase(createChapter.fulfilled , (state , action) => {
                state.loading = false;
                state.chapter = action.payload;
            })
            .addCase(createChapter.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(updateChapter.pending , state => {
                state.loading = true;
            })
            .addCase(updateChapter.fulfilled , (state , action) => {
                state.loading = false;
                state.chapter = action.payload;
            })
            .addCase(updateChapter.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(deleteChapter.pending , state => {
                state.loading = true;
            })
            .addCase(deleteChapter.fulfilled , (state , action) => {
                state.loading = false;
                state.status = action.payload;
            })
            .addCase(deleteChapter.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
})
export const {reset} = chapters.actions;
export default chapters.reducer;