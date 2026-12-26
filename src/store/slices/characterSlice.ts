import { createSlice } from '@reduxjs/toolkit';
import { getCharacters, getMoreCharacters } from '../actions/charatersActions';
import { CharactersState } from '../../model/data/charactersState';
import { getCharacterById } from '../actions/charatersActions';
const initialState: CharactersState = {
  characters: [],
  pending: false,
  character: null,
  pendingMoreData: false,
  pendingCharacter: false,
  params: {
    page: 1,
    name: null,
    status: null,
    species: null,
    type: null,
    gender: null,
  },
  status: [
    { id: 1, text: 'Alive', value: 'alive' },
    { id: 2, text: 'Dead', value: 'dead' },
    { id: 3, text: 'Unknown', value: 'unknown' },
  ],
  genders: [
    { id: 1, text: 'Male', value: 'male' },
    { id: 2, text: 'Female', value: 'female' },
    { id: 3, text: 'Genderless', value: 'genderless' },
    { id: 4, text: 'Unknown', value: 'unknown' },
  ],
};
const characterSlice = createSlice({
  name: 'charecters',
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
      .addCase(getCharacters.fulfilled, (state, action) => {
        state.characters = action.payload;
        state.pending = false;
      })
      .addCase(getCharacters.rejected, (state, action) => {
        state.pending = false;
      })
      .addCase(getCharacters.pending, (state, action) => {
        state.pending = true;
      })
      .addCase(getMoreCharacters.fulfilled, (state, action) => {
        state.characters = [...state.characters, ...action.payload];
        state.pendingMoreData = false;
      })
      .addCase(getMoreCharacters.rejected, (state, action) => {
        state.pendingMoreData = false;
      })
      .addCase(getMoreCharacters.pending, (state, action) => {
        state.pendingMoreData = true;
      })
      .addCase(getCharacterById.fulfilled, (state, action) => {
        state.character = action.payload;
        state.pendingCharacter = false;
      })
      .addCase(getCharacterById.rejected, (state, action) => {
        state.pendingCharacter = false;
      })
      .addCase(getCharacterById.pending, (state, action) => {
        state.pendingCharacter = true;
      });
  },
});
export const { setFilters, resetFilter, setPage } = characterSlice.actions;
export default characterSlice.reducer;
