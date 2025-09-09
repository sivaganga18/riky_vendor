import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface AppState {
  initialized: boolean;
  error?: string | null;
}

const initialState: AppState = {
  initialized: false,
  error: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setInitialized(state, action: PayloadAction<boolean>) {
      state.initialized = action.payload;
    },
    setError(state, action: PayloadAction<string | null | undefined>) {
      state.error = action.payload ?? null;
    },
    resetState: () => initialState,
  },
});

export const {setInitialized, setError, resetState} = appSlice.actions;
export default appSlice.reducer;

