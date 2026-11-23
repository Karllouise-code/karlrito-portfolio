export const books = [
  {
    title: "Strange Buildings",
    author: "Uketsu",
    status: "reading",
    rating: 0,
    cover: "",
    link: "",
    note: "Currently reading.",
    finishedDate: "",
  },
  {
    title: "Strange Pictures (The Strange Series, #1)",
    author: "Uketsu",
    status: "finished",
    rating: 4,
    cover: "",
    link: "",
    note: "I enjoyed Strange Pictures more than Strange Houses.",
    finishedDate: "2026-11-15",
  },
  {
    title: "Strange Houses (The Strange Series, #2)",
    author: "Uketsu",
    status: "finished",
    rating: 4,
    cover: "",
    link: "",
    note: "Uketsu blends architectural mystery and psychological horror using actual floor plans and blueprints.",
    finishedDate: "2026-11",
  },
  {
    title: "Rich Dad's Cashflow Quadrant: Rich Dad's Guide to Financial Freedom",
    author: "Robert T. Kiyosaki",
    status: "finished",
    rating: 5,
    cover: "",
    link: "",
    note: "I read this as part two of Rich Dad Poor Dad for more detail on becoming financially free.",
    finishedDate: "2022-07-23",
  },
  {
    title: "Rich Dad Poor Dad: What the Rich Teach Their Kids About Money—That the Poor and Middle Class Do Not!",
    author: "Robert T. Kiyosaki",
    status: "finished",
    rating: 4,
    cover: "",
    link: "",
    note: "I learned that education and diligence alone do not bring financial freedom.",
    finishedDate: "2022-05-25",
  },
  {
    title: "Ten++ Ways to Make Money as a Developer",
    author: "Florin Pop",
    status: "finished",
    rating: 4,
    cover: "",
    link: "",
    note: "Florin Pop shares useful ways to maximize your developer skills and grow your career.",
    finishedDate: "2021-07-17",
  },
  {
    title: "The Time Keeper",
    author: "Mitch Albom",
    status: "finished",
    rating: 4,
    cover: "",
    link: "",
    note: "I learned to live each moment like it is my last day and appreciate what I have.",
    finishedDate: "2019-01-14",
  },
  {
    title: "Tuesdays with Morrie: An Old Man, a Young Man, and Life's Greatest Lesson",
    author: "Mitch Albom",
    status: "finished",
    rating: 5,
    cover: "",
    link: "",
    note: "I read this when I felt lost and empty, and it helped me find color in my life.",
    finishedDate: "2019-01",
  },
  {
    title: "We Were Liars",
    author: "E. Lockhart",
    status: "finished",
    rating: 5,
    cover: "",
    link: "",
    note: "I finished this in January 2019 and left no review.",
    finishedDate: "2019-01",
  },
];

export const sortBooks = (items) => {
  const statusOrder = { reading: 0, finished: 1 };
  return [...items].sort((a, b) => {
    const statusDiff = statusOrder[a.status] - statusOrder[b.status];
    if (statusDiff !== 0) return statusDiff;
    if (a.status === 'finished') {
      return (b.finishedDate || '').localeCompare(a.finishedDate || '');
    }
    return 0;
  });
};
