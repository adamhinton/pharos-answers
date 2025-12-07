// 1.  Data Collection
// NoSql db:
// Optimized for simple primary-key reads/writes at scale
// Relational/normalized schemas are more expensive to sclae
// Great for simple get and set at massive scale
// Might store one document per patient and just re-write that doc

// 2. Cross-Site Scripting
// Untrusted input ends up at executable JS in the browser
// <script>stealCookies()<script>

// Mitigation:
// don't trust user input
// Sanitization
// Treat input as data instead of code


// 3. Microservices vs Monolith

// Monolith:
    // Single deployable application 
        // API, jobs, frontend
        // Consistent, straightforward
        // One source of truth
        // Cons:
        // Harder to scale specific jobs
        // Big ball of mud if not kept clean

// Microservices:
    // Many small services, each with one job and context
    // pros:
        // Teams can deploy independently
        // Scale different roles independently
        // Can use different stacks per service
    // Cons:
        // Much more complexity
        // Data consistency issues
        // Ops overhead: infra, CI/CD, observability

// 5. Python runtime vs Java

// Python:
    // Interpreted
    // Dynamic typing - errors at runtime
    // GIL - global interpreter lock
        // Only one thread executes python at a time

// Java:
    // Compiled to bytecode, run on the JVM
    // Statcally typed - check at compile time
    // Strong multi-threading

// 6. asyncio vs Threading
