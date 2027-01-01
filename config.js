/* ------------------------------------------------------------------
   EDIT THIS FILE to personalise the invitation. Nothing else to touch.
   All details below are SAMPLES.
   Personal link for a guest:  index.html?to=Fathima%20and%20Family
------------------------------------------------------------------- */
window.INVITE = {
  first:  "Mishal",
  second: "Liya",
  firstParents:  "Son of Mr. Rahman & Mrs. Nadia Rahman",
  secondParents: "Daughter of Mr. Salim & Mrs. Farah Salim",

  // Main ceremony. Countdown and "Add to calendar" use this.
  // +05:30 is India; change it to the venue's time zone.
  start: "2027-04-18T11:30:00+05:30",
  end:   "2027-04-18T15:00:00+05:30",

  events: [
    { name: "Mehndi", date: "Friday, 16 April 2027",  time: "5:00 pm",  venue: "The Rose Courtyard", place: "Kozhikode, Kerala" },
    { name: "Nikah",  date: "Sunday, 18 April 2027",  time: "11:30 am", venue: "Gulmohar Palace",    place: "Kozhikode, Kerala" },
    { name: "Walima", date: "Monday, 19 April 2027",  time: "7:00 pm",  venue: "The Candle Garden",  place: "Kozhikode, Kerala" }
  ],
  // Add  map: "https://maps.app.goo.gl/..."  to any event to use an exact pin.

  // "How to reach us" section. SAMPLE details. Delete this block to hide the section.
  directions: {
    venue: "Gulmohar Palace",
    address: "Beach Road, Kozhikode, Kerala",
    map: ""     // paste your Google Maps share link here. Empty = searches for the venue and address above.
  },

  replyBy: "Kindly reply by 1 April 2027",
  whatsapp: "15555550123",   // country code + number, digits only. "" hides the reply form.
  music: "assets/ddd2.mp3"   // starts when the doors open, stops when the guest leaves. "" = no music.
};
