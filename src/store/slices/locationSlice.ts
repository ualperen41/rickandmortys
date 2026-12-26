import { createSlice } from '@reduxjs/toolkit';
import { getLocationById, getLocations } from '../actions/locationActions';
import { LocationState } from '../../model/data/locationState';

const initialState: LocationState = {
  locations: [],
  location: null,
  pendingLocation: false,
  pending: false,
  error: null,
  params: {
    page: 1,
    name: null,
    type: null,
    dimension: null,
  },
  types: [
    { id: 1, text: 'Planet', value: 'Planet' },
    { id: 2, text: 'Space station', value: 'Space station' },
    { id: 3, text: 'Microverse', value: 'Microverse' },
    { id: 4, text: 'Cluster', value: 'Cluster' },
    { id: 5, text: 'Resort', value: 'Resort' },
    { id: 6, text: 'Fantasy town', value: 'Fantasy town' },
    { id: 7, text: 'Dream', value: 'Dream' },
    { id: 8, text: 'TV', value: 'TV' },
    { id: 9, text: 'Dimension', value: 'Dimension' },
  ],
  dimensions: [
    { id: 1, text: 'Dimension C-137', value: 'Dimension C-137' },
    { id: 2, text: 'Replacement Dimension', value: 'Replacement Dimension' },
    { id: 3, text: 'Cronenberg Dimension', value: 'Cronenberg Dimension' },
    { id: 4, text: 'Fantasy Dimension', value: 'Fantasy Dimension' },
    {
      id: 5,
      text: 'Post-Apocalyptic Dimension',
      value: 'Post-Apocalyptic Dimension',
    },
    { id: 6, text: 'Unknown', value: 'unknown' },
  ],
};
const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.params = { ...state.params, ...action.payload, page: 1 };
    },
    resetFilter: (state, action) => {
      state.params = { ...state.params, ...action.payload, page: 1 };
    },
    setPage: (state, action) => {
      state.params = { ...state.params, ...action.payload };
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getLocations.fulfilled, (state, action) => {
        state.locations = action.payload;
        state.pending = false;
        state.error = null;
      })
      .addCase(getLocations.rejected, (state, action) => {
        state.pending = false;
        state.locations = [];
        state.error =
          (action.payload as string | null) ?? 'Beklenmedik bir hata oluştu.';
      })
      .addCase(getLocations.pending, state => {
        state.pending = true;
        state.error = null;
      })
      .addCase(getLocationById.fulfilled, (state, action) => {
        state.location = action.payload;
        state.pendingLocation = false;
      })
      .addCase(getLocationById.rejected, (state, action) => {
        state.error =
          (action.payload as string | null) ?? 'Beklenmedik bir hata oluştu.';
        state.pendingLocation = false;
      })
      .addCase(getLocationById.pending, state => {
        state.pendingLocation = true;
      });
  },
});

export const { setFilters, resetFilter, setPage } = locationSlice.actions;
export default locationSlice.reducer;
