export interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
}

export const tracks: Track[] = [
  {
    id: 1,
    title: "Cyberpunk Pulse",
    artist: "AI Composer Alpha",
    url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/no_curator/Tours/Enthusiast/Tours_-_01_-_Enthusiast.mp3", 
    cover: "https://picsum.photos/seed/cyberpunk1/200/200",
  },
  {
    id: 2,
    title: "Neon Drift",
    artist: "SynthWave Bot",
    url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/Chad_Crouch/Arps/Chad_Crouch_-_Elipsis.mp3",
    cover: "https://picsum.photos/seed/neon2/200/200",
  },
  {
    id: 3,
    title: "Digital Rain",
    artist: "Neural Net Noise",
    url: "https://files.freemusicarchive.org/storage-freemusicarchive-org/music/ccCommunity/KieLoKaz/Free_Ganymed/KieLoKaz_-_01_-_Reunion_of_the_Spirits.mp3",
    cover: "https://picsum.photos/seed/digital3/200/200",
  },
];
