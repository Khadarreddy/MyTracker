// LeetCode problem sets per DSA pattern — slug used in https://leetcode.com/problems/{slug}/
const LEETCODE_BY_PATTERN = {
  'two-pointers': {
    easy: [
      { title: 'Valid Palindrome', slug: 'valid-palindrome' },
      { title: 'Merge Sorted Array', slug: 'merge-sorted-array' },
      { title: 'Reverse String', slug: 'reverse-string' },
      { title: 'Two Sum II', slug: 'two-sum-ii-input-array-is-sorted' },
      { title: 'Move Zeroes', slug: 'move-zeroes' },
      { title: 'Remove Duplicates from Sorted Array', slug: 'remove-duplicates-from-sorted-array' },
    ],
    medium: [
      { title: '3Sum', slug: '3sum' },
      { title: 'Container With Most Water', slug: 'container-with-most-water' },
      { title: 'Sort Colors', slug: 'sort-colors' },
    ],
    hard: [
      { title: 'Trapping Rain Water', slug: 'trapping-rain-water' },
    ],
  },
  'sliding-window': {
    easy: [
      { title: 'Maximum Average Subarray I', slug: 'maximum-average-subarray-i' },
      { title: 'Contains Duplicate II', slug: 'contains-duplicate-ii' },
    ],
    medium: [
      { title: 'Longest Substring Without Repeating Characters', slug: 'longest-substring-without-repeating-characters' },
      { title: 'Minimum Size Subarray Sum', slug: 'minimum-size-subarray-sum' },
      { title: 'Fruit Into Baskets', slug: 'fruit-into-baskets' },
      { title: 'Permutation in String', slug: 'permutation-in-string' },
      { title: 'Longest Repeating Character Replacement', slug: 'longest-repeating-character-replacement' },
    ],
    hard: [
      { title: 'Minimum Window Substring', slug: 'minimum-window-substring' },
      { title: 'Sliding Window Maximum', slug: 'sliding-window-maximum' },
    ],
  },
  'prefix-sum': {
    easy: [
      { title: 'Running Sum of 1d Array', slug: 'running-sum-of-1d-array' },
      { title: 'Find Pivot Index', slug: 'find-pivot-index' },
    ],
    medium: [
      { title: 'Subarray Sum Equals K', slug: 'subarray-sum-equals-k' },
      { title: 'Continuous Subarray Sum', slug: 'continuous-subarray-sum' },
      { title: 'Product of Array Except Self', slug: 'product-of-array-except-self' },
    ],
    hard: [
      { title: 'Range Sum Query 2D - Immutable', slug: 'range-sum-query-2d-immutable' },
    ],
  },
  'difference-array': {
    easy: [],
    medium: [
      { title: 'Corporate Flight Bookings', slug: 'corporate-flight-bookings' },
      { title: 'Car Pooling', slug: 'car-pooling' },
    ],
    hard: [
      { title: 'My Calendar III', slug: 'my-calendar-iii' },
    ],
  },
  'hash-map-freq': {
    easy: [
      { title: 'Two Sum', slug: 'two-sum' },
      { title: 'Valid Anagram', slug: 'valid-anagram' },
      { title: 'Ransom Note', slug: 'ransom-note' },
      { title: 'Contains Duplicate', slug: 'contains-duplicate' },
      { title: 'First Unique Character in a String', slug: 'first-unique-character-in-a-string' },
    ],
    medium: [
      { title: 'Group Anagrams', slug: 'group-anagrams' },
      { title: 'Top K Frequent Elements', slug: 'top-k-frequent-elements' },
      { title: 'Longest Consecutive Sequence', slug: 'longest-consecutive-sequence' },
    ],
    hard: [
      { title: 'Substring with Concatenation of All Words', slug: 'substring-with-concatenation-of-all-words' },
    ],
  },
  kadane: {
    easy: [],
    medium: [
      { title: 'Maximum Subarray', slug: 'maximum-subarray' },
      { title: 'Maximum Product Subarray', slug: 'maximum-product-subarray' },
      { title: 'Maximum Sum Circular Subarray', slug: 'maximum-sum-circular-subarray' },
    ],
    hard: [
      { title: 'Best Time to Buy and Sell Stock IV', slug: 'best-time-to-buy-and-sell-stock-iv' },
    ],
  },
  'merge-intervals': {
    easy: [],
    medium: [
      { title: 'Merge Intervals', slug: 'merge-intervals' },
      { title: 'Insert Interval', slug: 'insert-interval' },
      { title: 'Non-overlapping Intervals', slug: 'non-overlapping-intervals' },
    ],
    hard: [
      { title: 'Minimum Number of Arrows to Burst Balloons', slug: 'minimum-number-of-arrows-to-burst-balloons' },
    ],
  },
  'cyclic-sort': {
    easy: [],
    medium: [
      { title: 'Find All Numbers Disappeared in an Array', slug: 'find-all-numbers-disappeared-in-an-array' },
      { title: 'Find the Duplicate Number', slug: 'find-the-duplicate-number' },
      { title: 'First Missing Positive', slug: 'first-missing-positive' },
    ],
    hard: [
      { title: 'Set Mismatch', slug: 'set-mismatch' },
    ],
  },
  'fast-slow-pointers': {
    easy: [
      { title: 'Happy Number', slug: 'happy-number' },
    ],
    medium: [
      { title: 'Linked List Cycle', slug: 'linked-list-cycle' },
      { title: 'Middle of the Linked List', slug: 'middle-of-the-linked-list' },
      { title: 'Palindrome Linked List', slug: 'palindrome-linked-list' },
      { title: 'Find the Duplicate Number', slug: 'find-the-duplicate-number' },
    ],
    hard: [
      { title: 'Linked List Cycle II', slug: 'linked-list-cycle-ii' },
      { title: 'Reorder List', slug: 'reorder-list' },
    ],
  },
  'inplace-reversal': {
    easy: [
      { title: 'Reverse Linked List', slug: 'reverse-linked-list' },
    ],
    medium: [
      { title: 'Reverse Linked List II', slug: 'reverse-linked-list-ii' },
    ],
    hard: [
      { title: 'Reverse Nodes in k-Group', slug: 'reverse-nodes-in-k-group' },
    ],
  },
  'tree-bfs': {
    easy: [
      { title: 'Binary Tree Level Order Traversal', slug: 'binary-tree-level-order-traversal' },
      { title: 'Maximum Depth of Binary Tree', slug: 'maximum-depth-of-binary-tree' },
      { title: 'Average of Levels in Binary Tree', slug: 'average-of-levels-in-binary-tree' },
    ],
    medium: [
      { title: 'Binary Tree Zigzag Level Order Traversal', slug: 'binary-tree-zigzag-level-order-traversal' },
      { title: 'Populating Next Right Pointers in Each Node', slug: 'populating-next-right-pointers-in-each-node' },
    ],
    hard: [
      { title: 'Serialize and Deserialize Binary Tree', slug: 'serialize-and-deserialize-binary-tree' },
    ],
  },
  'tree-dfs': {
    easy: [
      { title: 'Same Tree', slug: 'same-tree' },
      { title: 'Invert Binary Tree', slug: 'invert-binary-tree' },
      { title: 'Symmetric Tree', slug: 'symmetric-tree' },
    ],
    medium: [
      { title: 'Validate Binary Search Tree', slug: 'validate-binary-search-tree' },
      { title: 'Lowest Common Ancestor of a Binary Tree', slug: 'lowest-common-ancestor-of-a-binary-tree' },
      { title: 'Path Sum II', slug: 'path-sum-ii' },
      { title: 'Path Sum', slug: 'path-sum' },
    ],
    hard: [
      { title: 'Binary Tree Maximum Path Sum', slug: 'binary-tree-maximum-path-sum' },
    ],
  },
  'graph-bfs': {
    easy: [],
    medium: [
      { title: 'Number of Islands', slug: 'number-of-islands' },
      { title: 'Rotting Oranges', slug: 'rotting-oranges' },
      { title: 'Word Ladder', slug: 'word-ladder' },
      { title: 'Shortest Path in Binary Matrix', slug: 'shortest-path-in-binary-matrix' },
    ],
    hard: [
      { title: 'Shortest Path in a Grid with Obstacles Elimination', slug: 'shortest-path-in-a-grid-with-obstacles-elimination' },
    ],
  },
  'graph-dfs': {
    easy: [],
    medium: [
      { title: 'Clone Graph', slug: 'clone-graph' },
      { title: 'Pacific Atlantic Water Flow', slug: 'pacific-atlantic-water-flow' },
      { title: 'Course Schedule', slug: 'course-schedule' },
    ],
    hard: [
      { title: 'Longest Increasing Path in a Matrix', slug: 'longest-increasing-path-in-a-matrix' },
    ],
  },
  'topological-sort': {
    easy: [],
    medium: [
      { title: 'Course Schedule II', slug: 'course-schedule-ii' },
      { title: 'Alien Dictionary', slug: 'alien-dictionary' },
    ],
    hard: [
      { title: 'Parallel Courses III', slug: 'parallel-courses-iii' },
    ],
  },
  'union-find': {
    easy: [],
    medium: [
      { title: 'Number of Connected Components in an Undirected Graph', slug: 'number-of-connected-components-in-an-undirected-graph' },
      { title: 'Redundant Connection', slug: 'redundant-connection' },
      { title: 'Accounts Merge', slug: 'accounts-merge' },
    ],
    hard: [
      { title: 'Most Stones Removed with Same Row or Column', slug: 'most-stones-removed-with-same-row-or-column' },
    ],
  },
  trie: {
    easy: [],
    medium: [
      { title: 'Implement Trie (Prefix Tree)', slug: 'implement-trie-prefix-tree' },
      { title: 'Design Add and Search Words Data Structure', slug: 'design-add-and-search-words-data-structure' },
      { title: 'Word Search II', slug: 'word-search-ii' },
    ],
    hard: [
      { title: 'Design Search Autocomplete System', slug: 'design-search-autocomplete-system' },
    ],
  },
  dijkstra: {
    easy: [],
    medium: [
      { title: 'Network Delay Time', slug: 'network-delay-time' },
      { title: 'Cheapest Flights Within K Stops', slug: 'cheapest-flights-within-k-stops' },
    ],
    hard: [
      { title: 'Path with Maximum Probability', slug: 'path-with-maximum-probability' },
    ],
  },
  'bellman-ford': {
    easy: [],
    medium: [],
    hard: [
      { title: 'Cheapest Flights Within K Stops', slug: 'cheapest-flights-within-k-stops' },
      { title: 'Find the City With the Smallest Number of Neighbors', slug: 'find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance' },
    ],
  },
  mst: {
    easy: [],
    medium: [
      { title: 'Min Cost to Connect All Points', slug: 'min-cost-to-connect-all-points' },
    ],
    hard: [
      { title: 'Connecting Cities With Minimum Cost', slug: 'connecting-cities-with-minimum-cost' },
    ],
  },
  'two-heaps': {
    easy: [],
    medium: [
      { title: 'Find Median from Data Stream', slug: 'find-median-from-data-stream' },
      { title: 'Sliding Window Median', slug: 'sliding-window-median' },
    ],
    hard: [
      { title: 'IPO', slug: 'ipo' },
    ],
  },
  'top-k': {
    easy: [],
    medium: [
      { title: 'Kth Largest Element in an Array', slug: 'kth-largest-element-in-an-array' },
      { title: 'Top K Frequent Elements', slug: 'top-k-frequent-elements' },
      { title: 'K Closest Points to Origin', slug: 'k-closest-points-to-origin' },
    ],
    hard: [
      { title: 'Find K Pairs with Smallest Sums', slug: 'find-k-pairs-with-smallest-sums' },
    ],
  },
  'k-way-merge': {
    easy: [],
    medium: [
      { title: 'Merge k Sorted Lists', slug: 'merge-k-sorted-lists' },
      { title: 'Smallest Range Covering Elements from K Lists', slug: 'smallest-range-covering-elements-from-k-lists' },
    ],
    hard: [
      { title: 'Find K Pairs with Smallest Sums', slug: 'find-k-pairs-with-smallest-sums' },
    ],
  },
  'meeting-rooms': {
    easy: [
      { title: 'Meeting Rooms', slug: 'meeting-rooms' },
    ],
    medium: [
      { title: 'Meeting Rooms II', slug: 'meeting-rooms-ii' },
      { title: 'Non-overlapping Intervals', slug: 'non-overlapping-intervals' },
    ],
    hard: [
      { title: 'Employee Free Time', slug: 'employee-free-time' },
    ],
  },
  'modified-binary-search': {
    easy: [
      { title: 'Binary Search', slug: 'binary-search' },
      { title: 'Search Insert Position', slug: 'search-insert-position' },
    ],
    medium: [
      { title: 'Find First and Last Position of Element in Sorted Array', slug: 'find-first-and-last-position-of-element-in-sorted-array' },
      { title: 'Search in Rotated Sorted Array', slug: 'search-in-rotated-sorted-array' },
      { title: 'Koko Eating Bananas', slug: 'koko-eating-bananas' },
    ],
    hard: [
      { title: 'Median of Two Sorted Arrays', slug: 'median-of-two-sorted-arrays' },
    ],
  },
  subsets: {
    easy: [],
    medium: [
      { title: 'Subsets', slug: 'subsets' },
      { title: 'Subsets II', slug: 'subsets-ii' },
      { title: 'Combination Sum', slug: 'combination-sum' },
    ],
    hard: [
      { title: 'Word Search II', slug: 'word-search-ii' },
    ],
  },
  backtracking: {
    easy: [],
    medium: [
      { title: 'Permutations', slug: 'permutations' },
      { title: 'Combination Sum II', slug: 'combination-sum-ii' },
      { title: 'Letter Combinations of a Phone Number', slug: 'letter-combinations-of-a-phone-number' },
      { title: 'Word Search', slug: 'word-search' },
    ],
    hard: [
      { title: 'N-Queens', slug: 'n-queens' },
      { title: 'Sudoku Solver', slug: 'sudoku-solver' },
    ],
  },
  'island-problems': {
    easy: [],
    medium: [
      { title: 'Number of Islands', slug: 'number-of-islands' },
      { title: 'Max Area of Island', slug: 'max-area-of-island' },
      { title: 'Surrounded Regions', slug: 'surrounded-regions' },
    ],
    hard: [
      { title: 'Making A Large Island', slug: 'making-a-large-island' },
    ],
  },
  'dp-general': {
    easy: [
      { title: 'Climbing Stairs', slug: 'climbing-stairs' },
      { title: 'Min Cost Climbing Stairs', slug: 'min-cost-climbing-stairs' },
    ],
    medium: [
      { title: 'House Robber', slug: 'house-robber' },
      { title: 'Decode Ways', slug: 'decode-ways' },
      { title: 'Unique Paths', slug: 'unique-paths' },
    ],
    hard: [
      { title: 'Best Time to Buy and Sell Stock III', slug: 'best-time-to-buy-and-sell-stock-iii' },
    ],
  },
  'knapsack-01': {
    easy: [],
    medium: [
      { title: 'Partition Equal Subset Sum', slug: 'partition-equal-subset-sum' },
      { title: 'Target Sum', slug: 'target-sum' },
    ],
    hard: [
      { title: 'Ones and Zeroes', slug: 'ones-and-zeroes' },
    ],
  },
  'knapsack-unbounded': {
    easy: [],
    medium: [
      { title: 'Coin Change', slug: 'coin-change' },
      { title: 'Coin Change II', slug: 'coin-change-ii' },
    ],
    hard: [
      { title: 'Perfect Squares', slug: 'perfect-squares' },
    ],
  },
  'fibonacci-dp': {
    easy: [
      { title: 'Climbing Stairs', slug: 'climbing-stairs' },
      { title: 'Fibonacci Number', slug: 'fibonacci-number' },
    ],
    medium: [
      { title: 'House Robber', slug: 'house-robber' },
      { title: 'House Robber II', slug: 'house-robber-ii' },
    ],
    hard: [
      { title: 'Delete and Earn', slug: 'delete-and-earn' },
    ],
  },
  'palindromic-subseq': {
    easy: [],
    medium: [
      { title: 'Longest Palindromic Substring', slug: 'longest-palindromic-substring' },
      { title: 'Longest Palindromic Subsequence', slug: 'longest-palindromic-subsequence' },
    ],
    hard: [
      { title: 'Palindrome Partitioning II', slug: 'palindrome-partitioning-ii' },
    ],
  },
  lcs: {
    easy: [],
    medium: [
      { title: 'Longest Common Subsequence', slug: 'longest-common-subsequence' },
      { title: 'Edit Distance', slug: 'edit-distance' },
    ],
    hard: [
      { title: 'Distinct Subsequences', slug: 'distinct-subsequences' },
    ],
  },
  'bitwise-xor': {
    easy: [
      { title: 'Single Number', slug: 'single-number' },
      { title: 'Number of 1 Bits', slug: 'number-of-1-bits' },
      { title: 'Missing Number', slug: 'missing-number' },
    ],
    medium: [
      { title: 'Single Number II', slug: 'single-number-ii' },
      { title: 'Sum of Two Integers', slug: 'sum-of-two-integers' },
      { title: 'Counting Bits', slug: 'counting-bits' },
      { title: 'Reverse Bits', slug: 'reverse-bits' },
    ],
    hard: [
      { title: 'Maximum XOR of Two Numbers in an Array', slug: 'maximum-xor-of-two-numbers-in-an-array' },
    ],
  },
  greedy: {
    easy: [
      { title: 'Assign Cookies', slug: 'assign-cookies' },
      { title: 'Lemonade Change', slug: 'lemonade-change' },
    ],
    medium: [
      { title: 'Jump Game', slug: 'jump-game' },
      { title: 'Gas Station', slug: 'gas-station' },
      { title: 'Task Scheduler', slug: 'task-scheduler' },
    ],
    hard: [
      { title: 'Candy', slug: 'candy' },
    ],
  },
  'monotonic-stack': {
    easy: [],
    medium: [
      { title: 'Daily Temperatures', slug: 'daily-temperatures' },
      { title: 'Next Greater Element II', slug: 'next-greater-element-ii' },
      { title: 'Largest Rectangle in Histogram', slug: 'largest-rectangle-in-histogram' },
    ],
    hard: [
      { title: 'Maximal Rectangle', slug: 'maximal-rectangle' },
    ],
  },
  'stack-parsing': {
    easy: [
      { title: 'Valid Parentheses', slug: 'valid-parentheses' },
      { title: 'Min Stack', slug: 'min-stack' },
    ],
    medium: [
      { title: 'Decode String', slug: 'decode-string' },
      { title: 'Basic Calculator II', slug: 'basic-calculator-ii' },
      { title: 'Daily Temperatures', slug: 'daily-temperatures' },
    ],
    hard: [
      { title: 'Basic Calculator', slug: 'basic-calculator' },
      { title: 'Evaluate Reverse Polish Notation', slug: 'evaluate-reverse-polish-notation' },
    ],
  },
  'matrix-traversal': {
    easy: [
      { title: 'Spiral Matrix', slug: 'spiral-matrix' },
    ],
    medium: [
      { title: 'Rotate Image', slug: 'rotate-image' },
      { title: 'Set Matrix Zeroes', slug: 'set-matrix-zeroes' },
      { title: 'Search a 2D Matrix', slug: 'search-a-2d-matrix' },
      { title: 'Search a 2D Matrix II', slug: 'search-a-2d-matrix-ii' },
    ],
    hard: [
      { title: 'Sudoku Solver', slug: 'sudoku-solver' },
      { title: 'Surrounded Regions', slug: 'surrounded-regions' },
    ],
  },
  'segment-tree': {
    easy: [],
    medium: [
      { title: 'Range Sum Query - Mutable', slug: 'range-sum-query-mutable' },
    ],
    hard: [
      { title: 'Count of Smaller Numbers After Self', slug: 'count-of-smaller-numbers-after-self' },
    ],
  },
  'fenwick-tree': {
    easy: [],
    medium: [
      { title: 'Range Sum Query - Mutable', slug: 'range-sum-query-mutable' },
    ],
    hard: [
      { title: 'Count of Range Sum', slug: 'count-of-range-sum' },
    ],
  },
  'reservoir-sampling': {
    easy: [],
    medium: [
      { title: 'Linked List Random Node', slug: 'linked-list-random-node' },
    ],
    hard: [
      { title: 'Random Pick with Weight', slug: 'random-pick-with-weight' },
    ],
  },
  'lru-cache': {
    easy: [],
    medium: [
      { title: 'LRU Cache', slug: 'lru-cache' },
    ],
    hard: [
      { title: 'LFU Cache', slug: 'lfu-cache' },
    ],
  },
};

function leetcodeUrl(slug) {
  return `https://leetcode.com/problems/${slug}/`;
}

function problemId(patternId, tier, index) {
  return `lc-${patternId}-${tier}-${index}`;
}
