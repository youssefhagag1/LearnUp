import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const getBlogs = createAsyncThunk("/blogs/getBlogs" , async ({ limit = 9} , thunkAPI) => {
    try{
        const response = await api.get(`/blogs?limit=${limit}`);
        return response.data.data;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const userBlogs = createAsyncThunk("/blogs/userBlogs" , async (_ , thunkAPI) => {
    try{
        const response = await api.get("/profile/blogs");
        return response.data.blogs;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getBlog = createAsyncThunk("/blogs/getBlog" , async ({id} , thunkAPI) => {
    try{
        const response = await api.get(`/blogs/${id}`);
        return response.data.blog;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const createBlog = createAsyncThunk("/blogs/createBlog" , async (blogData , thunkAPI) => {
    try{
        const response = await api.post("/blogs" , blogData);
        return response.data.blog;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const updateBlog = createAsyncThunk("/blogs/updateBlog" , async ({id , blogData} , thunkAPI) => {
    try{
        const response = await api.patch(`/blogs/${id}` , blogData);
        return response.data.blog;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    } 
})

export const removeBlog = createAsyncThunk(`/blogs/removeBlog` , async({id} , thunkAPI) => {
    try{
        const response = await api.delete(`/blogs/${id}`);
        return response.data.status;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);

    }
})

export const trendingBlogs = createAsyncThunk("/blogs/trendingBlogs" , async (_ , thunkAPI) => {
    try{
        const response = await api.get("/blogs/trending");
        return response.data.blogs;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }})
const blogs = createSlice({
    name : "blogs",
    initialState : {
        data : null,
        error : null,
        loading : null,
        blog : null,
        blogs : null,
        status : null,
        trending : null
    },
    reducers : {
        reset : state => {
            state.data = null;
            state.error = null;
            state.loading = null;
            state.blog = null;
            state.blogs = null;
            state.status = null;
            state.trending = null;
        }
    },
    extraReducers : builder => {
        builder
        .addCase(getBlogs.pending , (state) =>{
            state.loading = true;
        })
        .addCase(getBlogs.fulfilled , (state ,action) =>{
            state.loading = false;
            state.data = action.payload;
        })
        .addCase(getBlogs.rejected , (state , action) =>{
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(userBlogs.pending , (state) =>{
            state.loading = true;
        })
        .addCase(userBlogs.fulfilled , (state ,action) =>{
            state.loading = false;
            state.blogs = action.payload;
        })
        .addCase(userBlogs.rejected , (state , action) =>{
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(getBlog.pending , (state) =>{
            state.loading = true;
        })
        .addCase(getBlog.fulfilled , (state ,action) =>{
            state.loading = false;
            state.blog = action.payload;
        })
        .addCase(getBlog.rejected , (state , action) =>{
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(removeBlog.pending , (state) =>{
            state.loading = true;
            state.status = null
        })
        .addCase(removeBlog.fulfilled , (state ,action) =>{
            state.loading = false;
            state.status = action.payload;
        })
        .addCase(removeBlog.rejected , (state , action) =>{
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(createBlog.pending , (state) =>{
            state.loading = true;
        })
        .addCase(createBlog.fulfilled , (state ,action) =>{
            state.loading = false;
            state.blog = action.payload;
        })
        .addCase(createBlog.rejected , (state , action) =>{
            state.loading = false;
            state.error = action.payload;
        })
        .addCase(trendingBlogs.pending , (state) =>{
            state.loading = true;
        })
        .addCase(trendingBlogs.fulfilled , (state ,action) =>{
            state.loading = false;
            state.trending = action.payload;
        })
        .addCase(trendingBlogs.rejected , (state , action) =>{
            state.loading = false;
            state.error = action.payload;
        })
        
    }
})
export const {reset} = blogs.actions;
export default blogs.reducer;