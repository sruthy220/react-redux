import { createSlice } from "@reduxjs/toolkit";
const counterSlice = createSlice({
    name: "counter",
    initialState: { count: 0 },//whats intial values assigned
    reducers: {
        increment: (state) => {
            state.count++
        },
        decrement: (state) => {
            state.count--
        }
        , reset: (state) => { return { ...state, count: 0 } },
        incrementByAmount: (state, actionByComponent) => { state.count += actionByComponent.payload }
    } //what are the actions
})
export const { increment,decrement,reset,incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;