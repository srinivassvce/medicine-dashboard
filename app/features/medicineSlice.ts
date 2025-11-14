import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface MedicineState {
    id?: number | null;
    name: string;
    description: string;
    dosage: number;
    user_id?: number | null;
    frequency: {
        before: {
            breakfast: boolean;
            lunch: boolean;
            dinner: boolean;
        },
        after: {
            breakfast: boolean;
            lunch: boolean;
            dinner: boolean;
        }
    }

}

interface MedicineSliceState {
    items: MedicineState[];
    loading: boolean;
    error: string | null;
}

const initialState: MedicineSliceState = {
    items: [],
    loading: false,
    error: null,
};

// Async thunk to fetch medicines from backend
export const fetchMedicines = createAsyncThunk(
    'medicine/fetchMedicines',
    async (userId: string, { rejectWithValue }) => {
        try {
            const response = await fetch(`http://localhost:4000/medicines?user_id=${userId}`);
            if (!response.ok) {
                return rejectWithValue(`HTTP ${response.status}: ${response.statusText}`);
            }
            const data = await response.json();
            return data; // array of medicines with nested frequency
        } catch (err) {
            return rejectWithValue((err as Error).message);
        }
    }
);

// Async thunk to add a medicine
export const addMedicine = createAsyncThunk(
    'medicine/addMedicine',
    async (medicine: MedicineState, { rejectWithValue }) => {
        try {
            const response = await fetch("http://localhost:4000/medicines", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(medicine),
            });
            if (!response.ok) {
                const errData = await response.json();
                return rejectWithValue(errData.error || `HTTP ${response.status}`);
            }
            const data = await response.json();
            return data; // { id: ... }
        } catch (err) {
            return rejectWithValue((err as Error).message);
        }
    }
);

export const medicineSlice = createSlice({
    name: 'medicine',
    initialState,
    reducers: {
        // Local reducers for cache manipulation if needed
        removeMedicine(state, action) {
            state.items = state.items.filter(med => med.id !== action.payload);
        },
    },
    extraReducers: (builder) => {
        // fetchMedicines
        builder
            .addCase(fetchMedicines.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMedicines.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchMedicines.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });

        // addMedicine
        builder
            .addCase(addMedicine.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addMedicine.fulfilled, (state, action) => {
                state.loading = false;
                // After successfully adding, we could refetch or add to items optimistically
                // For now, just clear the error
            })
            .addCase(addMedicine.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});
export const selectMedicineById = (state: { medicine: MedicineSliceState }, id: string | number) => {
    return state.medicine.items.find(med => med.id === id);
}
export const { removeMedicine } = medicineSlice.actions;

export default medicineSlice.reducer;