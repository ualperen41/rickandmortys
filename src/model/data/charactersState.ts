interface Location {
  name: string;
  url: string;
}
interface Origin {
  name: string;
  url: string;
}
interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
  type: string;
  location: Location;
  episode: string[];
  url: string;
  created: string;
  origin: Origin;
}
interface Params {
  page: number;
  name: string | null;
  status: 'alive' | 'dead' | 'unknown' | null;
  species: string | null;
  type: string | null;
  gender: 'female' | 'male' | 'genderless' | 'unknown' | null;
}
interface Status {
  id: number;
  value: string;
  text: string;
}
interface Gender {
  id: number;
  value: string;
  text: string;
}
interface CharactersState {
  characters: Character[];
  pending: boolean;
  character: Character | null;
  pendingCharacter: boolean;
  params: Params;
  status: Status[];
  genders: Gender[];
  pendingMoreData: boolean;
}

export type { Character, CharactersState, Location, Params };
