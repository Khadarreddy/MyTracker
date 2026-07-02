const ROADMAPS = {
  backend: {
    id: 'backend',
    title: 'Backend Engineering Roadmap 2026',
    subtitle: 'A structured roadmap for aspiring backend engineers',
    color: '#6366f1',
    advice: 'Learn in sequence. Build projects. Read documentation. Focus on fundamentals before advanced architecture. Consistency beats intensity.',
    howToUse: 'Focus on learning in order. Do not jump directly into microservices, Kubernetes, or advanced system design before mastering fundamentals. Build projects after every major section.',
    steps: [
      {
        id: 'step-1',
        title: 'Step 1: Master One Backend Language',
        description: 'Recommended: Java or Go.',
        topics: [
          'OOP fundamentals',
          'Data structures',
          'Concurrency & multithreading',
          'Memory management',
          'Exception handling',
          'Testing practices',
          'Clean code practices',
        ],
        projects: ['URL Shortener', 'Library Management API', 'Task Manager API'],
      },
      {
        id: 'step-2',
        title: 'Step 2: Databases & Caching',
        description: 'Master data persistence and performance.',
        topics: [
          'SQL deeply: indexing, joins, normalization',
          'Transactions & query optimization',
          'NoSQL databases and tradeoffs',
          'Redis for caching, sessions, rate limiting',
        ],
        projects: ['E-commerce backend', 'Inventory service'],
      },
      {
        id: 'step-3',
        title: 'Step 3: APIs & Backend Fundamentals',
        description: 'Build production-ready HTTP services.',
        topics: [
          'HTTP & REST APIs',
          'Authentication & authorization',
          'JWT, cookies, request lifecycle',
          'Validation, logging, error handling',
        ],
        projects: ['Authentication service', 'Blogging platform API'],
      },
      {
        id: 'step-4',
        title: 'Step 4: Event-Driven Architecture',
        description: 'Stop making everything synchronous.',
        topics: [
          'Message brokers (Kafka)',
          'Producers, consumers, partitions',
          'Offsets, retries, dead-letter queues',
          'Asynchronous processing',
        ],
        projects: ['Order processing system', 'Notification service'],
      },
      {
        id: 'step-5',
        title: 'Step 5: System Design',
        description: 'Design systems that scale.',
        topics: [
          'Load balancing & caching strategies',
          'Rate limiting & database scaling',
          'Replication, sharding, CAP theorem',
          'Consistency models & microservices basics',
        ],
        projects: ['Study how large systems handle millions of requests'],
      },
      {
        id: 'step-6',
        title: 'Step 6: DevOps & Cloud Basics',
        description: 'Ship and operate your code.',
        topics: [
          'Git & GitHub',
          'Docker & CI/CD basics',
          'Linux fundamentals',
          'Cloud services (AWS or GCP)',
        ],
        projects: [],
      },
    ],
    portfolio: [
      'URL Shortener',
      'Authentication Service',
      'E-commerce Backend',
      'Real-Time Notification System using Kafka',
      'Scalable Chat Backend',
      'Distributed Order Management System',
    ],
    interviewPrep: [
      'Data Structures & Algorithms',
      'SQL',
      'Backend fundamentals',
      'Concurrency',
      'API design',
      'Database design',
      'System design discussions',
    ],
  },

  dsa: {
    id: 'dsa',
    title: '40+ DSA Patterns',
    subtitle: 'Patterns that cover 99% of interview questions',
    color: '#10b981',
    advice: 'Master one pattern at a time. Solve 3–5 problems per pattern before moving on. Revisit weak patterns weekly.',
    howToUse: 'Work through patterns in order of frequency in interviews. Track each problem you solve and note which pattern it uses.',
    categories: [
      {
        id: 'arrays-strings',
        name: 'Arrays & Strings',
        patterns: [
          { id: 'two-pointers', name: 'Two Pointers', difficulty: 'Easy' },
          { id: 'sliding-window', name: 'Sliding Window', difficulty: 'Medium' },
          { id: 'prefix-sum', name: 'Prefix Sum', difficulty: 'Easy' },
          { id: 'difference-array', name: 'Difference Array', difficulty: 'Medium' },
          { id: 'hash-map-freq', name: 'Hash Map / Frequency Counter', difficulty: 'Easy' },
          { id: 'kadane', name: "Kadane's Algorithm", difficulty: 'Medium' },
          { id: 'merge-intervals', name: 'Merge Intervals', difficulty: 'Medium' },
          { id: 'cyclic-sort', name: 'Cyclic Sort', difficulty: 'Medium' },
        ],
      },
      {
        id: 'linked-lists',
        name: 'Linked Lists',
        patterns: [
          { id: 'fast-slow-pointers', name: 'Fast & Slow Pointers', difficulty: 'Medium' },
          { id: 'inplace-reversal', name: 'In-place Reversal of Linked List', difficulty: 'Medium' },
        ],
      },
      {
        id: 'trees',
        name: 'Trees & Graphs',
        patterns: [
          { id: 'tree-bfs', name: 'Tree BFS', difficulty: 'Easy' },
          { id: 'tree-dfs', name: 'Tree DFS', difficulty: 'Easy' },
          { id: 'graph-bfs', name: 'BFS', difficulty: 'Medium' },
          { id: 'graph-dfs', name: 'DFS', difficulty: 'Medium' },
          { id: 'topological-sort', name: 'Topological Sort', difficulty: 'Medium' },
          { id: 'union-find', name: 'Union-Find', difficulty: 'Medium' },
          { id: 'trie', name: 'Trie', difficulty: 'Medium' },
          { id: 'dijkstra', name: "Dijkstra's Algorithm", difficulty: 'Hard' },
          { id: 'bellman-ford', name: 'Bellman-Ford', difficulty: 'Hard' },
          { id: 'mst', name: 'Minimum Spanning Tree', difficulty: 'Hard' },
        ],
      },
      {
        id: 'heaps',
        name: 'Heaps & Priority Queues',
        patterns: [
          { id: 'two-heaps', name: 'Heap / Priority Queue', difficulty: 'Medium' },
          { id: 'top-k', name: 'Top K Elements', difficulty: 'Medium' },
          { id: 'k-way-merge', name: 'K-way Merge', difficulty: 'Hard' },
          { id: 'meeting-rooms', name: 'Merge Intervals', difficulty: 'Medium' },
        ],
      },
      {
        id: 'search',
        name: 'Search & Sort',
        patterns: [
          { id: 'modified-binary-search', name: 'Binary Search on Answer', difficulty: 'Medium' },
        ],
      },
      {
        id: 'backtracking',
        name: 'Backtracking & Recursion',
        patterns: [
          { id: 'subsets', name: 'Subsets', difficulty: 'Medium' },
          { id: 'backtracking', name: 'Backtracking', difficulty: 'Medium' },
          { id: 'island-problems', name: 'Island Problems (Grid DFS/BFS)', difficulty: 'Medium' },
        ],
      },
      {
        id: 'dp',
        name: 'Dynamic Programming',
        patterns: [
          { id: 'dp-general', name: 'Dynamic Programming (General)', difficulty: 'Hard' },
          { id: 'knapsack-01', name: '0/1 Knapsack', difficulty: 'Hard' },
          { id: 'knapsack-unbounded', name: 'Unbounded Knapsack', difficulty: 'Hard' },
          { id: 'fibonacci-dp', name: 'Fibonacci Numbers (DP)', difficulty: 'Medium' },
          { id: 'palindromic-subseq', name: 'Palindromic Subsequence', difficulty: 'Hard' },
          { id: 'lcs', name: 'Longest Common Subsequence', difficulty: 'Hard' },
        ],
      },
      {
        id: 'misc',
        name: 'Other Important Patterns',
        patterns: [
          { id: 'bitwise-xor', name: 'Bitwise XOR', difficulty: 'Medium' },
          { id: 'greedy', name: 'Greedy', difficulty: 'Medium' },
          { id: 'monotonic-stack', name: 'Monotonic Stack', difficulty: 'Medium' },
          { id: 'stack-parsing', name: 'Stack-based Parsing', difficulty: 'Medium' },
          { id: 'matrix-traversal', name: 'Matrix Traversal', difficulty: 'Medium' },
          { id: 'segment-tree', name: 'Segment Tree', difficulty: 'Hard' },
          { id: 'fenwick-tree', name: 'Binary Indexed Tree (Fenwick)', difficulty: 'Hard' },
          { id: 'reservoir-sampling', name: 'Reservoir Sampling', difficulty: 'Hard' },
          { id: 'lru-cache', name: 'LRU Cache', difficulty: 'Hard' },
        ],
      },
    ],
  },
};

function getAllItemIds() {
  const ids = [];
  const backend = ROADMAPS.backend;

  backend.steps.forEach((step) => {
    step.topics.forEach((_, i) => ids.push(`${step.id}-topic-${i}`));
    step.projects.forEach((_, i) => ids.push(`${step.id}-project-${i}`));
  });
  backend.portfolio.forEach((_, i) => ids.push(`portfolio-${i}`));
  backend.interviewPrep.forEach((_, i) => ids.push(`interview-${i}`));

  ROADMAPS.dsa.categories.forEach((cat) => {
    cat.patterns.forEach((p) => ids.push(`dsa-${p.id}`));
  });

  return ids;
}
