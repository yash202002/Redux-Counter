//useSelector hook allows us to select  a part of our state managed by the Redux store
import { useSelector, useDispatch } from "react-redux";

import classes from './Counter.module.css';

const Counter1 = () => {

    const dispatch = useDispatch();
    //useDispatch gives us a function which will dispatch an action against our Redux Store.

    //By using useSelector() , React Redux will automatially set up a subscription to the redux store for this component 
    //so the component will be updated and will receive the latest counter automatically whenever that data changes in the Redux store.

    const counter = useSelector((state) => state.counter); //this function takes a function as a parameter which will be executed by a React Redux and which determines which piece of data we wanna extract from store.
    const show = useSelector((state) => state.showCounter);

    const incrementHandler = () => {
        dispatch({ type: 'increment' });

    }

    const decrementHandler = () => {
        dispatch({ type: 'decrement' });

    }


  const increaseHandler = () => {
    dispatch({type: 'increase' , amount: 5});

  }


    const toggleCounterHandler = () => { 
        dispatch({type: 'toggle'});
    };

    return (
        <main className={classes.counter}>
            <h1>Redux Counter</h1>
            {show && <div className={classes.value}>{counter}</div>}
            <div>
                <button onClick={incrementHandler}>Increment</button>
                <button onClick={decrementHandler}>Decrement</button>
                <button onClick={increaseHandler}>Increase by 5</button>
                
            </div>
            <button onClick={toggleCounterHandler}>Toggle Counter</button>
        </main>
    );
}

export default Counter1;