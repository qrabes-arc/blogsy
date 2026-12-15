const paths = {
  home: "M3 11l9-8 9 8v10a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1z",
  compass: "M12 2a10 10 0 100 20 10 10 0 000-20zm4 6l-2 6-6 2 2-6z",
  mail: "M3 5h18v14H3zM3 5l9 7 9-7",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zm-8 9a8 8 0 0116 0",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zm5 12l5 5",
  heart: "M12 21s-8-5.5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.5-8 11-8 11z",
  reblog: "M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3",
  comment: "M21 12a8 8 0 01-11.5 7.2L3 21l1.8-6.5A8 8 0 1121 12z",
  share: "M4 12v8h16v-8M12 3v13M7 8l5-5 5 5",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14",
  text: "M5 5h14M12 5v14M9 19h6",
  photo: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M9 9.5a1 1 0 100-.01",
  quote: "M5 17c0-4 1-7 4-9M14 17c0-4 1-7 4-9M5 17h4v-4H5zM14 17h4v-4h-4z",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1",
};

export default function Icon({ name, size = 20, fill = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"}
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
