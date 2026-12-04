// The 2027 track calendar: one photo per month, in order (January first).
// `file` is the original in 2027_Track_Calendar/. After changing a file or the
// order, run `node tools/build_assets.mjs calendar` to rebuild the web images.
// `title` is optional: leave it empty for no caption under the photo.
export const YEAR = 2027;

export const MONTHS = [
  { file: 'DSC04790.jpg', title: '' },
  { file: '641F6235-7907-444F-97EB-D8727F38A522.JPG', title: '' },
  { file: 'DSC00355.JPG', title: '' },
  { file: 'DSC01501.jpg', title: '' },
  { file: '13FA96F6-1F57-4B99-9F52-0193F1C80A50.JPG', title: '' },
  { file: '3AA42F60-F6B1-48FF-8A2A-F1CC7002CB94.JPG', title: '' },
  { file: 'DSC01460.jpg', title: '' },
  { file: '4CF6F29A-0D4E-428C-AC3F-939D4734CD25.JPG', title: '' },
  { file: '488DDB21-7C79-4E7C-9D2A-78709A74FECD.JPG', title: '' },
  { file: 'C7D7C240-9E82-421A-835B-DFA367FDFAB5.JPG', title: '' },
  { file: 'november-team-huddle.jpg', title: '' },
  { file: '0C6FABE6-C222-4F25-9AB5-63776FD7EBAC.JPG', title: '' },
];

// Your own dates (birthdays, meets, ...), drawn like holidays.
// 'MM-DD': 'Name'  or  'MM-DD': { name: 'Long name', short: 'Short' }
export const EXTRA = {
};
