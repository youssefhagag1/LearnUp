import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const studentCourses = createAsyncThunk("student/studentCourses" , async (_ , thunkAPI) => {
    try{
        const response = await api.get("/student/courses");
        return response.data.courses;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});


export const studentWatchLecture = createAsyncThunk("student/studentWatchLecture" , async ({id} , thunkAPI) => {
    try{
        const response = await api.post(`/student/watch/${id}`);
        return response.data.watch;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getStudentInfo = createAsyncThunk("student/getStudentInfo" , async (id , thunkAPI) => {
    try{
        const response = await api.get(`/student/info/${id}`);
        return response.data.info;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});

const student = createSlice({
    initialState : {
        loading : false,
        error : null,
        courses : null,
        watch : false,
        info : null
    },
    name : "student",
    extraReducers : builder => {
        builder
            .addCase(studentCourses.pending , (state) => {
                state.loading = true;
            })
            .addCase(studentCourses.fulfilled , (state , action) => {
                state.loading = false;
                state.courses = action.payload;
            })
            .addCase(studentCourses.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(studentWatchLecture.pending , state => {
                state.loading = true;
                state.watch = false;
            })
            .addCase(studentWatchLecture.fulfilled , (state , action) => {
                state.loading = false;
                state.watch = action.payload;
            })
            .addCase(studentWatchLecture.rejected , (state , action) => {
                state.loading = false;
                state.watch = false;
                state.error = action.payload;
            })
            .addCase(getStudentInfo.pending , state => {
                state.loading = true;
                state.info = null;
            })
            .addCase(getStudentInfo.fulfilled , (state , action) => {
                state.loading = false;
                state.info = action.payload;
            })
            .addCase(getStudentInfo.rejected , (state , action) => {
                state.loading = false;
                state.info = null;
                state.error = action.payload;
            })

    }
})

export default student.reducer;