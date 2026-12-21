/*
  EVENTS LIST
  ===========
  Every event on the home page comes from this list.

  - The "Next event" box shows the first event that has not finished yet.
  - The "Season calendar" shows every event that has not finished yet.
  - Once an event's end date has passed, it moves to "Results" by itself.
    An event with a result filled in moves to "Results" straight away.

  How to add an event: copy one whole block, from { to }, including the
  comma after it, paste it into the list and change the details.

  Rules:
  - Dates must look like "YYYY-MM-DD", e.g. "2027-06-14" for 14 June 2027.
  - Dates not confirmed yet? Leave start and end as "" and fill in "year".
    The page shows e.g. "2027 · Dates TBC". After 31 December of that year
    the event moves to Results by itself.
    (Once you add the start and end dates, "year" is no longer needed.)
  - For a one-day event, use the same date for start and end.
  - Keep the quote marks "..." around every piece of text.
  - Events with dates are sorted by date automatically.
  - "result" is for after the event, e.g. "3rd of 42". Leave it as ""
    until then.
*/

const EVENTS = [
  // ----- Past events (they show under "Results") -----
  {
    name: "Moth European Championship",
    place: "Spain",
    year: "2026",
    start: "",
    end: "",
    result: "4th"
  },
  {
    name: "Moth World Championship",
    place: "Australia",
    year: "2026",
    start: "",
    end: "",
    result: "13th"
  },

  // ----- Upcoming events -----
  {
    name: "Moth Europeans",
    place: "Location TBC",
    year: "2027",
    start: "",
    end: "",
    result: ""
  },
  {
    name: "Moth Worlds",
    place: "Hawaii",
    year: "2027",
    start: "2027-08-21",
    end: "2027-08-29",
    result: ""
  }
];
