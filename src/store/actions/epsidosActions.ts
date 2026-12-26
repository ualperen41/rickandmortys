import { createAsyncThunk } from '@reduxjs/toolkit';
import { getRequest } from '../../service/verbs';
import { Urls } from '../../service/urls';
import { AxiosError, AxiosResponse } from 'axios';
import { Params } from '../../model/data/episodesState';

const getEpisidos = createAsyncThunk(
  'epsidoes/getEpsidos',
  async (params: Params, { rejectWithValue }) => {
    try {
      const response: AxiosResponse = await getRequest(Urls.EPISODES, params);
      return response.data.results;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ error?: string }>;
      return rejectWithValue(
        axiosError.response?.data?.error ?? axiosError.message,
      );
    }
  },
);

const getEpisidoById = createAsyncThunk(
  'epsidoes/getEpisidoById',
  async (episodeId: number, { rejectWithValue }) => {
    const url = `${Urls.EPISODES}/${episodeId}`;
    try {
      const response: AxiosResponse = await getRequest(url);
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ error?: string }>;
      return rejectWithValue(
        axiosError.response?.data?.error ?? axiosError.message,
      );
    }
  },
);

export { getEpisidos, getEpisidoById };
