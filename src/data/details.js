export const details = {
  "the-odyssey": {
    cast: ["Matt Damon", "Tom Holland", "Anne Hathaway", "Zendaya", "Robert Pattinson", "Charlize Theron", "Lupita Nyong'o"],
    runtime: "2h 53m",
  },
  "spider-man-brand-new-day": {
    cast: ["Tom Holland", "Zendaya", "Jon Bernthal", "Sadie Sink", "Mark Ruffalo"],
    runtime: "2h 25m",
  },
  "resident-evil": {
    cast: ["Austin Abrams", "Zach Cherry", "Paul Walter Hauser", "Kali Reis"],
    runtime: "1h 35m",
  },
  backrooms: {
    cast: ["Chiwetel Ejiofor", "Renate Reinsve", "Finn Bennett"],
    runtime: "1h 51m",
  },
  "mortal-kombat-2": {
    cast: ["Karl Urban", "Adeline Rudolph", "Lewis Tan", "Jessica McNamee", "Josh Lawson", "Hiroyuki Sanada", "Tadanobu Asano"],
    runtime: "1h 56m",
  },
  obsession: {
    cast: ["Michael Johnston", "Inde Navarrette", "Cooper Tomlinson"],
    runtime: "1h 49m",
  },
  "project-hail-mary": {
    cast: ["Ryan Gosling", "Sandra Hüller", "Lionel Boyce", "Ken Leung", "Milana Vayntrub"],
    runtime: "2h 36m",
  },
  "avengers-doomsday": {
    cast: ["Robert Downey Jr.", "Chris Hemsworth", "Anthony Mackie", "Sebastian Stan", "Florence Pugh", "Letitia Wright"],
    runtime: "2h 30m",
  },
  "dune-part-three": {
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Javier Bardem", "Anya Taylor-Joy", "Robert Pattinson"],
    runtime: "2h 30m",
  },
  "super-mario-galaxy": {
    cast: ["Chris Pratt", "Anya Taylor-Joy", "Charlie Day", "Jack Black", "Keegan-Michael Key", "Brie Larson"],
    runtime: "1h 38m",
  },
  colony: {
    cast: ["Jun Ji-hyun", "Koo Kyo-hwan", "Ji Chang-wook"],
    runtime: "2h 3m",
  },
  "the-hunger-games": {
    cast: ["Joseph Zada", "Mckenna Grace", "Ralph Fiennes", "Jesse Plemons", "Elle Fanning"],
    runtime: "2h 38m",
  },
  "toy-story": {
    cast: ["Tom Hanks", "Tim Allen", "Joan Cusack", "Annie Potts", "Tony Hale", "Greta Lee"],
    runtime: "1h 42m",
  },
  clayface: {
    cast: ["Tom Rhys Harries", "Naomi Ackie", "Eddie Marsan", "Max Minghella"],
    runtime: "1h 48m",
  },
  hope: {
    cast: ["Hwang Jung-min", "Zo In-sung", "Hoyeon", "Michael Fassbender", "Alicia Vikander"],
    runtime: "2h 36m",
  },
  "scream-7": {
    cast: ["Neve Campbell", "Courteney Cox", "Isabel May", "Matthew Lillard"],
    runtime: "1h 54m",
  },
  "28-years-later-the-bone-temple": {
    cast: ["Ralph Fiennes", "Alfie Williams", "Jack O'Connell", "Erin Kellyman"],
    runtime: "1h 49m",
  },
  supergirl: {
    cast: ["Milly Alcock", "Jason Momoa", "David Corenswet", "Matthias Schoenaerts"],
    runtime: "1h 48m",
  },
  "the-mandalorian-and-grogu": {
    cast: ["Pedro Pascal", "Sigourney Weaver", "Jeremy Allen White"],
    runtime: "2h 12m",
  },
  "terrifier-4": {
    cast: ["David Howard Thornton", "Lauren LaVera"],
    runtime: "h m",
  },
  "disclosure-day": {
    cast: ["Emily Blunt", "Josh O'Connor", "Colin Firth", "Colman Domingo", "Eve Hewson"],
    runtime: "2h 25m",
  },
  "scary-movie-6": {
    cast: ["Anna Faris", "Regina Hall", "Marlon Wayans", "Shawn Wayans"],
    runtime: "1h 36m",
  },
  werewulf: {
    cast: ["Aaron Taylor-Johnson", "Lily-Rose Depp", "Willem Dafoe", "Ralph Ineson"],
    runtime: "2h 0m",
  },
  "masters-of-the-universe": {
    cast: ["Nicholas Galitzine", "Camila Mendes", "Jared Leto", "Idris Elba", "Alison Brie"],
    runtime: "2h 20m",
  },

  "stranger-things": {
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder", "David Harbour", "Noah Schnapp", "Gaten Matarazzo", "Sadie Sink", "Caleb McLaughlin"],
    runtime: "8 episodes",
  },
  "the-boys": {
    cast: ["Karl Urban", "Jack Quaid", "Antony Starr", "Erin Moriarty", "Jessie T. Usher", "Laz Alonso"],
    runtime: "8 episodes",
  },
  "house-of-the-dragon": {
    cast: ["Emma D'Arcy", "Olivia Cooke", "Matt Smith", "Rhys Ifans", "Fabien Frankel", "Ewan Mitchell"],
    runtime: "8 episodes",
  },
  fallout: {
    cast: ["Ella Purnell", "Aaron Moten", "Walton Goggins", "Kyle MacLachlan", "Moisés Arias"],
    runtime: "8 episodes",
  },
  "one-piece": {
    cast: ["Iñaki Godoy", "Emily Rudd", "Mackenyu", "Jacob Romero Gibson", "Taz Skylar"],
    runtime: "8 episodes",
  },
  "daredevil-born-again": {
    cast: ["Charlie Cox", "Vincent D'Onofrio", "Deborah Ann Woll", "Jon Bernthal", "Wilson Bethel"],
  },
  bridgerton: {
    cast: ["Luke Thompson", "Yerin Ha", "Nicola Coughlan", "Julie Andrews"],
    runtime: "8 episodes",
  },
  "knight-of-the-seven-kingdoms": {
    cast: ["Peter Claffey", "Dexter Sol Ansell", "Finn Bennett", "Bertie Carvel", "Daniel Ings"],
    runtime: "6 episodes",
  },
};

export const getDetails = (id) => ({ cast: [], runtime: "", ...(details[id] || {}) });