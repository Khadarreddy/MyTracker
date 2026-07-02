// Curated learning resources keyed by topic id: {step-id}-topic-{index}
const BACKEND_RESOURCES = {
  'step-1-topic-0': [
    { title: 'Oracle Java Tutorials — OOP Concepts', url: 'https://docs.oracle.com/javase/tutorial/java/concepts/', type: 'doc' },
    { title: 'Go by Example — Structs & Methods', url: 'https://gobyexample.com/structs', type: 'doc' },
    { title: 'freeCodeCamp OOP in 7 Minutes', url: 'https://www.youtube.com/watch?v=pTB0EiLXUC8', type: 'video' },
    { title: 'Refactoring Guru — OOP Basics', url: 'https://refactoring.guru/object-oriented-programming', type: 'article' },
  ],
  'step-1-topic-1': [
    { title: 'VisuAlgo — Data Structures Visualizations', url: 'https://visualgo.net/en', type: 'doc' },
    { title: 'Big-O Cheat Sheet', url: 'https://www.bigocheatsheet.com/', type: 'article' },
    { title: 'NeetCode — Data Structures Overview', url: 'https://neetcode.io/courses/dsa-for-beginners/0', type: 'course' },
    { title: 'William Fiset — Data Structures Easy to Advanced', url: 'https://www.youtube.com/watch?v=RBSGKlAvoiM', type: 'video' },
  ],
  'step-1-topic-2': [
    { title: 'Java Concurrency in Practice (book overview)', url: 'https://jcip.net/', type: 'book' },
    { title: 'Go Concurrency Patterns (Google I/O)', url: 'https://www.youtube.com/watch?v=f6kdp27TYZs', type: 'video' },
    { title: 'Go by Example — Goroutines & Channels', url: 'https://gobyexample.com/goroutines', type: 'doc' },
    { title: 'Java Virtual Threads Guide (Oracle)', url: 'https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html', type: 'doc' },
  ],
  'step-1-topic-3': [
    { title: 'Java Memory Model Explained', url: 'https://docs.oracle.com/javase/specs/jls/se17/html/jls-17.html', type: 'doc' },
    { title: 'Go Memory Management & GC', url: 'https://go.dev/doc/gc-guide', type: 'doc' },
    { title: 'What Is Memory Management? (IBM)', url: 'https://www.ibm.com/topics/memory-management', type: 'article' },
    { title: 'CS50 — Memory (Stack vs Heap)', url: 'https://www.youtube.com/watch?v=OF3HIA02jU8', type: 'video' },
  ],
  'step-1-topic-4': [
    { title: 'Java Exceptions Tutorial (Oracle)', url: 'https://docs.oracle.com/javase/tutorial/essential/exceptions/', type: 'doc' },
    { title: 'Effective Error Handling in Go', url: 'https://go.dev/blog/error-handling-and-go', type: 'doc' },
    { title: 'Exception Handling Best Practices', url: 'https://www.baeldung.com/java-exceptions', type: 'article' },
  ],
  'step-1-topic-5': [
    { title: 'JUnit 5 User Guide', url: 'https://junit.org/junit5/docs/current/user-guide/', type: 'doc' },
    { title: 'Go Testing Package', url: 'https://go.dev/doc/tutorial/add-a-test', type: 'doc' },
    { title: 'Test-Driven Development Explained', url: 'https://www.youtube.com/watch?v=Jv2uxzhPFl4', type: 'video' },
    { title: 'Martin Fowler — Test Pyramid', url: 'https://martinfowler.com/articles/practical-test-pyramid.html', type: 'article' },
  ],
  'step-1-topic-6': [
    { title: 'Clean Code (summary & principles)', url: 'https://github.com/jnguyen095/clean-code', type: 'book' },
    { title: 'Google Java Style Guide', url: 'https://google.github.io/styleguide/javaguide.html', type: 'doc' },
    { title: 'Effective Go', url: 'https://go.dev/doc/effective_go', type: 'doc' },
    { title: 'Refactoring Guru — Code Smells', url: 'https://refactoring.guru/refactoring/smells', type: 'article' },
  ],

  'step-2-topic-0': [
    { title: 'SQLBolt — Interactive SQL Lessons', url: 'https://sqlbolt.com/', type: 'course' },
    { title: 'Use The Index, Luke — Indexing Guide', url: 'https://use-the-index-luke.com/', type: 'article' },
    { title: 'PostgreSQL Official Documentation', url: 'https://www.postgresql.org/docs/current/', type: 'doc' },
    { title: 'Database Normalization Explained', url: 'https://www.youtube.com/watch?v=GFQaIEYKEk4', type: 'video' },
  ],
  'step-2-topic-1': [
    { title: 'PostgreSQL — Transaction Isolation', url: 'https://www.postgresql.org/docs/current/transaction-iso.html', type: 'doc' },
    { title: 'Use The Index, Luke — SQL Performance', url: 'https://use-the-index-luke.com/sql/where-clause', type: 'article' },
    { title: 'SQL Query Optimization Tips', url: 'https://www.youtube.com/watch?v=BHwzDfnKtSU', type: 'video' },
    { title: 'Explain Analyze Tutorial', url: 'https://www.postgresql.org/docs/current/using-explain.html', type: 'doc' },
  ],
  'step-2-topic-2': [
    { title: 'MongoDB University (free courses)', url: 'https://learn.mongodb.com/', type: 'course' },
    { title: 'AWS — SQL vs NoSQL', url: 'https://aws.amazon.com/nosql/', type: 'article' },
    { title: 'System Design — Database Types', url: 'https://github.com/donnemartin/system-design-primer#database', type: 'doc' },
    { title: 'CAP Theorem Explained', url: 'https://www.youtube.com/watch?v=k-Yaq8AHlFA', type: 'video' },
  ],
  'step-2-topic-3': [
    { title: 'Redis University (free)', url: 'https://university.redis.com/', type: 'course' },
    { title: 'Redis Official Docs — Caching Patterns', url: 'https://redis.io/docs/manual/patterns/', type: 'doc' },
    { title: 'Caching Strategies Explained', url: 'https://aws.amazon.com/caching/best-practices/', type: 'article' },
    { title: 'Rate Limiting with Redis', url: 'https://redis.io/glossary/rate-limiting/', type: 'doc' },
  ],

  'step-3-topic-0': [
    { title: 'MDN — HTTP Overview', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview', type: 'doc' },
    { title: 'REST API Tutorial', url: 'https://restfulapi.net/', type: 'article' },
    { title: 'HTTP Status Codes Reference', url: 'https://httpstatuses.com/', type: 'doc' },
    { title: 'API Design Best Practices (Google)', url: 'https://cloud.google.com/apis/design', type: 'doc' },
  ],
  'step-3-topic-1': [
    { title: 'OWASP Authentication Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html', type: 'doc' },
    { title: 'Auth0 — Identity Basics', url: 'https://auth0.com/learn', type: 'course' },
    { title: 'OAuth 2.0 Simplified', url: 'https://www.oauth.com/', type: 'article' },
    { title: 'RBAC vs ABAC Explained', url: 'https://www.youtube.com/watch?v=Et0Ryd6PDQ8', type: 'video' },
  ],
  'step-3-topic-2': [
    { title: 'JWT.io — Introduction to JWT', url: 'https://jwt.io/introduction', type: 'doc' },
    { title: 'MDN — HTTP Cookies', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies', type: 'doc' },
    { title: 'Session vs JWT — When to Use What', url: 'https://www.youtube.com/watch?v=7QZjEw113EY', type: 'video' },
    { title: 'OWASP Session Management', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html', type: 'doc' },
  ],
  'step-3-topic-3': [
    { title: '12-Factor App — Logs', url: 'https://12factor.net/logs', type: 'article' },
    { title: 'RFC 7807 — Problem Details for HTTP APIs', url: 'https://datatracker.ietf.org/doc/html/rfc7807', type: 'doc' },
    { title: 'Structured Logging Best Practices', url: 'https://www.honeycomb.io/blog/structured-logging-and-your-team', type: 'article' },
    { title: 'Input Validation Guide (OWASP)', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html', type: 'doc' },
  ],

  'step-4-topic-0': [
    { title: 'Apache Kafka Documentation', url: 'https://kafka.apache.org/documentation/', type: 'doc' },
    { title: 'Confluent Kafka Fundamentals (free)', url: 'https://developer.confluent.io/learn-kafka/', type: 'course' },
    { title: 'Event-Driven Architecture Explained', url: 'https://www.youtube.com/watch?v=STKCRSQs-AE', type: 'video' },
    { title: 'Microservices.io — Event-Driven', url: 'https://microservices.io/patterns/data/event-driven-architecture.html', type: 'article' },
  ],
  'step-4-topic-1': [
    { title: 'Kafka Producers & Consumers Guide', url: 'https://kafka.apache.org/documentation/#gettingStarted', type: 'doc' },
    { title: 'Confluent — Partitions & Keys', url: 'https://developer.confluent.io/courses/apache-kafka/partitions/', type: 'course' },
    { title: 'Kafka Internals — Log Segments', url: 'https://www.youtube.com/watch?v=aj9AIOTKVyA', type: 'video' },
  ],
  'step-4-topic-2': [
    { title: 'Kafka Consumer Offsets', url: 'https://kafka.apache.org/documentation/#consumerconfigs', type: 'doc' },
    { title: 'Dead Letter Queues Pattern', url: 'https://aws.amazon.com/what-is/dead-letter-queue/', type: 'article' },
    { title: 'Reliable Messaging with Kafka', url: 'https://www.confluent.io/blog/improving-data-reliability-in-apache-kafka/', type: 'article' },
    { title: 'Idempotent Producers', url: 'https://developer.confluent.io/courses/apache-kafka/idempotent-producer/', type: 'course' },
  ],
  'step-4-topic-3': [
    { title: 'Async Processing Patterns', url: 'https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven', type: 'doc' },
    { title: 'Saga Pattern Explained', url: 'https://microservices.io/patterns/data/saga.html', type: 'article' },
    { title: 'Message Queues vs Event Streams', url: 'https://www.youtube.com/watch?v=O1PgLlXyzFs', type: 'video' },
    { title: 'CQRS Pattern', url: 'https://martinfowler.com/bliki/CQRS.html', type: 'article' },
  ],

  'step-5-topic-0': [
    { title: 'System Design Primer (GitHub)', url: 'https://github.com/donnemartin/system-design-primer', type: 'doc' },
    { title: 'AWS — Load Balancing Overview', url: 'https://aws.amazon.com/elasticloadbalancing/', type: 'doc' },
    { title: 'Caching Strategies (AWS)', url: 'https://aws.amazon.com/caching/best-practices/', type: 'article' },
    { title: 'Gaurav Sen — Load Balancer Explained', url: 'https://www.youtube.com/watch?v=K0TaNdfHJCs', type: 'video' },
  ],
  'step-5-topic-1': [
    { title: 'Rate Limiting Algorithms', url: 'https://konghq.com/blog/engineering/how-to-design-a-scalable-rate-limiting-algorithm', type: 'article' },
    { title: 'Database Sharding Explained', url: 'https://www.youtube.com/watch?v=5faMjKuB9bc', type: 'video' },
    { title: 'Scaling Databases (ByteByteGo)', url: 'https://blog.bytebytego.com/p/database-sharding-explained', type: 'article' },
    { title: 'Redis Rate Limiting', url: 'https://redis.io/docs/latest/develop/use/patterns/rate-limiting/', type: 'doc' },
  ],
  'step-5-topic-2': [
    { title: 'CAP Theorem — Plain English', url: 'https://www.ibm.com/topics/cap-theorem', type: 'article' },
    { title: 'Database Replication Patterns', url: 'https://martinfowler.com/articles/patterns-of-distributed-systems/replication.html', type: 'article' },
    { title: 'Jepsen — Distributed Systems Tests', url: 'https://jepsen.io/analyses', type: 'doc' },
    { title: 'Sharding vs Partitioning', url: 'https://www.youtube.com/watch?v=5faMjKuB9bc', type: 'video' },
  ],
  'step-5-topic-3': [
    { title: 'Microservices.io Patterns', url: 'https://microservices.io/patterns/microservices.html', type: 'article' },
    { title: 'ByteByteGo — System Design Newsletter', url: 'https://blog.bytebytego.com/', type: 'course' },
    { title: 'Designing Data-Intensive Applications (DDIA notes)', url: 'https://github.com/Vonng/ddia', type: 'book' },
    { title: 'Gaurav Sen — Microservices Intro', url: 'https://www.youtube.com/watch?v=rv4Q7N8qvKE', type: 'video' },
  ],

  'step-6-topic-0': [
    { title: 'Pro Git Book (free)', url: 'https://git-scm.com/book/en/v2', type: 'book' },
    { title: 'GitHub Skills — Learn GitHub', url: 'https://skills.github.com/', type: 'course' },
    { title: 'Learn Git Branching (interactive)', url: 'https://learngitbranching.js.org/', type: 'course' },
    { title: 'Git Cheat Sheet', url: 'https://education.github.com/git-cheat-sheet-education.pdf', type: 'doc' },
  ],
  'step-6-topic-1': [
    { title: 'Docker Get Started Guide', url: 'https://docs.docker.com/get-started/', type: 'doc' },
    { title: 'GitHub Actions Documentation', url: 'https://docs.github.com/en/actions', type: 'doc' },
    { title: 'CI/CD Pipeline Explained', url: 'https://www.youtube.com/watch?v=scEDHNR3Vyc', type: 'video' },
    { title: 'The Twelve-Factor App', url: 'https://12factor.net/', type: 'article' },
  ],
  'step-6-topic-2': [
    { title: 'Linux Journey (free)', url: 'https://linuxjourney.com/', type: 'course' },
    { title: 'OverTheWire — Bandit (CLI practice)', url: 'https://overthewire.org/wargames/bandit/', type: 'course' },
    { title: 'Linux Command Line Basics', url: 'https://www.youtube.com/watch?v=Ztq-BVQ8xEE', type: 'video' },
    { title: 'DigitalOcean Linux Tutorials', url: 'https://www.digitalocean.com/community/tutorials?subtype=linux-basics', type: 'article' },
  ],
  'step-6-topic-3': [
    { title: 'AWS Skill Builder (free tier)', url: 'https://skillbuilder.aws/', type: 'course' },
    { title: 'Google Cloud Skills Boost', url: 'https://www.cloudskillsboost.google/', type: 'course' },
    { title: 'AWS Well-Architected Framework', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', type: 'doc' },
    { title: 'Cloud Computing Explained', url: 'https://www.youtube.com/watch?v=M408cP_Dm_c', type: 'video' },
  ],
};

// Project-specific build guides
const PROJECT_RESOURCES = {
  'step-1-project-0': [
    { title: 'URL Shortener System Design', url: 'https://blog.bytebytego.com/p/how-do-url-shorteners-work', type: 'article' },
    { title: 'Build a URL Shortener (Spring Boot)', url: 'https://www.baeldung.com/spring-boot-url-shortener', type: 'article' },
  ],
  'step-1-project-1': [
    { title: 'REST API Design Best Practices', url: 'https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/', type: 'article' },
    { title: 'Library Management API Tutorial', url: 'https://spring.io/guides/gs/rest-service/', type: 'doc' },
  ],
  'step-1-project-2': [
    { title: 'Task Manager API with Go', url: 'https://go.dev/doc/tutorial/web-service-gin', type: 'doc' },
    { title: 'CRUD API Design Patterns', url: 'https://www.freecodecamp.org/news/rest-api-design-best-practices/', type: 'article' },
  ],
  'step-2-project-0': [
    { title: 'E-commerce Database Schema', url: 'https://www.dbdiagram.io/docs', type: 'doc' },
    { title: 'Building E-commerce Backend', url: 'https://www.youtube.com/watch?v=Nu6S5VPD1b0', type: 'video' },
  ],
  'step-2-project-1': [
    { title: 'Inventory Management Patterns', url: 'https://microservices.io/patterns/data/saga.html', type: 'article' },
    { title: 'Optimistic vs Pessimistic Locking', url: 'https://www.baeldung.com/jpa-optimistic-locking', type: 'article' },
  ],
  'step-3-project-0': [
    { title: 'Spring Security — Authentication', url: 'https://spring.io/guides/topicals/spring-security-architecture', type: 'doc' },
    { title: 'JWT Auth Full Tutorial', url: 'https://www.youtube.com/watch?v=7Q-JZGiHRQ4', type: 'video' },
  ],
  'step-3-project-1': [
    { title: 'Blog API with Node/Express', url: 'https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs', type: 'doc' },
    { title: 'RESTful API Design Guide', url: 'https://restfulapi.net/rest-api-design-tutorial-with-example/', type: 'article' },
  ],
  'step-4-project-0': [
    { title: 'Order Processing with Kafka', url: 'https://developer.confluent.io/courses/event-driven-microservices/intro/', type: 'course' },
    { title: 'Event Sourcing Pattern', url: 'https://martinfowler.com/eaaDev/EventSourcing.html', type: 'article' },
  ],
  'step-4-project-1': [
    { title: 'Notification Service Architecture', url: 'https://www.youtube.com/watch?v=Uz_0tRR0Eks', type: 'video' },
    { title: 'Push Notification System Design', url: 'https://blog.bytebytego.com/p/how-do-push-notifications-work', type: 'article' },
  ],
  'step-5-project-0': [
    { title: 'System Design Interview Guide', url: 'https://github.com/donnemartin/system-design-primer', type: 'doc' },
    { title: 'High Scalability — Architecture Posts', url: 'http://highscalability.com/', type: 'article' },
  ],
  'portfolio-0': [{ title: 'URL Shortener — System Design', url: 'https://blog.bytebytego.com/p/how-do-url-shorteners-work', type: 'article' }],
  'portfolio-1': [{ title: 'Auth Service Design', url: 'https://auth0.com/blog/what-is-an-authentication-service/', type: 'article' }],
  'portfolio-2': [{ title: 'E-commerce Backend Architecture', url: 'https://www.youtube.com/watch?v=Nu6S5VPD1b0', type: 'video' }],
  'portfolio-3': [{ title: 'Kafka Notification System', url: 'https://developer.confluent.io/courses/event-driven-microservices/intro/', type: 'course' }],
  'portfolio-4': [{ title: 'Chat System Design (WhatsApp)', url: 'https://www.youtube.com/watch?v=vvhC64hQ_Zk', type: 'video' }],
  'portfolio-5': [{ title: 'Distributed Order Management', url: 'https://microservices.io/patterns/data/saga.html', type: 'article' }],
};

const INTERVIEW_RESOURCES = {
  'interview-0': [{ title: 'NeetCode Roadmap', url: 'https://neetcode.io/roadmap', type: 'course' }, { title: 'LeetCode Patterns', url: 'https://seanprashad.com/leetcode-patterns/', type: 'article' }],
  'interview-1': [{ title: 'SQLBolt', url: 'https://sqlbolt.com/', type: 'course' }, { title: 'LeetCode Database Problems', url: 'https://leetcode.com/problemset/database/', type: 'doc' }],
  'interview-2': [{ title: 'Backend Developer Roadmap', url: 'https://roadmap.sh/backend', type: 'doc' }, { title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'doc' }],
  'interview-3': [{ title: 'Java Concurrency Tutorial', url: 'https://docs.oracle.com/javase/tutorial/essential/concurrency/', type: 'doc' }, { title: 'Go Concurrency Patterns', url: 'https://go.dev/blog/pipelines', type: 'doc' }],
  'interview-4': [{ title: 'Google API Design Guide', url: 'https://cloud.google.com/apis/design', type: 'doc' }, { title: 'REST API Best Practices', url: 'https://stackoverflow.blog/2020/03/02/best-practices-for-rest-api-design/', type: 'article' }],
  'interview-5': [{ title: 'Database Design Tutorial', url: 'https://www.youtube.com/watch?v=GFQaIEYKEk4', type: 'video' }, { title: 'Use The Index, Luke', url: 'https://use-the-index-luke.com/', type: 'article' }],
  'interview-6': [{ title: 'ByteByteGo System Design', url: 'https://bytebytego.com/', type: 'course' }, { title: 'Gaurav Sen YouTube', url: 'https://www.youtube.com/@gkcs', type: 'video' }],
};

function getBackendResources(itemId) {
  return BACKEND_RESOURCES[itemId] || PROJECT_RESOURCES[itemId] || INTERVIEW_RESOURCES[itemId] || [];
}

function resourceTypeLabel(type) {
  const labels = { doc: 'Docs', video: 'Video', course: 'Course', book: 'Book', article: 'Article' };
  return labels[type] || type;
}
