interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
  url: string;
  created: string;
  residents: string[];
}

interface LocationParams {
  page: number;
  name?: string | null;
  type?: string | null;
  dimension?: string | null;
}

interface LocationFilterOption {
  id: number;
  value: string;
  text: string;
}

interface LocationState {
  locations: Location[];
  pendingLocation: boolean;
  location: Location | null;
  pending: boolean;
  error: string | null;
  params: LocationParams;
  types: LocationFilterOption[];
  dimensions: LocationFilterOption[];
}

export type {
  Location,
  LocationFilterOption,
  LocationParams,
  LocationState,
};
