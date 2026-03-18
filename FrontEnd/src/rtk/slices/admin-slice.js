import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const getAdminDashboardAnalytics = createAsyncThunk('admin/getAdminDashboardAnalytics', async (_ , {rejectWithValue}) => {
    try {
        const response = await api.get('/admin/dashboard-analytics');
        return response.data;
    } catch (error) {
        return rejectWithValue(error.response?.data ||error.message);
    }
});

export const getUsers = createAsyncThunk("/admin/getUsers" , async ({page = 1 , limit = 9 , search = "" , role} , {rejectWithValue}) => {
    try{
        const response = await api.get(
        `/admin/users?page=${page}&limit=${limit}&search=${search}&role=${role}`
        );
        return response.data.data;

    }catch(error){
       return rejectWithValue(error.response?.data||error.message)
    }
})

export const deleteUser = createAsyncThunk("/admin/deleteUser" , async (id , {rejectWithValue}) => {
    try{
        const response = await api.delete(`/users/${id}`);
        return response.data.status;
    }catch(error){
        return rejectWithValue(error.response?.data || error.message);
    }
});

export const getEarnings = createAsyncThunk("/admin/getEarnings" , async (_ , {rejectWithValue}) => {
    try{
        const response = await api.get("/admin/earnings");
        return response.data.data;
    }
    catch(error){
        return rejectWithValue(error.response?.data || error.message);
    }
});
const adminSlice = createSlice({
    name: "admin",
    initialState: {
        loading: false,
        error: null,
        status : null,
        overview : null,
        usersPerMonth : [],
        studentsPerMonth : [],
        instructorsPerMonth : [],
        enrollmentsPerMonth : [],
        coursesStatusDistribution : [],
        usersGenderDistribution : [],
        coursesLevelDistribution : [],
        coursesCategoryDistribution : [],
        latestStudents : [],
        usersData : [],
        earningsData : {}

    },
    reducers: {
        reset : state => {
            state.loading = false;
            state.error = null;
            state.status = null;
        }

    },
    extraReducers: (builder) => {
        builder
            .addCase(getAdminDashboardAnalytics.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAdminDashboardAnalytics.fulfilled, (state, action) => {
                state.loading = false;
                state.overview = action.payload.overview;
                state.usersPerMonth = action.payload.usersPerMonth;
                state.studentsPerMonth = action.payload.studentsPerMonth;
                state.instructorsPerMonth = action.payload.instructorsPerMonth;
                state.enrollmentsPerMonth = action.payload.enrollmentsPerMonth;
                state.coursesStatusDistribution = action.payload.coursesStatusDistribution;
                state.usersGenderDistribution = action.payload.usersGenderDistribution;
                state.coursesLevelDistribution = action.payload.coursesLevelDistribution;
                state.coursesCategoryDistribution = action.payload.coursesCategoryDistribution;
                state.latestStudents = action.payload.latestStudents;

            })
            .addCase(getAdminDashboardAnalytics.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getUsers.pending , state => {
                state.loading = true
            })
            .addCase(getUsers.fulfilled , (state , action) => {
                state.loading = false;
                state.usersData = action.payload;
            })
            .addCase(getUsers.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(deleteUser.pending , state => {
                state.loading = true;
            })
            .addCase(deleteUser.fulfilled , (state , action) => {
                state.loading = false;
                state.status = action.payload;
            })
            .addCase(deleteUser.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(getEarnings.pending , state => {
                state.loading = true;
            })
            .addCase(getEarnings.fulfilled , (state , action) => {
                state.loading = false;
                state.earningsData = action.payload;
            })
            .addCase(getEarnings.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
    },
});
export const { reset } = adminSlice.actions;
export default adminSlice.reducer;