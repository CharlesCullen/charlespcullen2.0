/*
  BOOKSHELF (Learning page)
  =====================
  The page sorts the books into shelves by itself, in this order:
    1. "Currently reading": books with reading: true
    2. "Books I recommend": books with recommended: true, split by genre
    3. "Also on my shelf": every other book, split by genre
  Each book appears once, on the first shelf it fits. A shelf with no books
  is hidden, and the whole bookshelf is hidden while the list is empty.
  Genres appear in the order they first come up in this list.

  How to add a book: copy one block (from { to },), paste it inside the
  list between [ and ], and change the details.

  - title:       the book's title
  - author:      who wrote it
  - genre:       the shelf it goes on, e.g. "Mindset & performance".
                 Spell it exactly the same as other books in that genre,
                 or it will make a new shelf.
  - reading:     true if I'm reading it right now, false otherwise
  - recommended: true to put it on my "Books I recommend" shelf
  - why:         optional, one line on why it's worth reading. Leave "" to skip.
  - isbn:        the ISBN from the back of the book (numbers only). The cover
                 is then found automatically, and clicking the book opens
                 its Goodreads page.
  - link:        optional. Add link: "https://..." to send the click
                 somewhere else instead (e.g. Amazon).
  - cover:       or, your own cover image in images/books,
                 e.g. "images/books/my-book.jpg". Leave "" to use the ISBN.
*/

const BOOKS = [
  {
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    genre: "Strategy & power",
    reading: true,
    recommended: true,
    why: "",
    isbn: "9780140280197",
    cover: ""
  },
  {
    title: "The Art of War",
    author: "Sun Tzu",
    genre: "Strategy & power",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781590302255",
    cover: ""
  },
  {
    title: "The Intelligent Investor",
    author: "Benjamin Graham",
    genre: "Investing & economics",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9780060555665",
    cover: ""
  },
  {
    title: "Poor Charlie's Almanack",
    author: "Charlie Munger",
    genre: "Investing & economics",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781953953230",
    cover: ""
  },
  {
    title: "Principles for Dealing with the Changing World Order",
    author: "Ray Dalio",
    genre: "Investing & economics",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781982160272",
    cover: ""
  },
  {
    title: "The Diary of a CEO: The 33 Laws of Business and Life",
    author: "Steven Bartlett",
    genre: "Business & entrepreneurship",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781529146516",
    cover: ""
  },
  {
    title: "Shoe Dog",
    author: "Phil Knight",
    genre: "Business & entrepreneurship",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781501135910",
    cover: ""
  },
  {
    title: "Where Is My Flying Car?",
    author: "J. Storrs Hall",
    genre: "Technology & the future",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781953953186",
    cover: ""
  },
  {
    title: "Relentless: From Good to Great to Unstoppable",
    author: "Tim Grover",
    genre: "Mindset & performance",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781476714202",
    cover: ""
  },
  {
    title: "How Champions Think",
    author: "Bob Rotella",
    genre: "Mindset & performance",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781476788647",
    cover: ""
  },
  {
    title: "The Achievement Habit",
    author: "Bernard Roth",
    genre: "Mindset & performance",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9780062356109",
    cover: ""
  },
  {
    title: "The Daily Stoic",
    author: "Ryan Holiday",
    genre: "Philosophy & life",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9781781257654",
    cover: ""
  },
  {
    title: "The Boy, the Mole, the Fox and the Horse",
    author: "Charlie Mackesy",
    genre: "Philosophy & life",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9780062976581",
    cover: ""
  },
  {
    title: "Only Dull People Are Brilliant at Breakfast",
    author: "Oscar Wilde",
    genre: "Philosophy & life",
    reading: false,
    recommended: true,
    why: "",
    isbn: "9780241251805",
    cover: ""
  },
];
