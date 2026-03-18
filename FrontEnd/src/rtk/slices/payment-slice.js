import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";
import { clearCart } from "./cart-slice";

export const enroll = createAsyncThunk(
  "payment/enroll",
  async ({ courseIds }, thunkApi) => {
    try {
      const response = await api.post("/payment/checkout", { courseIds });
      return response.data.url; 
    } catch (error) {
      return thunkApi.rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const confirm = createAsyncThunk(
  "payment/confirm",
  async ({ sessionId }, thunkApi) => {
    try {
      const response = await api.post("/payment/confirm", { sessionId });
      console.log(response.data)
      return response.data; 
    } catch (error) {
      return thunkApi.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const payment = createSlice({
    name : "payment",
    initialState : {
        loading : false,
        error : null,
        url : null,
        data : null
    },
    extraReducers : builder => {
        builder
            .addCase(enroll.pending , state => {
                state.loading = true
            })
            .addCase(enroll.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(enroll.fulfilled , (state , action) => {
                state.loading = false;
                state.url = action.payload;
            })
            .addCase(confirm.pending , state => {
                state.loading = true
            })
            .addCase(confirm.rejected , (state , action) => {
                state.loading = false;
                state.data = action.payload;
            })
            .addCase(confirm.fulfilled , (state , action) => {
                state.loading = false;
                state.data = action.payload;
            })
    }
})

export default payment.reducer;