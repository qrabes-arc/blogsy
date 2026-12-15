export const ME = { name: "you", avatar: "https://i.pravatar.cc/80?img=12" };

export const SUGGESTED = [
  { name: "neon-diary", avatar: "https://i.pravatar.cc/80?img=32", bio: "late night thoughts" },
  { name: "paperplanes", avatar: "https://i.pravatar.cc/80?img=47", bio: "photos & poems" },
  { name: "retro-frames", avatar: "https://i.pravatar.cc/80?img=5", bio: "old film, new love" },
  { name: "sketchbook-s", avatar: "https://i.pravatar.cc/80?img=25", bio: "daily doodles" },
];

export const TRENDING = ["aesthetic", "photography", "poetry", "art", "music", "travel", "quotes"];

export const SEED_POSTS = [
  {
    id: 1, user: "neon-diary", avatar: "https://i.pravatar.cc/80?img=32",
    type: "text", text: "Some days you just need rain, chai and a playlist that understands you.",
    tags: ["mood", "rain", "chai"], likes: 214, reblogs: 58, liked: false, following: true,
  },
  {
    id: 2, user: "paperplanes", avatar: "https://i.pravatar.cc/80?img=47",
    type: "photo", image: "https://picsum.photos/seed/blogsy1/540/420", text: "Golden hour never misses.",
    tags: ["photography", "sunset"], likes: 1032, reblogs: 340, liked: false, following: true,
  },
  {
    id: 3, user: "retro-frames", avatar: "https://i.pravatar.cc/80?img=5",
    type: "quote", text: "We are all just walking each other home.", source: "Ram Dass",
    tags: ["quotes", "life"], likes: 876, reblogs: 410, liked: false, following: false,
  },
  {
    id: 4, user: "sketchbook-s", avatar: "https://i.pravatar.cc/80?img=25",
    type: "photo", image: "https://picsum.photos/seed/blogsy2/540/360", text: "Weekend sketch dump.",
    tags: ["art", "sketch"], likes: 455, reblogs: 97, liked: false, following: false,
  },
];
