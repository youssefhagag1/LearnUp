import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const getInstructor = createAsyncThunk("/instructor/getInstructor" , async({id} , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/${id}`);
        return res.data.instructor;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
});


export const getCourses = createAsyncThunk("/instructor/getCourses" , async (_ , thunkAPI) => {
    try{
        const res = await api.get("/instructor/courses");
        return res.data.courses;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})
export const getInstructorRate = createAsyncThunk("/instructor/getInstructorRate" , async ({id} , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/${id}/rate`);
        return res.data.rate;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getStudentsInCourses = createAsyncThunk("/instructor/getStudentsInCourses" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/students`);
        return res.data.students;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})
export const getStudentInfo = createAsyncThunk("/instructor/getStudentInfo" , async(id , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/students/${id}`);
        return res.data.info;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})
export const getStudentStatistics = createAsyncThunk("/instructor/getStudentStatistics" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/students/statistics`);
        return res.data.statistics;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})
export const getInstructorEarnings = createAsyncThunk("/instructor/getInstructorEarnings" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/earnings`);
        return res.data.earnings;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getInstructorStatistics = createAsyncThunk("/instructor/getInstructorStatistics" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/statistics`);
        return res.data.insStats;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getStudentsPerMonth = createAsyncThunk("/instructor/getStudentsPerMonth" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/students/per-month`);
        return res.data.studentsPerMonth;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getEarningsPerMonth = createAsyncThunk("/instructor/getEarningsPerMonth" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/earnings/per-month`);
        return res.data.earningsPerMonth;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getMostActiveteStudents = createAsyncThunk("/instructor/getMostActiveteStudents" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/students/most-active`);
        return res.data.students;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getHighestEnrolledCourses = createAsyncThunk("/instructor/getHighestEnrolledCourses" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/courses/highest-enrolled`);
        return res.data.courses;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getHighestRatedInstructors = createAsyncThunk("/instructor/getHighestRatedInstructors" , async(_ , thunkAPI) => {
    try{
        const res = await api.get(`/instructor/highest-rated`);
        return res.data.instructors;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

const instructor = createSlice({
    name : "instructor",
    initialState : {
        instructor : null,
        loading : null,
        error : null,
        courses : [],
        students : [],
        info : null,
        rate : null,
        studentStatistics : null,
        earnings : null,
        instructorStatistics : null,
        studentsPerMonth : [],
        earningsPerMonth : [],
        mostActiveStudents : [],
        highestEnrolledCourses : [],
        highestRatedInstructors : []

    },
    extraReducers : builder => {
        builder
            .addCase(getInstructor.pending , state => {
                state.loading = true;
            })
            .addCase(getInstructor.fulfilled , (state , action) => {
                state.loading = false;
                state.instructor = action.payload;
            })
            .addCase(getInstructor.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getCourses.pending , state => {
                state.loading = true;
            })
            .addCase(getCourses.fulfilled , (state , action) => {
                state.loading = false;
                state.courses = action.payload;
            })
            .addCase(getCourses.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getInstructorRate.pending , state => {
                state.loading = true;
            })
            .addCase(getInstructorRate.fulfilled , (state , action) => {
                state.loading = false;
                state.rate = action.payload;
            })
            .addCase(getInstructorRate.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getStudentsInCourses.pending , state => {
                state.loading = true;
            })
            .addCase(getStudentsInCourses.fulfilled , (state , action) => {
                state.loading = false;
                state.students = action.payload;
            })
            .addCase(getStudentsInCourses.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getStudentInfo.pending , state => {
                state.loading = true;
            })
            .addCase(getStudentInfo.fulfilled , (state , action) => {
                state.loading = false;
                state.info = action.payload;
            })
            .addCase(getStudentInfo.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getStudentStatistics.pending , state => {
                state.loading = true;
            })
            .addCase(getStudentStatistics.fulfilled , (state , action) => {
                state.loading = false;
                state.studentStatistics = action.payload;
            })
            .addCase(getStudentStatistics.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getInstructorEarnings.pending , state => {
                state.loading = true;
            })
            .addCase(getInstructorEarnings.fulfilled , (state , action) => {
                state.loading = false;
                state.earnings = action.payload;
            })
            .addCase(getInstructorEarnings.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getInstructorStatistics.pending , state => {
                state.loading = true;
            })
            .addCase(getInstructorStatistics.fulfilled , (state , action) => {
                state.loading = false;
                state.instructorStatistics = action.payload;
            })
            .addCase(getInstructorStatistics.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getStudentsPerMonth.pending , state => {
                state.loading = true;
            })
            .addCase(getStudentsPerMonth.fulfilled , (state , action) => {
                state.loading = false;
                state.studentsPerMonth = action.payload;
            })
            .addCase(getStudentsPerMonth.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getEarningsPerMonth.pending , state => {
                state.loading = true;
            })
            .addCase(getEarningsPerMonth.fulfilled , (state , action) => {
                state.loading = false;
                state.earningsPerMonth = action.payload;
            })
            .addCase(getEarningsPerMonth.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getMostActiveteStudents.pending , state => {
                state.loading = true;
            })
            .addCase(getMostActiveteStudents.fulfilled , (state , action) => {
                state.loading = false;
                state.mostActiveStudents = action.payload;
            })
            .addCase(getMostActiveteStudents.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getHighestEnrolledCourses.pending , state => {
                state.loading = true;
            })
            .addCase(getHighestEnrolledCourses.fulfilled , (state , action) => {
                state.loading = false;
                state.highestEnrolledCourses = action.payload;
            })
            .addCase(getHighestEnrolledCourses.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getHighestRatedInstructors.pending , state => {
                state.loading = true;
            })
            .addCase(getHighestRatedInstructors.fulfilled , (state , action) => {
                state.loading = false;
                state.highestRatedInstructors = action.payload;
            })
            .addCase(getHighestRatedInstructors.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })

    }
})

export default instructor.reducer;