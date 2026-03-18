import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from './../../api/axios'
import Cookies from "js-cookie"
export const enable2FA = createAsyncThunk("/2fa/enable" , async (_ ,thunkAPI) => {
    try{
        const res = await  api.post("/2fa/enable");
        console.log(res.data)
        return res.data.qrCode
    }catch(err){
        return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }

})

export const verify2FA = createAsyncThunk("/2fa/verify" , async ({token} , thunkAPI) => {
    try{
        const res = await  api.post("/2fa/verify" , {token});
        return res.data.status
    }catch(err){
        return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
})

export const login2FA = createAsyncThunk("/2fa/login" , async ({userId ,token} , thunkAPI) => {
    try{
        const res = await  api.post("/2fa/login" , {userId , token});
        if(res.data.token){
              Cookies.set("token" , res.data.token , {
                expires : 7,
                sameSite : "strict"
              })
        }
        return res.data.status
    }catch(err){
        return thunkAPI.rejectWithValue(err.response?.data || err.message)
    }
})

const twoFactor = createSlice({
    name : "twoFactor",
    initialState : {
        status : null,
        qrCode : null ,
        error : null,
        loading : null
    },
    extraReducers  : builder => {
        builder
            .addCase(enable2FA.pending , state => {
                state.loading = true
            })
            .addCase(enable2FA.fulfilled , (state, action) => {
                state.loading = false
                state.qrCode = action.payload
            })
            .addCase(enable2FA.rejected , (state) => {
                state.loading = false
            })
            .addCase(verify2FA.pending , state => {
                state.loading = true
            })
            .addCase(verify2FA.fulfilled , (state, action) => {
                state.loading = false
                state.status = action.payload
            })
            .addCase(verify2FA.rejected , (state) => {
                state.loading = false
            })
            .addCase(login2FA.pending , state => {
                state.loading = true
            })
            .addCase(login2FA.fulfilled , (state, action) => {
                state.loading = false
                state.status = action.payload
            })
            .addCase(login2FA.rejected , (state) => {
                state.loading = false
            })
    }
})

export default twoFactor.reducer