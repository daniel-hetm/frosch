export type Frog = {
  /** Unique, so it also identifies the frog. */
  name: string;
  species: string;
  size: number;
  img: string;
  special: boolean;
  /** Only use photos whose license allows it, and say where they come from. */
  photo: { author: string; license: string; page: string };
};
