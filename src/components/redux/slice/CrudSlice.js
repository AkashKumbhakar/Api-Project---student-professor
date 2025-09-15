import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../../api/axiosInstance/axiosInstance";
import { addStreamEnd, editStreamEnd, loginEnd, logOutEnd, regEnd, streamList } from "../../../api/api";

//registration user
export const regUser = createAsyncThunk("crudOps/regUser", async (data)=>{
    const res = await axiosInstance.post(regEnd,data);
    console.log("Axios response for Register: ",res);
    alert("data submitted successfully!");
    return res?.data
    
})
//Login
export const fetchLogin = createAsyncThunk(
  "crudOps/fetchLogin",
  async (loginData) => {
    const res = await axiosInstance.post(loginEnd, loginData);
    console.log("Axios response for login check: ", res);
    sessionStorage.setItem("tokenValue", res.data.access_token);
    sessionStorage.setItem("refresh_token",res.data.refresh_token)
    return res?.data;
  }
);
//View Stream
export const fetchStream = createAsyncThunk("crudOps/fetchStream",
  async()=>{
    const res = await axiosInstance.get(streamList);
    //console.log(res);
    return res?.data;
    
  }
)
//Add Stream
export const addStream = createAsyncThunk("crudOps/addStream",
  async(data)=>{
    const res = await axiosInstance.post(addStreamEnd,data)
    console.log(res);
    return res?.data
    
  }
)
//Edit Stream
export const editStream = createAsyncThunk("crudOps/editStream",
  async({id, data})=>{
    const res = await axiosInstance.put(`${editStreamEnd}/${id}/`,data)
    console.log(res);
    return res?.data
    
  }
)
//Update Stream
export const updateStream = createAsyncThunk("crudOps/updateStream",
  async({id, data})=>{
    const res = await axiosInstance.patch(`${editStreamEnd}/${id}/`,data)
    console.log(res);
    return res?.data
    
  }
)
//Log Out 
export const logOut = createAsyncThunk("crudOps/logOut",
  async(refresh_token)=>{
    const res = await axiosInstance.post(logOutEnd,refresh_token)
    console.log(res);
    return res?.data
  }
)
const initial_value = {
  isLoading: true,
  userData: [],
  streams:[],
  error: null,
};
export const CrudSlice = createSlice({
    name:"crudOps",
    initialState: initial_value,

  extraReducers: (builder) => {
    // addUser
    builder.addCase(regUser.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(regUser.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.isLoading = false;
      state.error = null;
    });

    builder.addCase(regUser.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
    });
    //Login Check
    builder.addCase(fetchLogin.pending, (state, action) => {
      state.isLoading = true;
    });

    builder.addCase(fetchLogin.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.isLoading = false;
      state.error = null;
    });

    builder.addCase(fetchLogin.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
    });
    //fetch stream
    builder.addCase(fetchStream.pending, (state, action) => {
      state.isLoading = true;
      
    });

    builder.addCase(fetchStream.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.streams = action.payload.streams;
      state.isLoading = false;
      state.error = null;
    });

    builder.addCase(fetchStream.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
    });
    //add Stream
    builder.addCase(addStream.pending, (state, action) => {
      state.isLoading = true;
    });
    builder.addCase(addStream.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.isLoading = false;
      state.error = null;
    });

    builder.addCase(addStream.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
      });
      //edit stream
       builder.addCase(editStream.pending, (state, action) => {
      state.isLoading = true;
      console.log(action);
      
    });
    builder.addCase(editStream.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.isLoading = false;
      state.error = null;
    });

    builder.addCase(editStream.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
    });
    //update stream
       builder.addCase(updateStream.pending, (state, action) => {
      state.isLoading = true;
      console.log(action);
      
    });
    builder.addCase(updateStream.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.isLoading = false;
      state.error = null;
    });

    builder.addCase(updateStream.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
    });
    //log Out 
   
       builder.addCase(logOut.pending, (state, action) => {
      state.isLoading = true;
      console.log(action);
      
    });
    builder.addCase(logOut.fulfilled, (state, action) => {
      console.log("Action for fulfilled: ", action);
      state.isLoading = false;
      state.error = null;
    });

    builder.addCase(logOut.rejected, (state, action) => {
      console.log("Action for rejected: ", action);
      state.isLoading = false;
      state.error = action.error.message;
    });
}})


export default CrudSlice.reducer;