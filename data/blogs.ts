export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string; strong?: boolean }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string; language?: string }
  | { type: "image"; src: string; alt: string; caption?: string }
  | {
      type: "gallery";
      images: Array<{
        src: string;
        alt: string;
        caption?: string;
        fit?: "cover" | "contain";
      }>;
      caption?: string;
    };

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  isoDate: string;
  readTime: string;
  excerpt: string;
  coverImage?: string;
  blocks: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "my-2026-wrapped",
    title: "My 2026 Wrapped: A Year as a 16-Year-Old Full Stack Developer",
    date: "Dec 31, 2026",
    isoDate: "2026-12-31T17:50:40+05:45",
    readTime: "6 min read",
    coverImage: "/blogs/2026-wrapped-front-cover.png",
    excerpt:
      "Sixteen, a board exam, a first job, my own portfolio and two more hackathons. A look back at the year that changed how I see what is possible.",
    blocks: [
      {
        type: "paragraph",
        strong: true,
        text: "Sixteen. A board exam. A first job. A portfolio of my own. And two hackathons. If someone had shown me this list in January, I wouldn’t have believed it was mine.",
      },
      {
        type: "paragraph",
        text: "2026 was the kind of year that arrives quietly and leaves with a stack of memories: late-night builds, exam papers, a desk full of code, new teammates, first wins, and plenty of moments that made me realize how much further I still want to go.",
      },
      {
        type: "heading",
        text: "It started with a hackathon",
      },
      {
        type: "paragraph",
        text: "While the year was still brand new, I was already building. Godawari Hacks 1.0 was my third hackathon, and I joined a team of four called Team Commit.",
      },
      {
        type: "paragraph",
        text: "Around the same time, I turned sixteen. Not a bad way to open a year: a new age, a new challenge, and four laptops gathered around the same goal.",
      },
      {
        type: "heading",
        text: "Then the books took over",
      },
      {
        type: "paragraph",
        text: "When the hackathon excitement settled, reality called. Class 10 had arrived, and with it came the SEE.",
      },
      {
        type: "paragraph",
        text: "I put my head down and studied, gave the exam in March, and passed with great marks. Looking back, that season taught me a different kind of discipline: sometimes progress means closing the laptop and giving every bit of attention to the next page.",
      },
      {
        type: "gallery",
        caption: "Class 10 memories I'll always carry with me.",
        images: [
          {
            src: "/2.jpg",
            alt: "Two classmates taking a selfie together in their school uniforms",
          },
          {
            src: "/4.jpg",
            alt: "Two students holding school achievement certificates outside",
          },
          {
            src: "/end.jpg",
            alt: "Classmates gathered together at a school certificate celebration",
            fit: "contain",
          },
        ],
      },
      {
        type: "heading",
        text: "The offer that changed my year",
      },
      {
        type: "paragraph",
        text: "My vacation had barely started when Avyanta Tech offered me an on-site internship as a Full Stack Developer. I said yes.",
      },
      {
        type: "paragraph",
        text: "For three months, my mentor and seniors taught me far more than I expected. I learned how real projects move, how teams communicate, and how much care sits behind work that looks simple on the outside.",
      },
      {
        type: "paragraph",
        text: "Then came the promotion: I was no longer an intern, but a full-time Full Stack Developer on the team.",
      },
      {
        type: "gallery",
        caption: "A glimpse of the work, late-night builds and moments behind 2026.",
        images: [
          {
            src: "/958834712_1107416665720710_5884349757052364522_n.jpg",
            alt: "A developer desk with a laptop and monitor during a project",
          },
          {
            src: "/958084089_1111965405235081_5512357415291981666_n.jpg",
            alt: "Laptop displaying a website project in development",
          },
          {
            src: "/avyanta-intern.jpg",
            alt: "A desk setup at Avyanta Tech with code open on a monitor",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Since then, I’ve worked with many people on national and international projects, including Japanese websites. Each project made me a little better, and each new connection opened another door.",
      },
      {
        type: "heading",
        text: "August: my own corner of the internet",
      },
      {
        type: "paragraph",
        text: "Around August, I started freelancing and released my portfolio, [nuxgajurel.com](https://nuxgajurel.com). Seeing my own work gathered into one space felt special.",
      },
      {
        type: "paragraph",
        text: "Then the numbers surprised me. Within 30 days of the release, the portfolio reached 2.95k views from more than 25 countries.",
      },
      {
        type: "paragraph",
        strong: true,
        text: "People I had never met, in places I had never been, were looking at my work.",
      },
      {
        type: "heading",
        text: "Putting words next to code",
      },
      {
        type: "paragraph",
        text: "Building wasn’t enough; I wanted to share what I was learning too. I started writing on daily.dev and on my own blog at [nuxgajurel.com/blogs](https://nuxgajurel.com/blogs).",
      },
      {
        type: "paragraph",
        text: "Writing made me slow down and understand my work more clearly. A lesson feels different when you have to explain why it matters.",
      },
      {
        type: "heading",
        text: "Back where the year began",
      },
      {
        type: "paragraph",
        text: "My fourth hackathon brought me full circle. This time I teamed up with Puskar Dai.",
      },
      {
        type: "paragraph",
        text: "The excitement was familiar, but I wasn’t the same builder who had entered the year. I arrived with a year of real work behind me—and a much clearer idea of what I still needed to learn.",
      },
      {
        type: "heading",
        text: "2026 in five lines",
      },
      {
        type: "list",
        items: [
          "*Hackathons:* my third and fourth.",
          "*Study:* SEE passed with great marks.",
          "*Career:* intern to full-time Full Stack Developer at Avyanta Tech.",
          "*On my own:* freelancing, plus a portfolio seen in 25+ countries.",
          "*Writing:* daily.dev and my own blog.",
        ],
      },
      {
        type: "heading",
        text: "Thank you, 2026",
      },
      {
        type: "paragraph",
        text: "To my mentor, my seniors, my teammates, Puskar Dai, and everyone who trusted me with work or gave my pages a few minutes: thank you.",
      },
      {
        type: "paragraph",
        text: "This year taught me that age doesn’t have to set the starting line. Show up. Stay curious. Take the chance when it comes.",
      },
      {
        type: "paragraph",
        strong: true,
        text: "I still have a lot to learn, and that’s the exciting part.",
      },
      {
        type: "paragraph",
        text: "See you in 2027.",
      },
    ],
  },
  {
    slug: "git-habits-that-saved-me-from-losing-work",
    title: "Git Habits That Saved Me From Losing Work",
    date: "Dec 29, 2026",
    isoDate: "2026-12-29T20:00:00+05:45",
    readTime: "5 min read",
    coverImage: "/blogs/Main@1x.png",
    excerpt:
      "Losing a few hours of code feels awful. These Git habits and a daily workflow help keep work safe and make mistakes easier to undo.",
    blocks: [
      {
        type: "paragraph",
        text: "Losing a few hours of code feels awful, especially when you can’t remember exactly what you wrote. Git can prevent most of that, but only if you use it before something goes wrong. These are the habits I rely on, and the daily workflow that ties them together.",
      },
      {
        type: "image",
        src: "/blogs/Main@1x.png",
        alt: "Git branch workflow showing commits on a feature branch before merging back into main",
        caption: "A feature branch keeps work separate until it is ready to merge.",
      },
      {
        type: "heading",
        text: "1. Commit small and often",
      },
      {
        type: "paragraph",
        text: "A commit is a save point. I commit whenever one small thing works, even if the feature isn’t finished.",
      },
      {
        type: "code",
        language: "bash",
        code: `git add -p\ngit commit -m "Validate email on signup form"`,
      },
      {
        type: "paragraph",
        text: "`git add -p` shows each change to tracked files before staging it, which helps me catch stray debug logs. New files need a plain `git add <file>`.",
      },
      {
        type: "heading",
        text: "2. Never work directly on main",
      },
      {
        type: "paragraph",
        text: "Every task gets its own branch, so an experiment can’t break the code that already works.",
      },
      {
        type: "code",
        language: "bash",
        code: "git switch -c feature/signup-validation",
      },
      {
        type: "heading",
        text: "3. Push before stepping away",
      },
      {
        type: "paragraph",
        text: "A commit only on my laptop is lost if the laptop dies. Pushing keeps a second copy on the remote.",
      },
      {
        type: "code",
        language: "bash",
        code: "git push -u origin feature/signup-validation",
      },
      {
        type: "heading",
        text: "4. Stash instead of discarding",
      },
      {
        type: "paragraph",
        text: "When I need to switch tasks with half-done work, I stash it. The `-u` flag includes new, untracked files.",
      },
      {
        type: "code",
        language: "bash",
        code: `git stash push -u -m "half-done validation"\ngit stash pop`,
      },
      {
        type: "heading",
        text: "5. Make a backup branch before risky commands",
      },
      {
        type: "paragraph",
        text: "Before a rebase or reset, I mark where I am. It takes two seconds.",
      },
      {
        type: "code",
        language: "bash",
        code: "git branch backup/before-rebase",
      },
      {
        type: "heading",
        text: "6. Remember the reflog",
      },
      {
        type: "paragraph",
        text: "If a commit seems to have vanished after a reset or rebase, the reflog usually still has it.",
      },
      {
        type: "code",
        language: "bash",
        code: `git reflog\ngit branch rescue <commit-hash>`,
      },
      {
        type: "paragraph",
        text: "It can’t bring back changes that were never committed or stashed, which is one more reason to commit often.",
      },
      {
        type: "heading",
        text: "7. Force push carefully",
      },
      {
        type: "paragraph",
        text: "If I have to rewrite my own branch, I use the safer option. It refuses to overwrite remote work that I haven’t seen yet.",
      },
      {
        type: "code",
        language: "bash",
        code: "git push --force-with-lease",
      },
      {
        type: "heading",
        text: "My daily working flow",
      },
      {
        type: "code",
        code: "pull main → new branch → code → commit → push → pull request → merge → delete branch",
      },
      {
        type: "code",
        language: "bash",
        code: `# Start from the latest main\ngit switch main\ngit pull\n\n# Create a branch\ngit switch -c feature/my-task\n\n# Repeat while working\ngit status\ngit add -p\ngit commit -m "Describe one change"\ngit push -u origin feature/my-task\n\n# Bring in new changes from main\ngit fetch origin\ngit merge origin/main\ngit push`,
      },
      {
        type: "paragraph",
        text: "Then I open a pull request, read through my own diff, and merge. After that I clean up:",
      },
      {
        type: "code",
        language: "bash",
        code: `git switch main\ngit pull\ngit branch -d feature/my-task`,
      },
      {
        type: "heading",
        text: "Final thought",
      },
      {
        type: "paragraph",
        text: "None of these habits are advanced. Commit often, branch for every task and push early, and most mistakes become easy to undo. Which Git habit has saved you?",
      },
    ],
  },
  {
    slug: "agentic-ai-workflows",
    title: "Agentic AI Workflows: The Future of Software Development Is Already Here",
    date: "Dec 14, 2026",
    isoDate: "2026-12-14T10:33:33+05:45",
    readTime: "8 min read",
    coverImage: "/blogs/agentic-ai-cover.png",
    excerpt:
      "Agentic AI can plan, use tools, execute multi-step tasks, evaluate results, and improve along the way. Here is how agentic workflows work and why developers should understand them.",
    blocks: [
      {
        type: "paragraph",
        text: "For years, AI tools have acted like smart assistants. You’d ask a question, get an answer, and continue working yourself.",
      },
      {
        type: "paragraph",
        text: "But a new era is emerging.",
      },
      {
        type: "paragraph",
        strong: true,
        text: "Instead of simply responding to prompts, AI can now plan, reason, make decisions, use tools, and complete multi-step tasks with minimal human intervention.",
      },
      {
        type: "paragraph",
        text: "This shift is known as Agentic AI. If you’re a developer, understanding Agentic AI workflows today could give you a significant advantage over the next few years.",
      },
      {
        type: "heading",
        text: "What Is Agentic AI?",
      },
      {
        type: "paragraph",
        text: "Traditional AI waits for instructions. Agentic AI goes a step further—it can decide how to accomplish a goal.",
      },
      {
        type: "paragraph",
        text: "Instead of asking, “Write a login page,” you can ask:",
      },
      {
        type: "paragraph",
        strong: true,
        text: "“Build a complete authentication system with email verification, database integration, unit tests, and deployment instructions.”",
      },
      {
        type: "paragraph",
        text: "An AI agent can break this into smaller tasks, execute them in order, verify the results, and adjust its approach if something fails. That’s an agentic workflow.",
      },
      {
        type: "image",
        src: "/Main.png",
        alt: "Agentic AI workflow diagram showing the steps from goal and planning through execution, review, and improvement",
        caption: "A practical workflow for taking an agentic AI task from goal to finish.",
      },
      {
        type: "heading",
        text: "How Agentic AI Works",
      },
      {
        type: "paragraph",
        text: "Most agentic systems follow a continuous improvement cycle:",
      },
      {
        type: "code",
        code: `Goal\n  ↓\nPlan\n  ↓\nChoose Tools\n  ↓\nExecute Tasks\n  ↓\nReview Results\n  ↓\nImprove if Needed\n  ↓\nFinish`,
      },
      {
        type: "paragraph",
        text: "Instead of producing one response, the AI continuously evaluates its progress until it reaches the goal.",
      },
      {
        type: "heading",
        text: "The Building Blocks of an Agentic Workflow",
      },
      {
        type: "heading",
        text: "1. Goal",
      },
      {
        type: "paragraph",
        text: "Everything starts with an objective. It might be building a portfolio website, analyzing customer feedback, generating weekly reports, or fixing bugs in a codebase.",
      },
      {
        type: "heading",
        text: "2. Planning",
      },
      {
        type: "paragraph",
        text: "The AI divides the work into manageable tasks instead of attempting everything at once:",
      },
      {
        type: "list",
        items: [
          "Create the project",
          "Install dependencies",
          "Generate components",
          "Connect the API",
          "Test functionality",
          "Deploy",
        ],
      },
      {
        type: "heading",
        text: "3. Tool Usage",
      },
      {
        type: "paragraph",
        text: "Modern AI agents can interact with code editors, browsers, databases, APIs, file systems, terminals, and documentation. This makes them capable of performing real work—not just generating text.",
      },
      {
        type: "heading",
        text: "4. Memory",
      },
      {
        type: "paragraph",
        text: "Unlike traditional chatbots, many AI agents remember previous steps. They know what they’ve completed, what failed, and what still needs attention.",
      },
      {
        type: "heading",
        text: "5. Reflection",
      },
      {
        type: "paragraph",
        text: "An agent can evaluate its own work by asking:",
      },
      {
        type: "list",
        items: [
          "Did the code compile?",
          "Did the tests pass?",
          "Is there a simpler solution?",
          "Should I retry?",
        ],
      },
      {
        type: "paragraph",
        text: "This feedback loop often leads to better results than a single generated response.",
      },
      {
        type: "heading",
        text: "Real-World Examples",
      },
      {
        type: "heading",
        text: "Building a Full-Stack Application",
      },
      {
        type: "paragraph",
        text: "Imagine giving an AI this goal:",
      },
      {
        type: "paragraph",
        strong: true,
        text: "“Build a task management app using Next.js, PostgreSQL, Prisma, and authentication.”",
      },
      {
        type: "paragraph",
        text: "An agent could create the project, install dependencies, design the database, build the UI, generate APIs, configure authentication, write tests, fix build errors, and prepare deployment.",
      },
      {
        type: "heading",
        text: "Bug Fixing",
      },
      {
        type: "paragraph",
        text: "If an application fails to build, an AI agent could read the error logs, search the codebase, identify the root cause, apply a fix, run the project again, and verify that the problem is resolved.",
      },
      {
        type: "heading",
        text: "Documentation",
      },
      {
        type: "paragraph",
        text: "An AI agent can analyze a codebase and generate README files, API documentation, architecture diagrams, and updates for outdated documentation.",
      },
      {
        type: "heading",
        text: "Why Developers Should Care",
      },
      {
        type: "paragraph",
        text: "Agentic AI isn’t about replacing developers. It’s about reducing repetitive work.",
      },
      {
        type: "paragraph",
        text: "Instead of spending hours on setup, configuration, and repetitive coding, developers can focus on architecture, problem-solving, product design, performance, security, and user experience.",
      },
      {
        type: "paragraph",
        text: "The role of developers is shifting from writing every line of code to directing, reviewing, and improving AI-assisted work.",
      },
      {
        type: "heading",
        text: "Benefits of Agentic Workflows",
      },
      {
        type: "list",
        items: [
          "Faster development",
          "Better automation",
          "Reduced repetitive work",
          "Continuous testing",
          "Smarter debugging",
          "Improved productivity",
        ],
      },
      {
        type: "heading",
        text: "Challenges",
      },
      {
        type: "paragraph",
        text: "Agentic AI isn’t perfect. Some common challenges include:",
      },
      {
        type: "list",
        items: [
          "Incorrect assumptions",
          "Hallucinated solutions",
          "Security risks",
          "Poor planning for complex tasks",
          "Higher compute costs",
          "The need for human oversight",
        ],
      },
      {
        type: "paragraph",
        text: "Developers still need to review outputs, validate changes, and make final decisions.",
      },
      {
        type: "heading",
        text: "Popular Tools Powering Agentic AI",
      },
      {
        type: "paragraph",
        text: "Several tools and platforms are bringing agentic workflows into everyday development:",
      },
      {
        type: "list",
        items: [
          "ChatGPT",
          "Claude Code",
          "GitHub Copilot",
          "Cursor",
          "OpenHands",
          "LangGraph",
          "CrewAI",
          "AutoGen",
        ],
      },
      {
        type: "paragraph",
        text: "Each takes a different approach, from autonomous coding assistants to frameworks for building multi-agent systems.",
      },
      {
        type: "heading",
        text: "What’s Next?",
      },
      {
        type: "paragraph",
        text: "We’re moving beyond AI that simply answers questions. The next generation of AI will collaborate with developers, manage complex projects, coordinate multiple specialized agents, learn from feedback, and integrate deeply with development tools.",
      },
      {
        type: "heading",
        text: "Final Thoughts",
      },
      {
        type: "paragraph",
        text: "Agentic AI is changing how software gets built.",
      },
      {
        type: "paragraph",
        strong: true,
        text: "The biggest advantage won’t come from using AI for everything—it will come from knowing which tasks to automate and where human expertise still matters.",
      },
      {
        type: "paragraph",
        text: "The developers who thrive in the coming years will be those who can work with AI, guiding it toward the right outcomes while providing the creativity, critical thinking, and accountability that machines still can’t replace.",
      },
      {
        type: "paragraph",
        strong: true,
        text: "Agentic AI isn’t the end of programming. It’s the beginning of a new way of programming.",
      },
    ],
  },
  {
    slug: "what-i-wish-i-knew-before-learning-react",
    title: "What I Wish I Knew Before Learning React",
    date: "Dec 11, 2026",
    isoDate: "2026-12-11T09:00:00+05:45",
    readTime: "5 min read",
    coverImage: "/blogs/before-react-cover.png",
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
        src: "/blogs/react-learning-path.png",
        alt: "A simple React learning path from JavaScript fundamentals through components, state, effects, and small projects",
        caption: "A simple React learning path: take one step at a time.",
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
