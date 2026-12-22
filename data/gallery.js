/*
  PHOTO GALLERY (Media page)
  ==========================
  Large photos that people swipe (on a phone) or click through with the
  arrows (on a computer). It loops endlessly, and moves on by itself after
  5 seconds with no activity. The place and the photographer's name show
  in the bottom-left corner when the mouse is over a photo (or for a few
  seconds after a tap on a phone). The gallery is hidden while the list is empty.

  How to add a photo:
    1. Put the photo in my photo library, images/photos, in its year and
       country folder (the rules are in images/photos/README.md). Use a wide
       (landscape) photo, ideally full HD: 1920 pixels wide. The whole photo is always
       shown, never cropped, so any shape works, but wide fills the screen best.
    2. Copy one block (from { to },), paste it inside the list between
       [ and ], and change the details.
  Photos show in the same order as this list.

  - src:      the photo file, e.g. "images/photos/2026/spain/2026-spain-02.jpg"
  - alt:      a short description of the photo, for people who can't see it
  - location: where it was taken, e.g. "Lake Garda, Italy".
              Leave it as "" if I don't know, and nothing shows.
  - credit:   the photographer's name. The page adds "Photo: " in front
              by itself. Leave it as "" if I don't know, and nothing shows.
*/

// CAPTIONS SWITCH: false = no place or photographer shown on any photo.
// Change to true to show them again (the details below are kept).
const GALLERY_SHOW_CAPTIONS = false;

const GALLERY = [
  {
    src: "images/photos/2025/italy/2025-italy-01.jpg",
    alt: "Me foiling my Moth fast over blue water",
    location: "",
    credit: "Martina Orsini / We Are Foiling Media"
  },
  {
    src: "images/photos/2026/spain/2026-spain-02.jpg",
    alt: "Me foiling my Moth past a hillside town, the Gill Opticians logo on my sail",
    location: "",
    credit: "Laura Carrau / CN L'Escala"
  },
  {
    src: "images/photos/2025/italy/2025-italy-02.jpg",
    alt: "Me rounding a yellow turning mark in a burst of spray",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-03.jpg",
    alt: "Me foiling my Moth in a strong breeze, other Moths and the shore behind me",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-02.jpg",
    alt: "A fleet of Moths foiling together near the shore",
    location: "",
    credit: ""
  },
];
