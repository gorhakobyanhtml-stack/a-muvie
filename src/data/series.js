export const series = [
  {
    id: "stranger-things",
    kind: "series",
    title: "Stranger Things",
    date: "2025",
    director: "The Duffer Brothers",
    genres: ["Sci-Fi", "Horror"],
    description:
      "The final season of Hawkins' story: a group of friends faces the Upside Down one last time.",
    colors: ["#5a0f1e", "#102a4d"],
    video: "https://www.youtube.com/watch?v=mnd7sFt5c3A&pp=ygUgc3RyYW5nZXIgdGhpbmdzIHNlYXNvbiAxIHRyYWlsZXI%3D",
  },
  {
    id: "the-boys",
    kind: "series",
    title: "The Boys",
    date: "2026",
    director: "Eric Kripke",
    genres: ["Action", "Superhero"],
    description:
      "The bloodiest satire of the superhero world reaches its finale: Butcher's team fights its final battle against Vought.",
    colors: ["#8a1220", "#1b2a49"],
    video: "https://www.youtube.com/watch?v=M1bhOaLV4FU&pp=ygUZdGhlIGJveXMgc2Vhc29uIDEgdHJhaWxlcg%3D%3D",
  },
  {
    id: "house-of-the-dragon",
    kind: "series",
    title: "House of the Dragon",
    date: "2026",
    director: "Ryan Condal",
    genres: ["Fantasy", "Drama"],
    description:
      "The Targaryen civil war—the Dance of the Dragons—continues as the struggle for power grows even more brutal.",
    colors: ["#4a0d0d", "#c46a1a"],
    video: "https://www.youtube.com/watch?v=DotnJ7tTA34&pp=ygUkaG91c2Ugb2YgdGhlIGRyYWdvbiBzZWFzb24gMSB0cmFpbGVy",
  },
  {
    id: "fallout",
    kind: "series",
    title: "Fallout",
    date: "2025",
    director: "Jonathan Nolan and Lisa Joy",
    genres: ["Sci-Fi", "Adventure"],
    description:
      "In the ruins after a nuclear catastrophe, a vault dweller sets out onto the dangerous surface. The new season takes them to new places.",
    colors: ["#14513f", "#d6b02c"],
    video: "https://www.youtube.com/watch?v=7h8zJHywjAw&pp=ygUPZmFsbG91dCB0cmFpbGVy",
  },
  {
    id: "one-piece",
    kind: "series",
    title: "One Piece",
    date: "2026",
    director: "Matt Owens and Josh Friedman",
    genres: ["Adventure", "Fantasy"],
    description:
      "Straw Hat Luffy's crew enters the Grand Line amid new adventures and dangers.",
    colors: ["#0b4d7a", "#e0a12a"],
    video: "https://www.youtube.com/watch?v=Ades3pQbeh8&pp=ygUJT25lIFBpZWNl",
  },
  {
    id: "daredevil-born-again",
    kind: "series",
    title: "Daredevil: Born Again",
    date: "2026",
    director: "Dario Scardapane",
    genres: ["Action", "Drama"],
    description:
      "A blind lawyer and night vigilante in New York fights against the city's most dangerous enemy.",
    colors: ["#7a0f12", "#0d0d12"],
    video: "https://www.youtube.com/watch?v=7xALolZzhSM&pp=ygUVRGFyZWRldmlsOiBCb3JuIEFnYWlu",
  },
  {
    id: "bridgerton",
    kind: "series",
    title: "Bridgerton",
    date: "2026",
    director: "Shonda Rhimes",
    genres: ["Drama", "Romance"],
    description:
      "The romantic intrigues, secrets, and gossip of London's high society return in a new season.",
    colors: ["#2f4d8a", "#d9a441"],
    video: "https://www.youtube.com/watch?v=sIsKen3y-mU&pp=ygUbYnJpZGdlcnRvbiAxIHNlYXNvbiB0cmFpbGVy",
  },
  {
    id: "knight-of-the-seven-kingdoms",
    kind: "series",
    title: "A Knight of the Seven Kingdoms",
    date: "2026",
    director: "In the world of George R. R. Martin",
    genres: ["Fantasy", "Adventure"],
    description:
      "In a peaceful era of Westeros, young knight Dunk and his squire Egg travel across the realm.",
    colors: ["#3d4a2a", "#b98a3c"],
    video: "https://www.youtube.com/watch?v=sItUCKJQLTU&pp=ygUeQSBLbmlnaHQgb2YgdGhlIFNldmVuIEtpbmdkb21z",
  },
];

export const allSeriesGenres = [...new Set(series.flatMap((s) => s.genres))];