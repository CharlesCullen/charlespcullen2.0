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
  {
    src: "images/photos/2026/australia/2026-australia-13.jpg",
    alt: "Me flying my Moth at speed, the city a blur behind me",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-06.jpg",
    alt: "Me foiling my Moth in the late-afternoon light",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-07.jpg",
    alt: "Two Moths foiling side by side in a burst of spray, the Gill Opticians logo on my sail",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-08.jpg",
    alt: "A close-up of my Moth's hull and foils in the golden light, water spraying off the foils",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-09.jpg",
    alt: "Me leaning out from my Moth, sail sparkling with spray",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-10.jpg",
    alt: "Me hiking hard on my Moth in choppy water",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-11.jpg",
    alt: "Me foiling my Moth upwind, trees on the shore behind me",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-12.jpg",
    alt: "Me foiling my Moth, IRL 5170 on the sail, houses on the hill behind me",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-01.jpg",
    alt: "A fleet of Moths foiling in front of houses on the shore",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-04.jpg",
    alt: "Two Moths foiling side by side",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/australia/2026-australia-05.jpg",
    alt: "Me in a white cap, writing notes in the boat park",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/italy/2026-italy-01.jpg",
    alt: "Me foiling my Moth below huge rocky cliffs",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/spain/2026-spain-01.jpg",
    alt: "Me climbing onto the centreboard to right my capsized Moth",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2026/spain/2026-spain-03.jpg",
    alt: "Me working on my Moth sail at the dock",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/2025/ireland/2025-ireland-01.jpg",
    alt: "Me in my graduation cap and gown in front of the Campanile at Trinity College Dublin",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-18.jpg",
    alt: "Me foiling my WASZP across sparkling water, my name on the sail",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-22.jpg",
    alt: "A WASZP with an Irish flag on the sail foiling past a lighthouse",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-08.jpg",
    alt: "A WASZP with an Irish flag on the sail foiling past the city",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-06.jpg",
    alt: "Me foiling a WASZP through spray",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-15.jpg",
    alt: "A WASZP sailor in a red cap foiling past a red turning mark",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-11.jpg",
    alt: "A WASZP sailor in a red cap foiling low over choppy water",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-14.jpg",
    alt: "A WASZP sailor in a red cap foiling over dark blue water",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-07.jpg",
    alt: "A close-up of a WASZP sailor in a red cap, foiling fast",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-10.jpg",
    alt: "A pack of WASZPs foiling close together",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-13.jpg",
    alt: "A fleet of WASZPs foiling below steep cliffs",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-19.jpg",
    alt: "A fleet of black-sailed keelboats racing below rocky cliffs",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-20.jpg",
    alt: "Keelboats racing under big white spinnakers, spray in front",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-21.jpg",
    alt: "A fleet of keelboats racing on a lake ringed by mountains",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-05.jpg",
    alt: "Me on the dock in a wetsuit and buoyancy vest, giving two thumbs up",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-01.jpg",
    alt: "Me racing a Laser in grey, choppy water",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-03.jpg",
    alt: "Me in an Ireland team bib at an Optimist regatta, boats behind me",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-02.jpg",
    alt: "Me racing an Optimist, smiling, in a black hat",
    location: "",
    credit: ""
  },
  {
    src: "images/photos/pre-2025/pre-2025-04.jpg",
    alt: "Me as a small boy in an orange lifejacket on a boat",
    location: "",
    credit: ""
  },
];
