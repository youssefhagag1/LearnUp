import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from  "../../api/axios";

export const getStudentChat = createAsyncThunk("/chat/getStudentChat" , async(_ , thunkApi) => {
    try{
        const response = await api.get("/chat/student");
        return response.data.chat;
    }catch(error){
        return thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

export const getAdminChats = createAsyncThunk("/chat/getAdminChats" , async(_ , thunkApi) => {
    try{
        const response = await api.get("/chat/admin");
        return response.data.chats;
    }catch(error){
        return thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

export const getAdminChatMessages = createAsyncThunk("/chat/getAdminChatMessages" , async({chatId} , thunkApi) => {
    try{
        const response = await api.get(`/chat/admin/${chatId}/messages`);
        return response.data.messages;
    }catch(error){
        return thunkApi.rejectWithValue(error.response?.data || error.message);
    }
})

const chat = createSlice({
    name : "chat",
    initialState : {
        loading : false,
        error : null,
        studentChat : null,
        adminChats : [],
        adminChatMessages : []
    },
    reducers : {
        resetChatState : state => {
            state.loading = false;
            state.error = null;
            state.studentChat = null;
            state.adminChats = [];
            state.adminChatMessages = [];
        }
    },
    extraReducers : builder => {
        builder
            .addCase(getStudentChat.pending , state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getStudentChat.fulfilled , (state , action) => {
                state.loading = false;
                state.studentChat = action.payload;
            })
            .addCase(getStudentChat.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getAdminChats.pending , state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAdminChats.fulfilled , (state , action) => {
                state.loading = false;
                state.adminChats = action.payload;
            })
            .addCase(getAdminChats.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getAdminChatMessages.pending , state => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAdminChatMessages.fulfilled , (state , action) => {
                state.loading = false;
                state.adminChatMessages = action.payload;
            })
            .addCase(getAdminChatMessages.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
})

export const {resetChatState} = chat.actions;

export default chat.reducer;