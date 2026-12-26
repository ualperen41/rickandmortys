interface Episode {
  air_date: string;
  characters: string[];
  created: string;
  episode: string;
  id: number;
  name: string;
  url: string;
}
interface Params {
  page: number;
  name?: string | null;
  episode?: string | null;
}

interface Season {
  id: number;
  value: string;
  text: string;
}

interface EpisodesState {
  episidos: Episode[];
  error: string;
  pending: boolean;
  params: Params;
  seasons: Season[];
  episode: Episode | null;
  pendingEpisode: boolean;
}

export type { Episode, Params, Season, EpisodesState };
