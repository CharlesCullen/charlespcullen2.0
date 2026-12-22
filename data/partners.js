/*
  PARTNERS LIST
  =============
  The partner logos on the home page and the partner cards on the
  Partners page both come from this list.

  For each partner:
  - name:      the company name.
  - initials:  shown in a circle if there's no logo.
  - logo:      the logo file in the images folder, e.g. "images/logos/partner-north-sails.png".
               Leave "" for none.
  - website:   the partner's website address. Leave "" for none.
  - category:  a one- or two-word label, e.g. "Sails".
  - about:     one sentence on what the company does.
  - together:  one or two sentences on what you do together.
  - media:     a YouTube or Instagram post link to show on their card, e.g.
               "https://www.youtube.com/watch?v=abc123" or
               "https://www.instagram.com/p/abc123/". Leave "" for none.
  - confirmed: true once the partnership is confirmed. While it is false,
               the card shows a yellow "To confirm" tag.

  To add a partner: copy one whole block, from { to }, including the comma
  after it, and change the details. To remove one, delete its block.
  Partners show in the same order as this list.
*/

const PARTNERS = [
  {
    name: "Gill Opticians",
    initials: "GO",
    logo: "images/logos/partner-gill-opticians.png",
    website: "https://gillopticians.ie",
    category: "Eyewear",
    about: "Opticians in Dalkey, established in 1977.",
    together: "Their logo flies on my Moth's sail, and I test their eyewear on the water and give feedback.",
    media: "",
    confirmed: true
  },
  {
    name: "Aura Sports Cream",
    initials: "AS",
    logo: "images/logos/partner-aura-sports-cream.png",
    website: "https://aurasportscream.ie",
    category: "Sports care",
    about: "Makers of a sports recovery heat cream.",
    together: "I use their products for recovery in training and at events, and I work with them on product feedback and development.",
    media: "",
    confirmed: true
  },
  {
    name: "North Sails",
    initials: "NS",
    logo: "images/logos/partner-north-sails.png",
    website: "",
    category: "Sails",
    about: "Sailmakers.",
    together: "I test North Sails equipment and apparel and give feedback.",
    media: "",
    confirmed: true
  },
  {
    name: "ParkTurtle",
    initials: "PT",
    logo: "images/logos/partner-parkturtle.png",
    website: "https://parkturtle.com",
    category: "Technology",
    about: "An online platform that helps yacht clubs and marinas manage boat parking and payments.",
    together: "It's my own company: I founded it in 2020 and run it as CEO.",
    media: "",
    confirmed: true
  },
  {
    name: "Vico Infrastructure",
    initials: "VI",
    logo: "images/logos/partner-vico-infrastructure.png",
    website: "https://www.vicoinfrastructure.com",
    category: "Infrastructure",
    about: "A sustainable infrastructure company.",
    together: "Their logo flies on my Moth's sail.",
    media: "",
    confirmed: true
  }
];
