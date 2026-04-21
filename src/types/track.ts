export interface Track {
  uri: string;
  name: string;
  title?: string;
  artist?: string;
  album?: string;
  duration: number;
  size: number;
  artworkUri?: string;
  hasMetadata: boolean;
}
