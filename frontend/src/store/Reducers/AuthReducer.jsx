
const initialState = {
    access: null,
    user: null,
    isAuthenticated: false,
    isInitializing: true
};

const AuthReducer = (state = initialState, action) => {
    switch (action.type) {
        case "LOGIN":
        case "RESTORE_SESSION":
            return {
                ...state,
                access: action.payload.access,
                user: action.payload.user,
                isAuthenticated: true,
                isInitializing: false
            };

        case "LOGOUT":
            return {
                ...initialState,
                isInitializing: false
            };

        case "AUTH_INITIALIZATION_FAILED":
            return {
                ...initialState,
                isInitializing: false
            };

        default:
            return state;
    }
};

export default AuthReducer;
