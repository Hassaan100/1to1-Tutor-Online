const menuData = [
  {
    key: "home",
    link: "/",
    label: "Home",
    // submenu: [
    //   // { href: "/", label: "Education Main" },
    //   // { href: "/", label: "Online Education" },
    //   // { href: "/home-3", label: "Classic LMS" },
    //   // { href: "/home-4", label: "Elearning Education" },
    //   // { href: "/home-5", label: "College Status" },
    //   // { href: "/home-6", label: "University Campus" },
    //   // { href: "/home-7", label: "Academic Education" },
    //   // { href: "/home-8", label: "Online Courses" },
    //   // { href: "/home-9", label: "Kids Education" },
    //   // { href: "/home-10", label: "Preschool Program" },
    // ],
  },
  {
    key: "abhout",
    link: "/about",
    label: "About Us",
    // submenu: [
    //   { href: "/course", label: "Courses 1" },
    //   { href: "/course-2", label: "Courses 2" },
    //   {
    //     href: "/course/the-complete-javascript-course-from-zero-to-expert",
    //     label: "Course Details",
    //   },
    // ],
  },
  {
    key: "pricing",
    link: "/pricing",
    label: "Pricing",
    // submenu: [
    //   { href: "/about", label: "About" },
    //   { href: "/team", label: "Teacher" },
    //   { href: "/team/parsley-montana", label: "Teacher Details" },
    //   { href: "/event", label: "Events" },
    //   {
    //     href: "/event/hands-on-training-for-practical-topic-development",
    //     label: "Event Details",
    //   },
    //   { href: "/price", label: "Price" },
    //   { href: "/gallery", label: "Gallery" },
    //   { href: "/sign-up", label: "Sign Up" },
    //   { href: "/sign-in", label: "Sign In" },
    // ],
  },
  {
    key: "curriculum",
    link: "/curriculum",
    label: "Curriculum",
  },
  {
    key: "contact",
    link: "/contact",
    label: "Contact",
    // submenu: [
    //   { href: "/blog", label: "Blog" },
    //   {
    //     href: "/blog/education-week-news-and-views-on-education-policy-and-practice",
    //     label: "Blog Details",
    //   },
    // ],
  },
];

const homeTwoCategories = [
  {
    id: 1,
    title: "Mathematics",
    slug: "mathematics",
    image: "/images/subjects/mathematics.png",
    items: "Build problem-solving topics with personalised online maths tutoring.",
  },
  {
    id: 2,
    title: "Science",
    slug: "general-science",
    image: "/images/subjects/general-science.png",
    items: "Explore Biology, Chemistry, and Physics through engaging live online lessons.",
  },
  {
    id: 3,
    title: "English",
    slug: "english",
    image: "/images/subjects/english.png",
    items: "Improve grammar, writing, reading, and speaking with experienced English tutors.",
  },
  {
    id: 4,
    title: "Biology",
    slug: "biology",
    image: "/images/subjects/biology.png",
    items: "Master genetics, human physiology, cell biology, and living systems with expert guidance.",
  },
];

export { homeTwoCategories, menuData };
