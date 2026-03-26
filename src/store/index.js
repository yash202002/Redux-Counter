// To create Redux Store using createStore function

import { createStore } from 'redux';

const initialState = { counter: 0, showCounter: true };

const counterReducer = (state = initialState, action) => {
    if (action.type === 'increment') {

        //Always Update the State in an immutable way bcoz objects are of Reference types
        return {
            ...state,
            counter: state.counter + 1
        };
    }

    if (action.type === 'decrement') {
        return {
            ...state,
            counter: state.counter - 1
        };
    }
    if (action.type === 'increase') {
        return {
            ...state,
            counter: state.counter + action.amount,
        };
    }

    if(action.type === 'toggle') {
        return {
            ...state,
            showCounter: !state.showCounter
        };
    }

    return state;

}
const store = createStore(counterReducer);  //createStore() wants a pointer at a Reducer function as a parameter
export default store;



//Now we want to connect our React App to this Redux Store 
//so that components of that app can dispatch and listen.