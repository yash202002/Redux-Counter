//Creating a new Store using Redux Toolkit
import { createSlice , configureStore} from "@reduxjs/toolkit";

const initialState = { counter: 0 , showCounter: true};

//Creating a slice of our global state with Redux Toolkit
const counterSlice = createSlice({
    name: 'counter',   // name is upto developer
    initialState: initialState,
    //map of all reducers this state slice needs
    reducers: {
        //These methods are called by Redux and they receive the latest state
        increment(state) {
            state.counter++;  //Redux Toolkit has internal libraries (imgur) which updates this state immutably in background so we are allowed to update it mutable way to make our lives easy.
        },
        decrement(state) {state.counter--},
        increase(state , action) {
            state.counter = state.counter + action.payload; 
        },
        toggleCounter(state) {
            state.showCounter = !state.showCounter;
        }
    }

});



//Old way to create Reducer function before Redux Toolkit

// const counterReducer = (state = initialState, action) => {
//     if (action.type === 'increment') {
//         return {
//             ...state,
//             counter: state.counter + 1,
//         };
//     }

//     if (action.type === 'decrement') {
//         return {
//             ...state,
//             counter: state.counter - 1,
//         };

//     }
//     if (action.type === 'increase') {
//         return {
//             ...state,
//             counter: state.counter + action.amount,
//         }
//     }

//     if ( action.type === 'toggle') {
//         return{
//             ...state,
//             showCounter: !state.showCounter,
//         }
//     }
//     return state;
// };

// const store = createStore(counterReducer); //createStore() wants a pointer at a Reducer function as a parameter

//We use configureStore() function in Redux Toolkit which creates a store but it makes merging multiple reducers in one reducer easier.

const store = configureStore({
    reducer: counterSlice.reducer
});

// createSlice() automatically  creates unique action identifiers for our diff Reducers 
export const counterActions = counterSlice.actions;

export default store;

//Previously we subscribed and dispatched from this file but now we connect 
//our React App to this Redux Store so that components of that app can dispatch and listen