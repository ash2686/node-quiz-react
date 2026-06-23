// src/quizData.js

export const quizQuestions = [
  {
    question: "What is Node.js?",
    options: [
      "A programming language",
      "A runtime environment for JavaScript",
      "A web browser",
      "A relational database"
    ],
    answer: "A runtime environment for JavaScript"
  },
  {
    question: "Which engine does Node.js use to execute JavaScript?",
    options: ["SpiderMonkey", "V8", "Chakra", "JavaScriptCore"],
    answer: "V8"
  },
  {
    question: "Which of the following is NOT a core module in Node.js?",
    options: ["http", "fs", "express", "path"],
    answer: "express"
  },
  {
    question: "What does the 'fs' module in Node.js handle?",
    options: [
      "File system operations",
      "Frontend styling",
      "Server creation",
      "Database queries"
    ],
    answer: "File system operations"
  },
  {
    question: "Which method is used to include modules in Node.js?",
    options: ["import()", "require()", "include()", "use()"],
    answer: "require()"
  },
  {
    question: "Which of the following is true about Node.js?",
    options: [
      "It is single-threaded and asynchronous",
      "It is multi-threaded and synchronous",
      "It only runs in browsers",
      "It cannot handle I/O operations"
    ],
    answer: "It is single-threaded and asynchronous"
  },
  {
    question: "What does 'npm' stand for?",
    options: [
      "Node Package Manager",
      "New Programming Method",
      "Node Program Manager",
      "Network Package Manager"
    ],
    answer: "Node Package Manager"
  },
  {
    question: "Which command initializes a new Node.js project?",
    options: ["node init", "npm init", "npm start", "node start"],
    answer: "npm init"
  },
  {
    question: "What is the default scope in Node.js for variables?",
    options: ["Global", "Module", "Block", "Function"],
    answer: "Module"
  },
  {
    question: "Which object is used to handle events in Node.js?",
    options: ["EventEmitter", "EventHandler", "EventLoop", "EventDispatcher"],
    answer: "EventEmitter"
  },
  {
    question: "Which statement about the event loop in Node.js is correct?",
    options: [
      "It blocks execution until tasks finish",
      "It allows non-blocking I/O operations",
      "It runs only once during app start",
      "It is not part of Node.js"
    ],
    answer: "It allows non-blocking I/O operations"
  },
  {
    question: "Which method is used to create a server in Node.js?",
    options: [
      "http.createServer()",
      "fs.createServer()",
      "server.create()",
      "net.startServer()"
    ],
    answer: "http.createServer()"
  },
  {
    question: "Which keyword is used to make asynchronous code easier to read in Node.js?",
    options: ["await", "sync", "pause", "stop"],
    answer: "await"
  },
  {
    question: "Which module is commonly used for building web applications in Node.js?",
    options: ["React", "Django", "Express", "Laravel"],
    answer: "Express"
  },
  {
    question: "Which file is typically used to define a Node.js project’s dependencies?",
    options: ["package.json", "node.config", "index.js", "dependencies.js"],
    answer: "package.json"
  }
];
