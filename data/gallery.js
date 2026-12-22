/*
  PHOTO GALLERY (Media page)
  ==========================
  Large photos that people swipe (on a phone) or click through with the
  arrows (on a computer). The place and the photographer's name sit in the
  bottom-left corner of each photo. The gallery is hidden while the list is empty.

  How to add a photo:
    1. Put the photo in the images/gallery folder. A wide (landscape) photo
       works best. Try to keep it under about 300 KB.
    2. Copy one block (from { to },), paste it inside the list between
       [ and ], and change the details.
  Photos show in the same order as this list.

  - src:      the photo file, e.g. "images/gallery/my-photo.jpg"
  - alt:      a short description of the photo, for people who can't see it
  - location: where it was taken, e.g. "Lake Garda, Italy" (leave "" to skip)
  - credit:   the photographer's name (leave "" to skip). The page adds
              "Photo: " in front by itself.
*/

const GALLERY = [
  {
    src: "images/gallery/gallery-moth-blue-water.jpg",
    alt: "Me foiling my Moth fast over blue water",
    location: "[TO ADD: location]",
    credit: "Martina Orsini / We Are Foiling Media"
  },
  {
    src: "images/gallery/gallery-moth-foiling.jpg",
    alt: "Me foiling my Moth past a hillside town, the Gill Opticians logo on my sail",
    location: "[TO ADD: location]",
    credit: "Laura Carrau / CN L'Escala"
  },
  {
    src: "images/gallery/gallery-moth-racing.jpg",
    alt: "Me rounding a yellow turning mark in a burst of spray",
    location: "[TO ADD: location]",
    credit: "[TO ADD: photographer]"
  },
  {
    src: "images/about-hero-moth.jpg",
    alt: "Me foiling my Moth in a strong breeze, other Moths and the shore behind me",
    location: "[TO ADD: location]",
    credit: "[TO ADD: photographer]"
  },
  {
    src: "images/about-pillar-sailing.jpg",
    alt: "A fleet of Moths foiling together near the shore",
    location: "[TO ADD: location]",
    credit: "[TO ADD: photographer]"
  },
];
