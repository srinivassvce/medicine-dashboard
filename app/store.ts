import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/userSlice";
import medicineReducer from "./features/medicineSlice";
export const store = configureStore({
    reducer: {
        user: userReducer,
        medicine: medicineReducer
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;