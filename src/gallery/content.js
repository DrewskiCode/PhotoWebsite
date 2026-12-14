// All of the gallery's words live here: photo titles, wall text, films, awards.
// Edit freely — nothing in this file affects the building's geometry.

export const SITE = {
  name: 'Drewski Photos',
  tagline: 'Sports photography from Southern California',
  sub: 'Track, cross country and grad sessions by Drew Floyd, with a passion for creating colorful images',
  email: 'andrew.christopher.floyd@gmail.com',
  instagram: 'https://www.instagram.com/drewski.photo/',
  youtube: 'https://www.youtube.com/@drewfilm',
  formspree: 'https://formspree.io/f/xlgpovvp',
};

// Rooms in lap order. `id` matches the room ids baked into layout.json.
export const ROOMS = [
  { id: 'atrium', title: 'Entrance' },
  { id: 'track', title: 'On your marks', note: 'Track and field, from the blocks to the line' },
  { id: 'rotunda', title: 'The moment', note: 'Four frames that only happened once' },
  { id: 'north', title: 'After the line', note: 'What a race leaves behind' },
  { id: 'dark', title: 'After hours', note: 'Off the clock, after dark' },
  { id: 'grads', title: 'Class of', note: 'Grad sessions for previous clients' },
  { id: 'screening', title: 'Motion pictures', note: 'Short films and documentaries' },
  { id: 'awards', title: 'Accolades', note: 'Recognised across photography and short film' },
  { id: 'court', title: 'The infield' },
];

// Photo titles. The six that came with names keep them; the rest are working
// titles — rename them here. `alt` says what the photo shows, for people who
// cannot see it: update it when a photo changes.
export const PHOTOS = {
  'dsc00763': { title: 'On Your Marks', series: 'Track & Field',
    alt: 'A sprinter settles into the blocks in lane 4, head down, fingers on the line' },
  'dsc00858': { title: 'Set', series: 'Track & Field',
    alt: 'A sprinter in the blocks in lane 4 looks up the track, weight on both hands' },
  'dsc00847': { title: 'The Board', series: 'Track & Field',
    alt: 'A Chapman runner, hands on head, reads the 400 meter results on the stadium scoreboard' },
  'dsc04620': { title: 'Drive Phase', series: 'Track & Field',
    alt: 'A sprinter in red drives out of the starting blocks, one arm thrown high behind' },
  'dsc02454': { title: 'Before the Gun', series: 'Track & Field',
    alt: 'A Chapman runner seen from behind, hands on hips, looking down the track before a race' },
  'nocompetition': { title: 'No Competition', series: 'Track & Field',
    alt: 'A lone runner in black in full stride on a red track, nobody else in sight' },
  'dsc00968': { title: 'Clearance', series: 'Track & Field',
    alt: 'A pole vaulter drops through a deep blue sky below the bar, between the uprights' },
  'relayanchor': { title: 'Relay Anchor', series: 'Track & Field',
    alt: 'A relay runner sprints under the night lights, the crowd behind blurred into streaks' },
  'dsc01327-2': { title: 'Empty Tank', series: 'Track & Field',
    alt: 'A relay runner on hands and knees on the track after the race, the baton still in hand' },
  'dsc00626-2': { title: 'Hang Time', series: 'Track & Field',
    alt: 'A long jumper at full height, in silhouette against bright clouds over the stadium' },
  'dsc07721': { title: '197', series: 'Cross Country',
    alt: 'A cross country runner wearing bib 197, soaked, holds two empty cups after the finish' },
  'dsc06236': { title: 'Aftermath', series: 'Cross Country',
    alt: 'An exhausted runner sits on the grass with a cup of water while a teammate holds their shoulders' },
  'dsc05438': { title: 'The Gun', series: 'Cross Country',
    alt: 'A pack of Chapman cross country runners in white and red breaks from the start line' },
  'dsc07728': { title: 'Salt', series: 'Portrait',
    alt: 'Black and white close-up of a runner looking down, water running off their face' },
  'dsc01498': { title: 'Good Race', series: 'Track & Field',
    alt: 'A runner lies on the grass laughing while a teammate leans in for a fist bump' },
  'dsc02884': { title: 'Teammates', series: 'Portrait',
    alt: 'Three teammates sit on a curb, laughing together' },
  'dsc03287': { title: 'Vaulter', series: 'Track & Field',
    alt: 'Black and white silhouette of a vaulter in profile, holding a pole' },
  'goldenboy': { title: 'Golden Boy', series: 'After Hours',
    alt: 'Close-up of a tan horse in a tooled leather bridle, in warm evening light' },
  'finale': { title: 'Finale', series: 'After Hours',
    alt: 'Two fans of red, green and gold fireworks burst side by side over a dark skyline' },
  'starfield': { title: 'Starfield', series: 'After Hours',
    alt: 'Stars over a black horizon, with the last orange light of sunset below the clouds' },
  'hunt': { title: 'Hunt', series: 'After Hours',
    alt: 'A gray and white cat with yellow eyes looks out from a dark wooden ledge' },
  'bri1': { title: 'Bri, No. 1', series: 'University of San Diego',
    alt: 'Bri in a white dress, sitting on the edge of a campus fountain' },
  'bri2': { title: 'Bri, No. 2', series: 'University of San Diego',
    alt: 'Bri in a graduation gown and stole, sitting on a low wall with one arm in the air' },
  'bri3': { title: 'Bri, No. 3', series: 'University of San Diego',
    alt: 'Bri smiling and holding on a graduation cap with both hands, autumn leaves behind' },
  'bri4': { title: 'Bri, No. 4', series: 'University of San Diego',
    alt: 'Bri on a stone bench, cap in hand, with two bell towers behind' },
  'bri5': { title: 'Bri, No. 5', series: 'University of San Diego',
    alt: 'Bri dancing barefoot on the beach at sunset in an open graduation gown' },
  'jesse1': { title: 'Jesse, No. 1', series: 'Chapman University',
    alt: 'Jesse in a cap and gown, sitting on the red running track beside the grass' },
  'jesse2': { title: 'Jesse, No. 2', series: 'Chapman University',
    alt: 'Jesse from behind in a graduation cap, the red and white tassel catching the light' },
  'jesse3': { title: 'Jesse, No. 3', series: 'Chapman University',
    alt: 'Jesse in a cap, gown and Student Athlete stole on a campus walk lined with palms' },
  'jesse4': { title: 'Jesse, No. 4', series: 'Chapman University',
    alt: 'Jesse in a cap, gown and Student Athlete stole under an ivy-covered brick walkway' },
  'jesse5': { title: 'Jesse, No. 5', series: 'Chapman University',
    alt: 'Jesse in a cap, gown and sunglasses, arms crossed, under the Chapman University arch' },
  'jesse6': { title: 'Jesse, No. 6', series: 'Chapman University',
    alt: 'Jesse in a blue suit, red tie and Student Athlete stole, looking off to one side' },
  'jesse7': { title: 'Jesse, No. 7', series: 'Chapman University',
    alt: 'Jesse in a blue suit and sunglasses, sitting on wide stone steps in the sun' },
  'jesse8': { title: 'Jesse, No. 8', series: 'Chapman University',
    alt: 'Jesse on the steps in a blue suit, arms spread wide and face to the sky' },
  'start3': { title: 'Drew Floyd', series: 'The photographer',
    alt: 'Drew Floyd adjusting a camera fitted with a long lens' },
};

export const FILMS = [
  { id: 'film1', yt: 'cxO2Woo5jsY', title: 'Brenda Daza, Chasing Nationals', kind: 'Short Documentary' },
  { id: 'film2', yt: 'kj1dcf7hXOc', title: '"FI"tted', kind: 'A Comedy Short Film' },
  { id: 'film3', yt: 'OF0e2FxdvkQ', title: 'Here and Hungry', kind: 'Cross Country Short Documentary' },
  { id: 'film4', yt: 'yaRC_c88i8g', title: 'GETAWAY', kind: 'A 48 Hour Film Project 2024' },
];

export const AWARDS = [
  ['2025', 'B&H Edu Sports Photography Contest', '1st Place'],
  ['2025', 'B&H Edu Back to School Contest', '1st Place'],
  ['2025', 'ReelShort FilmFest', 'Top 10 Student Film, Top 50 Suspense Film'],
  ['2024', 'Los Angeles Student Film Awards', 'Finalist in Documentary Category for "Here and Hungry"'],
  ['2023', 'San Diego Fair', 'Best in Class News Segment, Best in Show for Short Film'],
  ['2022', 'SweetTarts FilmFest', 'Winner for Best Expression of #BeBoth'],
  ['2022', 'NCHS 48 Hour Film Festival', 'Winning Film'],
  ['2022', 'NCHS Spring Film Festival', 'Winning Film'],
  ['2022', 'San Diego (Del Mar) Fair', 'Best in Class News Segment'],
  ['2022', 'San Diego (Del Mar) Fair', 'Best in Show for Documentary'],
  ['2022–Pres.', '48 Hour Film Project', 'Multiple Awards: Best Music, Best Ensemble Cast, Rising Star Actor Awards, Best VFX'],
];

export const ABOUT = {
  name: 'Drew Floyd',
  bio: 'I specialize in sports photography and videography, with experience shooting fast-paced athletic events and structured media day content. My work emphasizes timing, composition, and motion capture, particularly in track and field environments. I use Adobe Lightroom for photo editing and Final Cut Pro for video production, managing color correction, sequencing, and final delivery. I focus on creating content that is both visually strong and story-driven.',
  quote: 'Become Undeniable',
  quoteBy: 'Adam Scott',
  capabilities: [
    'Sports Photography & Videography',
    'Chapman University Athletics Coverage',
    'Lightroom Color Grading & Visuals',
    'Final Cut Pro Video Editing & Sequencing',
  ],
};

export const CONTACT = {
  head: "Let's get to work",
  sub: "I'm a photographer and videographer with a focus on sports and storytelling. Reach out to discuss availability, rates, and your next shoot.",
};
