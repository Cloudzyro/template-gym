// Everything on the site comes from this file: the gym's details, the class
// timetable, memberships, trainers and facilities. Edit it and rebuild.

export const site = {
  name: "Wharfside Strength",
  shortName: "Wharfside",
  tagline: "Strength and conditioning gym in Bristol",
  description:
    "Wharfside Strength is a strength and conditioning gym by the Feeder Canal in Bristol, with coached classes every day, open gym from 5am and memberships with no contract.",
  // The time zone of your timetable, so "today" is right for every visitor.
  timeZone: "Europe/London",
  // Where members book classes (Mindbody, Glofox, PushPress, Wodify...). Leave as is to hide the links.
  bookingUrl: "https://example.com/book",
  // Where people join online. The membership buttons go here.
  joinUrl: "https://example.com/join",
  phone: "0117 496 0909",
  email: "hello@wharfsidestrength.example",
  address: { street: "Unit 9, Feeder Road", city: "Bristol", postal: "BS2 0SB" },
  mapsUrl: "https://www.openstreetmap.org/search?query=Feeder%20Road%20Bristol%20BS2%200SB",
  hours: [
    { days: "Monday to Friday", time: "5am to 10pm" },
    { days: "Saturday", time: "7am to 6pm" },
    { days: "Sunday", time: "8am to 4pm" },
  ],
  social: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "YouTube", url: "https://youtube.com/" },
  ],
};

export const home = {
  title: "Lift heavier, move better, show up more often",
  text: "Coached strength and conditioning classes every day, an open gym from 5am and coaches who know your name and your numbers. Your first week is free.",
  stats: [
    { value: "52", label: "coached classes a week" },
    { value: "12", label: "people at most per class" },
    { value: "5am", label: "doors open on weekdays" },
  ],
};

// Class types. Intensity is 1 to 3 and shows as short bars on the timetable.
export const classTypes = [
  { id: "strength", name: "Strength", intensity: 2, text: "Barbell lifts with a written programme that runs in six-week blocks. Squat, press, deadlift and their friends." },
  { id: "conditioning", name: "Conditioning", intensity: 3, text: "Intervals on rowers, bikes, sleds and kettlebells. Short, hard and scaled to you." },
  { id: "hybrid", name: "Wharfside Hour", intensity: 3, text: "Our signature class: thirty minutes of strength, then a twenty-minute conditioning piece." },
  { id: "mobility", name: "Mobility", intensity: 1, text: "Slow, guided work on hips, shoulders and spine. Good on rest days and after a heavy week." },
  { id: "foundations", name: "Foundations", intensity: 1, text: "For new members: how to squat, hinge, press and pull safely, in small groups." },
] as const;

export type ClassTypeId = (typeof classTypes)[number]["id"];

export type Session = { time: string; length: number; type: ClassTypeId; coach: string; room: string };

// 0 = Sunday ... 6 = Saturday. Times are 24-hour "HH:MM".
export const timetable: { day: number; name: string; sessions: Session[] }[] = [
  {
    day: 1,
    name: "Monday",
    sessions: [
      { time: "05:30", length: 50, type: "hybrid", coach: "Dez Ogunleye", room: "Main floor" },
      { time: "06:30", length: 50, type: "strength", coach: "Dez Ogunleye", room: "Platforms" },
      { time: "09:00", length: 45, type: "mobility", coach: "Priya Natarajan", room: "Studio" },
      { time: "12:00", length: 45, type: "conditioning", coach: "Cal Brennan", room: "Main floor" },
      { time: "17:30", length: 50, type: "hybrid", coach: "Ana Kowalczyk", room: "Main floor" },
      { time: "18:30", length: 60, type: "strength", coach: "Ana Kowalczyk", room: "Platforms" },
      { time: "19:30", length: 45, type: "foundations", coach: "Cal Brennan", room: "Studio" },
    ],
  },
  {
    day: 2,
    name: "Tuesday",
    sessions: [
      { time: "05:30", length: 45, type: "conditioning", coach: "Cal Brennan", room: "Main floor" },
      { time: "06:30", length: 50, type: "hybrid", coach: "Dez Ogunleye", room: "Main floor" },
      { time: "12:00", length: 50, type: "strength", coach: "Ana Kowalczyk", room: "Platforms" },
      { time: "17:30", length: 45, type: "conditioning", coach: "Cal Brennan", room: "Main floor" },
      { time: "18:30", length: 50, type: "hybrid", coach: "Priya Natarajan", room: "Main floor" },
      { time: "19:30", length: 45, type: "mobility", coach: "Priya Natarajan", room: "Studio" },
    ],
  },
  {
    day: 3,
    name: "Wednesday",
    sessions: [
      { time: "05:30", length: 50, type: "hybrid", coach: "Dez Ogunleye", room: "Main floor" },
      { time: "06:30", length: 50, type: "strength", coach: "Dez Ogunleye", room: "Platforms" },
      { time: "09:00", length: 45, type: "foundations", coach: "Cal Brennan", room: "Studio" },
      { time: "12:00", length: 45, type: "conditioning", coach: "Cal Brennan", room: "Main floor" },
      { time: "17:30", length: 50, type: "hybrid", coach: "Ana Kowalczyk", room: "Main floor" },
      { time: "18:30", length: 60, type: "strength", coach: "Ana Kowalczyk", room: "Platforms" },
      { time: "19:30", length: 45, type: "mobility", coach: "Priya Natarajan", room: "Studio" },
    ],
  },
  {
    day: 4,
    name: "Thursday",
    sessions: [
      { time: "05:30", length: 45, type: "conditioning", coach: "Cal Brennan", room: "Main floor" },
      { time: "06:30", length: 50, type: "hybrid", coach: "Dez Ogunleye", room: "Main floor" },
      { time: "12:00", length: 50, type: "strength", coach: "Ana Kowalczyk", room: "Platforms" },
      { time: "17:30", length: 50, type: "hybrid", coach: "Priya Natarajan", room: "Main floor" },
      { time: "18:30", length: 45, type: "conditioning", coach: "Cal Brennan", room: "Main floor" },
      { time: "19:30", length: 45, type: "foundations", coach: "Ana Kowalczyk", room: "Studio" },
    ],
  },
  {
    day: 5,
    name: "Friday",
    sessions: [
      { time: "05:30", length: 50, type: "hybrid", coach: "Dez Ogunleye", room: "Main floor" },
      { time: "06:30", length: 50, type: "strength", coach: "Dez Ogunleye", room: "Platforms" },
      { time: "12:00", length: 45, type: "conditioning", coach: "Cal Brennan", room: "Main floor" },
      { time: "17:00", length: 50, type: "hybrid", coach: "Ana Kowalczyk", room: "Main floor" },
      { time: "18:00", length: 45, type: "mobility", coach: "Priya Natarajan", room: "Studio" },
    ],
  },
  {
    day: 6,
    name: "Saturday",
    sessions: [
      { time: "08:00", length: 60, type: "hybrid", coach: "Dez Ogunleye", room: "Main floor" },
      { time: "09:15", length: 60, type: "strength", coach: "Ana Kowalczyk", room: "Platforms" },
      { time: "10:30", length: 45, type: "conditioning", coach: "Cal Brennan", room: "Main floor" },
      { time: "11:30", length: 60, type: "foundations", coach: "Cal Brennan", room: "Studio" },
    ],
  },
  {
    day: 0,
    name: "Sunday",
    sessions: [
      { time: "09:00", length: 60, type: "hybrid", coach: "Priya Natarajan", room: "Main floor" },
      { time: "10:30", length: 60, type: "mobility", coach: "Priya Natarajan", room: "Studio" },
    ],
  },
];

export const memberships = {
  note: "Month to month, no contract and no joining fee. Pause up to two months a year. Prices include VAT.",
  plans: [
    {
      name: "Open gym",
      price: 39,
      per: "month",
      summary: "The whole floor during opening hours, on your own programme.",
      includes: ["Open gym 5am to 10pm", "Changing rooms and showers", "A programme review every quarter"],
    },
    {
      name: "Unlimited",
      price: 89,
      per: "month",
      featured: true,
      summary: "Every class on the timetable, plus open gym whenever you like.",
      includes: ["All coached classes", "Open gym 5am to 10pm", "Free Foundations course", "Body composition scan every 8 weeks"],
    },
    {
      name: "Three a week",
      price: 69,
      per: "month",
      summary: "Up to twelve classes a month, plus open gym.",
      includes: ["12 coached classes a month", "Open gym 5am to 10pm", "Free Foundations course"],
    },
  ],
  extras: [
    { name: "Drop-in class", price: "£12", note: "Visiting? Bring a friend's referral and it's free" },
    { name: "10-class pack", price: "£110", note: "Valid for 4 months" },
    { name: "20-class pack", price: "£190", note: "Valid for 6 months" },
    { name: "Personal training", price: "From £45", note: "Per hour, packs of 4 or 8" },
  ],
};

export const trainers = [
  { name: "Dez Ogunleye", role: "Head coach", since: 2017, certs: "UKSCA accredited coach, British Weightlifting Level 2", focus: "Barbell strength, programming", bio: "Wrote our strength blocks and coaches the early classes. Former county hammer thrower." },
  { name: "Ana Kowalczyk", role: "Coach", since: 2019, certs: "Level 3 Personal Trainer, kettlebell instructor", focus: "Powerlifting, women's strength", bio: "Runs the evening platforms and our spring powerlifting competition." },
  { name: "Cal Brennan", role: "Coach", since: 2021, certs: "Level 3 Personal Trainer, British Rowing indoor coach", focus: "Conditioning, new members", bio: "Teaches Foundations and has never met a rower he didn't like." },
  { name: "Priya Natarajan", role: "Coach and mobility lead", since: 2022, certs: "BSc Sports Therapy, yoga teacher (200 hours)", focus: "Mobility, coming back from injury", bio: "Helps members train around old injuries and runs every mobility class." },
];

export const facilities = {
  zones: [
    { name: "Platforms", text: "Eight lifting platforms with competition bars, calibrated plates and squat racks." },
    { name: "Main floor", text: "Turf lane for sleds, 10 rowers, 8 air bikes, 4 ski ergs, kettlebells from 8 to 48 kg." },
    { name: "Studio", text: "A quiet room for mobility, Foundations and stretching, with mats and bands." },
    { name: "Dumbbell bay", text: "Dumbbells from 2.5 to 50 kg, adjustable benches, cable towers and a leg press." },
  ],
  amenities: ["Showers and changing rooms with towels", "Day lockers", "Free parking for 40 cars", "Chalk allowed", "Filtered water station", "Bike rack"],
};

export const trialForm = {
  goals: ["Get stronger", "Lose fat", "Get fitter for a sport", "Come back after a break", "Something else"],
  times: ["Early morning", "Midday", "Evening", "Weekends"],
};
