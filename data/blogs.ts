export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string; strong?: boolean }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; language?: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  readTime: string;
  excerpt: string;
  blocks: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "what-i-wish-i-knew-before-learning-react",
    title: "What I Wish I Knew Before Learning React",
    date: "Dec 11, 2026",
    isoDate: "2026-12-11T09:00:00+05:45",
    readTime: "5 min read",
    excerpt:
      "When I first started learning React, I thought memorizing hooks like useState and useEffect was enough. Here are the ten lessons I wish I had known from day one.",
    blocks: [
      {
        type: "paragraph",
        text: "When I first started learning React, I thought it was just another JavaScript library with a few extra rules. I believed that once I memorized hooks like `useState` and `useEffect`, I’d be able to build anything.",
      },
      {
        type: "paragraph",
        text: "I was wrong.",
      },
      {
        type: "paragraph",
        text: "Looking back, there are several things I wish someone had told me before I opened my first React tutorial. If you’re just getting started, these lessons might save you weeks—or even months—of confusion.",
      },
      {
        type: "image",
        src: "/blogs/react-learning-guide.jpg",
        alt: "React Learning Guide — Roadmap from JavaScript fundamentals to building projects",
        caption: "React Learning Guide — From JavaScript basics to building real projects",
      },
      {
        type: "heading",
        text: "1. JavaScript Is More Important Than React",
      },
      {
        type: "paragraph",
        text: "This is the biggest lesson I learned.",
      },
      {
        type: "paragraph",
        text: "Many beginners jump straight into React without having a solid understanding of JavaScript. React doesn’t replace JavaScript—it builds on top of it.",
      },
      {
        type: "paragraph",
        text: "Before learning React, make sure you’re comfortable with:",
      },
      {
        type: "list",
        items: [
          "ES6+ syntax",
          "Arrow functions",
          "Array methods (`map`, `filter`, `reduce`)",
          "Destructuring",
          "Spread and rest operators",
          "Objects and arrays",
          "Promises",
          "Async/Await",
          "Modules (`import` and `export`)",
        ],
      },
      {
        type: "paragraph",
        text: "When you understand JavaScript well, React suddenly feels much easier.",
      },
      {
        type: "heading",
        text: "2. Components Are Just Functions",
      },
      {
        type: "paragraph",
        text: "At first, React components looked magical.",
      },
      {
        type: "code",
        language: "jsx",
        code: `function Button() {\n  return <button>Click Me</button>;\n}`,
      },
      {
        type: "paragraph",
        text: "Eventually, I realized they’re simply JavaScript functions that return UI.",
      },
      {
        type: "paragraph",
        text: "Once that clicked, React became much less intimidating.",
      },
      {
        type: "paragraph",
        text: "Think of components as reusable building blocks. Instead of writing the same HTML over and over again, you create one component and reuse it wherever you need.",
      },
      {
        type: "heading",
        text: "3. Don’t Memorize Hooks—Understand Why They Exist",
      },
      {
        type: "paragraph",
        text: "I spent hours trying to memorize every hook.",
      },
      {
        type: "paragraph",
        text: "Instead, I should have focused on the problem each hook solves.",
      },
      {
        type: "paragraph",
        text: "For example:",
      },
      {
        type: "list",
        items: [
          "`useState` stores data.",
          "`useEffect` handles side effects.",
          "`useRef` stores values without causing re-renders.",
          "`useMemo` optimizes expensive calculations.",
        ],
      },
      {
        type: "paragraph",
        text: "Learning *why* they’re needed is far more valuable than memorizing their syntax.",
      },
      {
        type: "heading",
        text: "4. State Is the Heart of React",
      },
      {
        type: "paragraph",
        text: "React becomes powerful because of state.",
      },
      {
        type: "paragraph",
        text: "A beginner mistake is trying to manipulate the DOM directly.",
      },
      {
        type: "code",
        language: "js",
        code: `document.getElementById("title")`,
      },
      {
        type: "paragraph",
        text: "In React, you don’t manually update the UI.",
      },
      {
        type: "paragraph",
        text: "Instead, you update the state.",
      },
      {
        type: "code",
        language: "js",
        code: `setCount(count + 1);`,
      },
      {
        type: "paragraph",
        text: "React automatically updates the interface.",
      },
      {
        type: "paragraph",
        text: "Once I understood this, everything started making sense.",
      },
      {
        type: "heading",
        text: "5. Props Only Flow One Way",
      },
      {
        type: "paragraph",
        text: "This confused me for a long time.",
      },
      {
        type: "paragraph",
        text: "Data flows from parent components to child components.",
      },
      {
        type: "code",
        code: `Parent\n   ↓\nChild\n   ↓\nGrandchild`,
      },
      {
        type: "paragraph",
        text: "Children don’t directly change their parent’s data.",
      },
      {
        type: "paragraph",
        text: "Instead, parents pass functions as props.",
      },
      {
        type: "paragraph",
        text: "Understanding one-way data flow makes debugging much easier.",
      },
      {
        type: "heading",
        text: "6. Folder Structure Doesn’t Matter at First",
      },
      {
        type: "paragraph",
        text: "I wasted days trying to copy complicated folder structures from YouTube videos.",
      },
      {
        type: "paragraph",
        text: "You don’t need dozens of folders when you’re learning.",
      },
      {
        type: "paragraph",
        text: "A simple project structure is enough:",
      },
      {
        type: "code",
        code: `src/\n ├── components/\n ├── pages/\n ├── assets/\n ├── App.jsx\n └── main.jsx`,
      },
      {
        type: "paragraph",
        text: "Keep things simple until your projects grow.",
      },
      {
        type: "image",
        src: "/blogs/react-key-concepts.jpg",
        alt: "React Key Concepts You Must Know — Components, Props, State, Hooks, Folder Structure, and Data Flow",
        caption: "React — Key Concepts You Must Know at a glance",
      },
      {
        type: "heading",
        text: "7. Build Projects Early",
      },
      {
        type: "paragraph",
        text: "Watching tutorials feels productive.",
      },
      {
        type: "paragraph",
        text: "It isn’t.",
      },
      {
        type: "paragraph",
        text: "The real learning starts when you build something yourself.",
      },
      {
        type: "paragraph",
        text: "Good beginner projects include:",
      },
      {
        type: "list",
        items: [
          "To-Do App",
          "Weather App",
          "Notes App",
          "Calculator",
          "Expense Tracker",
          "Movie Search App",
        ],
      },
      {
        type: "paragraph",
        text: "Every project teaches something new.",
      },
      {
        type: "heading",
        text: "8. You’ll Make Lots of Errors",
      },
      {
        type: "paragraph",
        text: "One missing bracket.",
      },
      {
        type: "paragraph",
        text: "One incorrect import.",
      },
      {
        type: "paragraph",
        text: "One forgotten `export default`.",
      },
      {
        type: "paragraph",
        text: "React can throw long error messages that look terrifying.",
      },
      {
        type: "paragraph",
        text: "Don’t panic.",
      },
      {
        type: "paragraph",
        text: "Almost every React developer spends a surprising amount of time fixing small mistakes.",
      },
      {
        type: "paragraph",
        text: "Learning to read error messages is one of the most valuable skills you can develop.",
      },
      {
        type: "heading",
        text: "9. Learn React DevTools",
      },
      {
        type: "paragraph",
        text: "React DevTools is one of the best debugging tools available.",
      },
      {
        type: "paragraph",
        text: "It lets you:",
      },
      {
        type: "list",
        items: [
          "Inspect components",
          "View props",
          "Track state",
          "Find unnecessary re-renders",
        ],
      },
      {
        type: "paragraph",
        text: "Using DevTools early can save hours of debugging.",
      },
      {
        type: "heading",
        text: "10. React Keeps Evolving",
      },
      {
        type: "paragraph",
        text: "The React ecosystem changes quickly.",
      },
      {
        type: "paragraph",
        text: "Over time, you’ll hear about:",
      },
      {
        type: "list",
        items: [
          "React Router",
          "Context API",
          "Redux",
          "Zustand",
          "Next.js",
          "Server Components",
          "Suspense",
        ],
      },
      {
        type: "paragraph",
        text: "Don’t try to learn everything at once.",
      },
      {
        type: "paragraph",
        text: "Master the fundamentals first.",
      },
      {
        type: "paragraph",
        text: "The advanced topics will make much more sense later.",
      },
      {
        type: "heading",
        text: "Final Thoughts",
      },
      {
        type: "paragraph",
        text: "React isn’t difficult because of its syntax.",
      },
      {
        type: "paragraph",
        text: "It’s difficult because it teaches a different way of thinking about building user interfaces.",
      },
      {
        type: "paragraph",
        text: "Once you understand components, state, props, and JavaScript fundamentals, everything else becomes much easier.",
      },
      {
        type: "paragraph",
        text: "If I could give one piece of advice to every beginner, it would be this:",
      },
      {
        type: "paragraph",
        strong: true,
        text: "Stop chasing every new framework or library. Learn JavaScript well, build small projects consistently, and let React become a tool—not the goal.",
      },
      {
        type: "paragraph",
        text: "Your first project won’t be perfect.",
      },
      {
        type: "paragraph",
        text: "Your tenth project won’t be perfect either.",
      },
      {
        type: "paragraph",
        text: "But each project will teach you something new, and one day you’ll look back and realize how far you’ve come.",
      },
      {
        type: "paragraph",
        text: "Happy coding! 🚀",
      },
    ],
  },
];
