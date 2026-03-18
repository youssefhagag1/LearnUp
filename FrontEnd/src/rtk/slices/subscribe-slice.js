import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
export const createSubscribtion = createAsyncThunk("/subscribe/createSubscribtion" , async ({email} , thunkApi) => {
    try{
        const response = await api.post("/subscribe" , {email});
        return response.data.subscribe;
    }catch(error){
        return thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})
export const allSubscribtions = createAsyncThunk("/subscribe/allSubscribtions" , async (data , thunkApi) => {
    try{
        const response = await api.get("/subscribe");
        return response.data.subscribtions;
    }catch(error){
        return thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

export const publishNewsViaEmail = createAsyncThunk("/subscribe/publishNewsViaEmail" , async ({subject , message} , thunkApi) => {
    try{
        const response = await api.post("/subscribe/publish" , {subject , message});
        return response.data;
    }catch(error){
        return thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

const subscribe = createSlice({
    name : "subscribe",
    initialState : {
        loading : null,
        error : null,
        subscribe : null,
        subscribtions : null,
        publishLoading : false,
        publishError : null,
        publishResult : null
    },
    reducers : {
        resetContact : state => {
            state.loading = null;
            state.error = null;
            state.subscribe = null;
            state.subscribtions = null;
        },
        resetPublishNews : state => {
            state.publishLoading = false;
            state.publishError = null;
            state.publishResult = null;
        }
    },
    extraReducers : builder => {
        builder
            .addCase(createSubscribtion.pending , state => {
                state.loading = true;
            })
            .addCase(createSubscribtion.fulfilled , (state , action) => {
                state.loading = false;
                state.subscribe = action.payload;
            })
            .addCase(createSubscribtion.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(allSubscribtions.pending , state => {
                state.loading = true;
            })
            .addCase(allSubscribtions.fulfilled , (state , action) => {
                state.loading = false;
                state.subscribtions = action.payload;
            })
            .addCase(allSubscribtions.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(publishNewsViaEmail.pending , state => {
                state.publishLoading = true;
                state.publishError = null;
                state.publishResult = null;
            })
            .addCase(publishNewsViaEmail.fulfilled , (state , action) => {
                state.publishLoading = false;
                state.publishResult = action.payload;
            })
            .addCase(publishNewsViaEmail.rejected , (state , action) => {
                state.publishLoading = false;
                state.publishError = action.payload;
            })
    }
})
export const {resetContact , resetPublishNews} = subscribe.actions;
export default subscribe.reducer;