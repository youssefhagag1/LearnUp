import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";


export const fetchCourses = createAsyncThunk(
  "courses/fetchCourses",
  async ({ page, limit, category = "", price = "" , rate = "" , level = "" , search = "" }, thunkApi) => {
    try {
      const res = await api.get(`/courses?category=${category}&price=${price}&rate=${rate}&level=${level}&search=${search}&page=${page}&limit=${limit}`);
      return res.data.data;
    } catch (err) {
      return thunkApi.rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const categoriesOfCourses = createAsyncThunk(`/courses/categoriesOfCourses` , async(_ , thunkApi) => {
  try{
    const res = await api.get(`/categories`);
    return res.data;
  }catch (err) {
    return thunkApi.rejectWithValue(err.response?.data || err.message);
  }
})


export const coursesCategory = createAsyncThunk(`/courses/coursesCategory` , async ({category , page , limit} , thunkApi) => {
  try{
    const res = await api.get(`/categories/${category}?page=${page}&limit=${limit}`);
    return res.data;
  }catch (err) {
    return thunkApi.rejectWithValue(err.response?.data || err.message);
  }
})
export const addCourse = createAsyncThunk(`/courses/addCourse` , async (course , thunkApi) => {
  try{
    const res = await api.post(`/courses` , course);
    return res.data.course;
  }catch (err) {
    return thunkApi.rejectWithValue(err.response?.data || err.message);
  }
})
export const updateCourse = createAsyncThunk(`/courses/updateCourse` , async ({id , course} , thunkApi) => {
  try{
    const res = await api.patch(`/courses/${id}` , course);
    return res.data.course;
  }catch (err) {
    return thunkApi.rejectWithValue(err.response?.data || err.message);
  }
})
export const deleteCourse = createAsyncThunk("course/deleteCourse" , async ({id} , thunkAPI) => {
    try{
        const response = await api.delete(`courses/${id}`);
        return response.data.status;
    }catch(error){
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})


export const fetchPublicCourse = createAsyncThunk("courses/fetchPublicCourse" , async ({id}, thunkApi) => {
  try{
    const res = await api.get(`/courses/${id}`);
    return res.data.course;
  }catch(error){
    return thunkApi.rejectWithValue(error.response?.data || error.message)
  }
})
export const studentCourse = createAsyncThunk("courses/studentCourse" , async ({id} , thunkAPI) => {
    try{
        const response = await api.get(`/student/courses/${id}`);
        return response.data.course;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
})

export const getChapters = createAsyncThunk("/chapters/getChapters" , async ({id} , thunkAPI) => {
    try{
        const response = await api.get(`courses/${id}/chapters`);
        return response.data.chapters;
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || error.message)
    }
});

const coursesSlice = createSlice({
  name: "courses",
  initialState: {
    data : null,
    loading: false,
    error: null,
    categories : null,
    course : null,
    status : null,
    chapters : [],
  },
  reducers : {
    reset : state => {
      state.course = null,
      state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(coursesCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(coursesCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(coursesCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(categoriesOfCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(categoriesOfCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(categoriesOfCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(addCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.course = action.payload;
      })
      .addCase(addCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.course = action.payload;
      })
      .addCase(updateCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.status = action.payload;
      })
      .addCase(deleteCourse.rejected, (state, action) => {
        state.loading = false;
        state.status = action.payload;
      })
      .addCase(fetchPublicCourse.pending , (state) =>{
                state.loading = true;
            })
            .addCase(fetchPublicCourse.fulfilled , (state ,action) =>{
                state.loading = false;
                state.course = action.payload;
            })
            .addCase(fetchPublicCourse.rejected , (state , action) =>{
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(studentCourse.pending , state => {
                state.loading = true;
            })
            .addCase(studentCourse.fulfilled , (state , action) => {
                state.loading = false;
                state.course = action.payload;
            })
            .addCase(studentCourse.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
    .addCase(getChapters.pending , state => {
                state.loading = true;
            })
    .addCase(getChapters.fulfilled , (state , action) => {
                state.loading = false;
                state.chapters = action.payload;
            })
            .addCase(getChapters.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })  
  },
});
export const {reset} = coursesSlice.actions;
export default coursesSlice.reducer;
