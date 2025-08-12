import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  previousRoute: null,
};

export const sliceKey = 'backNavigation';

export const backNavigationSlice = createSlice({
  name: sliceKey,
  initialState,
  reducers: {
    setBackNavigation: (state, action) => {
      state.previousRoute = action.payload;
    },
  },
});

export const { setBackNavigation } = backNavigationSlice.actions;

export default backNavigationSlice.reducer;
