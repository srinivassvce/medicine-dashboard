import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface UserState {
    id: number | null;
    name: string;
    email: string;
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    id: null,
    name: '',
    email: '',
    loading: false,
    error: null,
};

// Async thunk to login user
export const loginUser = createAsyncThunk(
    'user/loginUser',
    async (credentials: { email: string; password: string }, { rejectWithValue }) => {
        try {
            const response = await fetch("http://localhost:4000/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(credentials),
            });
            if (!response.ok) {
                const errData = await response.json();
                return rejectWithValue(errData.error || `HTTP ${response.status}`);
            }
            const data = await response.json();
            return data; // { id, name, email }
        } catch (err) {
            return rejectWithValue((err as Error).message);
        }
    }
);

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        logout(state) {
            state.id = null;
            state.name = '';
            state.email = '';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.loading = false;
                state.id = action.payload.id;
                state.name = action.payload.name;
                state.email = action.payload.email;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
})

export const { logout } = userSlice.actions;

export default userSlice.reducer;