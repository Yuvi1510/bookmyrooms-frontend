import {configureStore} from '@reduxjs/toolkit';
import listingReducer from '../js/slices/listingSlice';
import roomReducer from '../js/slices/roomSlice';
import authUserReducer from '../js/slices/authUserSlice';

const store = configureStore({
  reducer: {
    listing: listingReducer,
    room: roomReducer,
    authUser: authUserReducer,
  },
});

export default store;