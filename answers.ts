// 1.  Data Collection
// NoSQL
// Optimized for simple primary key reads/writes
// simple get and set at massive scale
// Store one document per opatient
// re-write that document

// 2. Cross-Site Scripting
// User inputs untrusted inputs as exectuable input
// <script>stealCookies()</script> --- bad news

// Mitigtation:
// Don't trust user input
// Sanitize
// Treat input as data instead of code

// 3. Microservices vs Monolith

// Monolith:
// Single deployable application
// API, jobs, frontend,
// Consistent straightforward
// Scale specific jobs - harder
// Big ball of mud

// Microservices:
// many small services
// teams can deploy independently
// different stacks per service

// much more complex
// Data inconssitency

// 4. Python runtime vs Java

// Python:
// Interperted
// Dynamic typing
// errors at runtime
// GIL ginterpreter lock
// One executes one python thread at a time

// Java:
// Compiled to bytecode, runs on the JVM
// Statically typed - checks types at compile time
// catches errors for you before your users do
// Strong multithreading
