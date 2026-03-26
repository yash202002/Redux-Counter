//Providing Store to React App by importing Provider component from react-redux by wrapping App component

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from "react-redux";

import './index.css';
import App from './App';
import store from "./store/index";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <Provider store={store}>
        <App />
    </Provider>
    );
//Now all the components can subscribe to the store and dispatch actions .
