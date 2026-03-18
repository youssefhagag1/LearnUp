import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios"
export const addReview = createAsyncThunk("review/addReview" , async ({reviewData} , thunkAPI) => {
    try{
        const response = await api.post("/reviews" , reviewData);
        return response.data.status;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

export const topReviews = createAsyncThunk("/review/topReviews" , async (_ , thunkAPI) => {
    try{
        const response = await api.get("/reviews/top");
        return response.data.reviews;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

const reviewSlice = createSlice({
    name : "review",
    initialState:{
        loading : false,
        error : null,
        success : false,
        reviews : [],
    },
    reducers: {
        resetReviewState: (state) => {
            state.success = false;
        }
    },

    extraReducers : builder => {
        builder
            .addCase(addReview.pending , state => {
                state.loading = true;
            })
            .addCase(addReview.fulfilled , state => {
                state.loading = false;
                state.success = true;
            })
            .addCase(addReview.rejected , (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(topReviews.pending , state => {
                state.loading = true;
            })
            .addCase(topReviews.fulfilled , (state , action) => {
                state.loading = false;
                state.reviews = action.payload;
            })
            .addCase(topReviews.rejected , (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});
export default reviewSlice.reducer;
export const { resetReviewState } = reviewSlice.actions;
