import {configureStore} from '@reduxjs/toolkit';


import counterReducer from './slices/counterSlice';         
import authReducer from './slices/authSlice';   
import themeReducer from './slices/themeSlice';         
export 
const store=configureStore({
    reducer:{
        counter:counterReducer,
        auth:authReducer,
        theme:themeReducer
    }   
})