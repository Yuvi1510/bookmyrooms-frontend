import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    user: {
        id: null,
        fullName: null,
        email: null,
        dob: null,
        phone: null,
        enabled: null,
        userAddress: null,
        hostProfile: null,
        roles: []
    }
}

const authUserSlice = createSlice({
    name: 'authUser',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
        },
        clearUser: (state) => {
            state.user = initialState.user;
        }
    }
});

export const {setUser, clearUser} = authUserSlice.actions;
export default authUserSlice.reducer;