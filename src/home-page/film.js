// The files live in ContentPad's media storage. Deleting them from the Vault breaks the homepage player.
const MEDIA = "https://media.cpdblackbook.com/a2a988e8-fbbd-4510-8238-b1c311f61608";

export const FILM = {
  title: "How PBS works: Ray's Three Buildings",
  full: `${MEDIA}/800c87bf-18c2-49a9-a0fe-b86c8c8ce3d3.mp4`,
  // Phone-safe copy (H.264 Main, no B-frames, a keyframe every 2 s), served from this site.
  small: "/videos/pbs-rays-three-buildings-720p.mp4",
  poster: "/videos/pbs-rays-three-buildings.avif",
  thumbnail: "/videos/pbs-rays-three-buildings.jpg",
  captions: "/videos/pbs-rays-three-buildings.en.vtt",
};
