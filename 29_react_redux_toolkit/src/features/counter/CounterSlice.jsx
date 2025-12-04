import { createSlice } from '@reduxjs/toolkit'


export const CounterSlice = createSlice({
  name: 'counter',                          // Name of the slice
  initialState: {
    value : 0                               // Initial state/data of slice
  },
  reducers: {                               // Reducer function logic
    increment: (state) => {                 // Reducer's logic to action name increment         // 4 (App.jsx)
      state.value += 1                                                                          // 5 (App.jsx) (further in App.jsx)
    },
    decrement: (state) => {                 // Reducer's logic to action name decrement
      state.value -= 1
    },
    incrementByAmount: (state, action) => { // Reducer's logic to action name incrementByAmount     // f
      state.value += Number(action.payload) // payload is the data we send with action              // g 
    },
    reset: (state) => {                     // Reducer's logic to action name reset
      state.value = 0;
    },
  },
})

// Action creators are generated for each case reducer function
export const { increment, decrement, incrementByAmount, reset } = CounterSlice.actions              // h (further App.jsx)

export default CounterSlice.reducer

// Initailly value is 0 so it will add 1 and if we click again then value will 1 so it will add 1 in it and will make it 2