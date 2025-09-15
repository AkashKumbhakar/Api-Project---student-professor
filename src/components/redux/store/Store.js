import { configureStore } from "@reduxjs/toolkit";
import  CrudReducer  from "../slice/crudSlice";


const Store = configureStore({
  reducer: {
    posts: CrudReducer,
  },
});
export default Store;
