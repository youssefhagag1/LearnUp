import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios"


export const getCart = createAsyncThunk("cart/getCart" , async (_ , thunkAPI) => {
    try{
        const response = await api.get("/cart");
        return response.data.cart;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const addToCart = createAsyncThunk("cart/addToCart" , async ({courseId} , thunkAPI) => {
    try{
        const response = await api.post("/cart" , {courseId});
        return response.data.cart;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});
export const removeCourse = createAsyncThunk("cart/removeCourse" , async({courseId} , thunkAPI) => {
    try{
        const response = await api.patch("/cart" , {courseId});
        return response.data.cart;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const clearCart = createAsyncThunk("cart/clearCart" , async (_ , thunkAPI) => {
    try{
        const response = await api.delete("/cart");
        return response.data.cart;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

const cart = createSlice({
    name : "cart",
    initialState:{
        loading : false,
        error : null,
        cart : null
    },
    extraReducers : builder => {
        builder
            .addCase(getCart.pending , state => {
                state.loading = true;
            })
            .addCase(getCart.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getCart.fulfilled , (state , action) => {
                state.loading = false;
                state.cart = action.payload;
            })
            .addCase(addToCart.pending , state => {
                state.loading = true;
            })
            .addCase(addToCart.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(addToCart.fulfilled , (state , action) => {
                state.loading = false;
                state.cart = action.payload;
            })
            .addCase(removeCourse.pending , state => {
                state.loading = true;
            })
            .addCase(removeCourse.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(removeCourse.fulfilled , (state , action) => {
                state.loading = false;
                state.cart = action.payload;
            })
            .addCase(clearCart.pending , state => {
                state.loading = true;
            })
            .addCase(clearCart.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(clearCart.fulfilled , (state , action) => {
                state.loading = false;
                state.cart = action.payload;
            })
    }
})

export default cart.reducer;

