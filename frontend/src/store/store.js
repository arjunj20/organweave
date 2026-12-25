import { combineReducers} from "@reduxjs/toolkit";
import { legacy_createStore as createStore} from "@reduxjs/toolkit";
import AuthReducer from "./Reducers/AuthReducer";
import HospitalReducer from "./Reducers/HospitalReducer";



const rootReducer = combineReducers({
    auth: AuthReducer,
    hospital: HospitalReducer

})
export const store = createStore(rootReducer

)