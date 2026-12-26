import { createSlice } from '@reduxjs/toolkit';
import { getEpisidoById, getEpisidos } from '../actions/epsidosActions';
import { EpisodesState } from '../../model/data/episodesState';

const initialState: EpisodesState = {
  episidos: [],
  episode: null,
  pendingEpisode: false,
  pending: false,
  params: {
    page: 1,
    name: null,
    episode: null,
  },
  seasons: [
    { id: 1, text: 'Season 1', value: 'S01' },
    { id: 2, text: 'Season 2', value: 'S02' },
    { id: 3, text: 'Season 3', value: 'S03' },
    { id: 4, text: 'Season 4', value: 'S04' },
    { id: 5, text: 'Season 5', value: 'S05' },
  ],
  error: '',
};
const epsidosSlice = createSlice({
  name: 'epsidoes',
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
      .addCase(getEpisidos.pending, state => {
        state.pending = true;
        state.error = '';
      })
      .addCase(getEpisidos.fulfilled, (state, action) => {
        state.pending = false;
        state.episidos = action.payload;
        state.error = '';
      })
      .addCase(getEpisidos.rejected, (state, action) => {
        state.pending = false;
        state.episidos = [];
        state.error =
          (action.payload as string) ?? 'Beklenmedik bir hata oluştu.';
      })
      .addCase(getEpisidoById.pending, state => {
        state.pendingEpisode = true;
      })
      .addCase(getEpisidoById.fulfilled, (state, action) => {
        state.pendingEpisode = false;
        state.episode = action.payload;
      })
      .addCase(getEpisidoById.rejected, (state, action) => {
        state.pendingEpisode = false;
        state.error =
          (action.payload as string) ?? 'Beklenmedik bir hata oluştu.';
      });
  },
});

export const { setFilters, resetFilter, setPage } = epsidosSlice.actions;
export default epsidosSlice.reducer;
