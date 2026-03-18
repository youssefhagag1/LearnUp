import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
import Cookies from "js-cookie";

export const register = createAsyncThunk(
  "auth/register",
  async ({ userData }, thunkAPI) => {
    try {
      const res = await api.post("/auth/register", userData);

      if (res.data?.token) {
        Cookies.set("token", res.data.token, {
          expires: 7,
          sameSite: "strict",
        });
      }

      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data || err.message
      );
    }
  }
);

export const login = createAsyncThunk('auth/login' , async({userData} , thunkAPI) => {
  try{
    const res = await api.post("/auth/login" , userData);
    if(res.data?.token){
      Cookies.set("token" , res.data.token , {
        expires : 7,
        sameSite : "strict"
      })
    }
    return res.data;

  }catch(err){
    return thunkAPI.rejectWithValue(err.response?.data || err.message)
  }
})
export const googleAuth = createAsyncThunk("auth/googleAuth" , async ({credential} , thunkAPI) => {
  try{
    const res = await api.post("/auth/google" , { token : credential });
    if(res.data?.token){
      Cookies.set("token" , res.data.token , {
        expires : 7,
        sameSite : "strict"
      })
    }
    return res.data;
  }catch(error){
    return thunkAPI.rejectWithValue(error.response?.data || error.message)
  }
})

export const logout = createAsyncThunk("auth/logout" , async (_ , thunkAPI) => {
  try{
    const res = await api.post("/auth/logout");
    return res.data;
  }catch(error){
    return thunkAPI.rejectWithValue(error.response?.data || err.message)
  }
})

const authSlice = createSlice({
    initialState : {
        loading : false,
        error : null,
        data : null
    },
    name : "auth",
    extraReducers : builder => {
        builder
            .addCase(register.pending , (state) => {
                state.loading = true;
                state.error = null;   
                state.data = null;
            })
            .addCase(register.fulfilled , (state , action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(register.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(login.pending , (state) => {
                state.loading = true;
                state.error = null;   
                state.data = null;
            })
            .addCase(login.fulfilled , (state , action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(login.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(googleAuth.pending , (state) => {
                state.loading = true;
                state.error = null;   
                state.data = null;
            })
            .addCase(googleAuth.fulfilled , (state , action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(googleAuth.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(logout.pending, state => {
              state.loading = true;
              state.error = null;
            })
            .addCase(logout.fulfilled, state => {
              state.loading = false;
              state.data = null;
            })
            .addCase(logout.rejected, (state, action) => {
              state.loading = false;
              state.error = action.payload;
            });
            }
})

export default authSlice.reducer;