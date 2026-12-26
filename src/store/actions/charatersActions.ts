import { createAsyncThunk } from '@reduxjs/toolkit';
import { getRequest } from '../../service/verbs';
import { Urls } from '../../service/urls';

const getCharacters = createAsyncThunk(
  'characters/getCharacters',
  async (params: object, { rejectWithValue }) => {
    try {
      const response = await getRequest(Urls.CHARACTERS, params);
      return response.data.results;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

const getMoreCharacters = createAsyncThunk(
  'characters/getMoreCharacters',
  async (params: object, { rejectWithValue }) => {
    try {
      const response = await getRequest(Urls.CHARACTERS, params);
      return response.data.results;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

const getCharacterById = createAsyncThunk(
  'characters/getCharacterById',
  async (params: { id: number }, { rejectWithValue }) => {
    try {
      const response = await getRequest(`${Urls.CHARACTERS}/${params.id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export { getCharacters, getCharacterById, getMoreCharacters };
