import { combineReducers} from "@reduxjs/toolkit";
import { legacy_createStore as createStore} from "@reduxjs/toolkit";
import AuthReducer from "./Reducers/AuthReducer";



const rootReducer = combineReducers({
    auth: AuthReducer

})
export const store = createStore(rootReducer,

)