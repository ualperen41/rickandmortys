import { createAsyncThunk } from '@reduxjs/toolkit';
import { getRequest } from '../../service/verbs';
import { Urls } from '../../service/urls';
import { AxiosError, AxiosResponse } from 'axios';
import { LocationParams } from '../../model/data/locationState';

const getLocations = createAsyncThunk(
  'locations/getLocations',
  async (params: LocationParams, { rejectWithValue }) => {
    try {
      const response: AxiosResponse = await getRequest(Urls.LOCATIONS, params);
      return response.data.results;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ error?: string }>;
      return rejectWithValue(
        axiosError.response?.data?.error ?? axiosError.message,
      );
    }
  },
);

const getLocationById = createAsyncThunk(
  'locations/getLocationById',
  async (params: { id: number }, { rejectWithValue }) => {
    const url = `${Urls.LOCATIONS}/${params.id}`;
    try {
      const response: AxiosResponse = await getRequest(url, {});
      return response.data;
    } catch (error: unknown) {
      const axiosError = error as AxiosError<{ error?: string }>;
      return rejectWithValue(
        axiosError.response?.data?.error ?? axiosError.message,
      );
    }
  },
);

export { getLocations, getLocationById };
