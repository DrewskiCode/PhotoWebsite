// The 2027 track calendar: one photo per month, in order (January first).
// `file` is the original in 2027_Track_Calendar/. After changing a file or the
// order, run `node tools/build_assets.mjs calendar` to rebuild the web images.
// `title` is optional: leave it empty for no caption under the photo.
// `alt` says what the photo shows, for people who cannot see it: change it with the photo.
export const YEAR = 2027;

export const MONTHS = [
  { file: 'DSC04790.jpg', title: '',
    alt: 'Three teammates crouch on the turf, grinning and pointing at a fourth lying face down on the grass' },
  { file: '641F6235-7907-444F-97EB-D8727F38A522.JPG', title: '',
    alt: 'A runner sits on the track hugging one knee, eyes closed, face to the sun' },
  { file: 'DSC00355.JPG', title: '',
    alt: 'A runner leans over a trash can after a race while seven teammates behind laugh and point' },
  { file: 'DSC01501.jpg', title: '',
    alt: 'A runner in red shorts lies flat on the grass, arms out, as teammates stand over them' },
  { file: '13FA96F6-1F57-4B99-9F52-0193F1C80A50.JPG', title: '',
    alt: 'A runner lies on one side on the grass at sunset, spikes toward the camera' },
  { file: '3AA42F60-F6B1-48FF-8A2A-F1CC7002CB94.JPG', title: '',
    alt: 'From above: a runner in sunglasses flat on the turf, arms spread wide, shoes and water bottle alongside' },
  { file: 'DSC01460.jpg', title: '',
    alt: 'A relay runner lies on the track with eyes closed, the red baton still in hand' },
  { file: '4CF6F29A-0D4E-428C-AC3F-939D4734CD25.JPG', title: '',
    alt: 'A runner on the grass, hands raised, looking worn out' },
  { file: '488DDB21-7C79-4E7C-9D2A-78709A74FECD.JPG', title: '',
    alt: 'A team selfie: four teammates grin and point at a fifth lying on the ground' },
  { file: 'C7D7C240-9E82-421A-835B-DFA367FDFAB5.JPG', title: '',
    alt: 'A runner on hands and knees on the grass beside the track, head hanging' },
  { file: 'november-team-huddle.jpg', title: '',
    alt: 'The team stands in a half circle, laughing, around a teammate curled up on the turf' },
  { file: '0C6FABE6-C222-4F25-9AB5-63776FD7EBAC.JPG', title: '',
    alt: 'A runner lies flat on a wet blue track in the rain, jersey thrown off to one side' },
];

// Your own dates (birthdays, meets, ...), drawn like holidays.
// 'MM-DD': 'Name'  or  'MM-DD': { name: 'Long name', short: 'Short' }
export const EXTRA = {
};
