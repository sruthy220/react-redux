import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./countrSlice.js";
const counterStore=configureStore({
    reducer:{
        counterReducer:counterSlice
    }
})
export default counterStore;