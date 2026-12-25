const initial_state = {
    hospitals: []
};
const HospitalReducer = (state=initial_state, action)=>{

    if (action.type === "list_hospital"){

        return({...state,
            hospitals:action.payload.hospitals}
        )

    }
    if (action.type == "update_hospital"){

        return({
            ...state,
            hospitals: state.hospitals.map((hospital)=>{
                if (hospital.id === action.payload.id){
                    return ({...hospital,status:action.payload.status})
                }else{
                    return (hospital)
                }
            })
    })
    }
    

    return state


}
export default HospitalReducer