import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

export const createContact = createAsyncThunk("/contact/createContact" , async (data , thunkApi) => {
    try{
        const response = await api.post("/contact" , data);
        return response.data.contact;
    }catch(error){
        return thunkApi.rejectWithValue(error.response?.data || error.message);
    }

})
const contact = createSlice({
    name : "contact",
    initialState : {
        loading : null,
        error : null,
        contact : null
    },
    reducers: {
    resetContact: (state) => {
      state.contact = null;
      state.error = null;
    },
  },
    extraReducers : builder => {
        builder
            .addCase(createContact.pending , state => {
                state.loading = true;
            })
            .addCase(createContact.fulfilled , (state , action) => {
                state.loading = false;
                state.contact = action.payload;
            })
            .addCase(createContact.rejected , (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
})
export const {resetContact} = contact.actions;
export default contact.reducer;