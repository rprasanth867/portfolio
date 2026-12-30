## Backend Scenario Questions
- Walk me through a situation where an application started slowing down under heavy load. How did you isolate whether the bottleneck was in the frontend (e.g., rendering, bundle size), network, application logic, or database query performance?
- Tell me about a major technical decision you made—like choosing between a monolithic vs. microservices architecture, or SQL vs. NoSQL—that you later regretted or had to refactor. What changed, and what did you learn?
- How do you approach refactoring a mission-critical legacy system while continuously shipping new features to users without introducing downtime or regressions?
- How do you debug an intermittent issue that only happens in production, affects a small percentage of users, and cannot be reproduced in your local or staging environments?
- Imagine a scenario where a user submits a form, the API returns a 500 error, but the database shows the record was partially written. Walk me step-by-step through how you would trace and debug this issue across the frontend, API gateway, backend services, and database.
- If a node server or backend process starts experiencing high memory utilization that leads to sudden crashes (OOM), what tools and metrics do you look at to trace the memory leak?
- How do you handle breaking changes in an API when you don't control all client applications or when immediate frontend updates aren't guaranteed?
- How do you handle situations where product stakeholders want to launch a feature quickly, but technical debt or backend architecture constraints make it risky?
- Describe a end-to-end feature you built from scratch. How did you handle datastore design, security/authentication, state management, and continuous integration/deployment (CI/CD)?
- Tell me about a time when a bad deployment or race condition corrupted production data. How did you identify the scope of the corruption, recover the lost or broken data, and update the pipeline to ensure data consistency?
- How do you design a full-stack system to gracefully degrade when a critical third-party service (like a payment gateway, auth provider, or external API) experiences an outage or elevated latency?
- Describe a situation where a service or UI component was failing silently (returning 200 OK or empty states without logging errors). How did you discover it, and how did you update your telemetry/alerting strategy?
- Describe a bug you fought that involved cache invalidation or stale state (e.g., Redis vs. database, browser cache vs. CDN, client-side state manager). How did you track down where the state divergence was happening?
- How do you investigate a production frontend bug that only reproduces on a specific mobile browser or OS version, where standard debugging tools and console logs aren't readily available?
- Can you give an example of a concurrency or race-condition bug you encountered (like double-submitting a transaction or overwriting user data)? How did you reproduce it and fix it on both the frontend and backend?
- Tell me about a security flaw or vulnerability (like SSRF, CSRF, or unexpected authorization bypass) you identified in an existing codebase. How did you patch it without disrupting active users?
- How do you execute a complex database schema migration (e.g., splitting a high-traffic table or altering primary keys) on a live production system with zero downtime?
- If you inherit a large full-stack app with zero monitoring, what are the top 3–4 metrics or logging signals you would implement on day one to understand application health?
- If a Node.js or single-threaded backend service suddenly spikes to 100% CPU usage and stops responding to health checks, how do you figure out which specific function or sync operation is blocking the event loop?
- Tell me about a time a CDN misconfiguration accidentally cached private/user-specific data or served stale JavaScript assets. How did you mitigate the incident in real time and patch the pipeline?
- How do you catch and handle situations where a backend deployment changes response schemas, causing runtime errors on the frontend (e.g., undefined is not a function or broken UI layouts) for users who haven't refreshed their browser?
- Describe a scenario where a high-volume user or bot traffic triggered rate limits on an upstream API your app relies on. How did you implement throttling, caching, or request batching on your side to keep the application functional?
- Tell me about a time a CDN misconfiguration accidentally cached private/user-specific data or served stale JavaScript assets. How did you mitigate the incident in real time and patch the pipeline?





# Question & Answers
## How do you catch and handle situations where a backend deployment changes response schemas, causing runtime errors on the frontend (e.g., `undefined is not a function` or broken UI layouts) for users who haven't refreshed their browser?

- Stale client problem
- Often happens in SPAs
- Error handling at client side
- API versioning & backward compatibility
- Maintain app-version in http header (X-App-Version: 2.4.1)
- Runtime schema validation (Zod / Joi)


## Describe the most complex, hard-to-reproduce bug or incident you’ve encountered across the stack. How did you identify the root cause, and what permanent guardrails did you put in place to prevent it from happening again?

One of the most challenging backend issues I encountered was related to inconsistent data being returned by our APIs because of a synchronization issue between MySQL and Redis.

We had an application where frequently accessed data was cached in Redis to improve API response times. Occasionally, users were seeing outdated information even after the underlying data had been successfully updated in MySQL.

The challenging part was that the issue was intermittent. It didn't happen with every request, and sometimes retrying the API returned the correct data.

**How I investigated it:**

Initially, I checked the API response, database records, and Redis cache independently. I noticed that MySQL contained the latest data, but Redis sometimes continued serving an older version.

I then analyzed the request flow and logs around the update operation. I identified a race condition between database updates and cache updates.

In certain scenarios, multiple requests were updating the same resource almost simultaneously. Because the database update and cache invalidation were not coordinated properly, an older request could overwrite the cache with stale data after a newer update had already completed.

**How I fixed it:**

I addressed the issue by improving the cache invalidation strategy and ensuring that database updates were completed before triggering cache-related operations.

I also reviewed the cache key structure and TTL configuration to avoid unnecessary stale entries.

**Permanent guardrails:**

1. Added structured logging around database updates and cache invalidation to make similar issues easier to investigate.
2. Improved error handling so cache failures would not silently affect data consistency.
3. Introduced a consistent cache invalidation strategy for update operations.
4. Added test cases covering concurrent update scenarios.
5. Reviewed the affected APIs to identify similar caching patterns that could cause the same issue.

**Impact:**

This helped improve data consistency between MySQL and Redis, reduced the chances of stale responses, and made the system easier to debug and maintain.

My biggest takeaway was that fixing the immediate bug is not enough. We also need to identify the underlying architectural weakness and introduce guardrails so that the same category of issue doesn't happen again.



## How do you approach batch processing and long running jobs with retries and idempotency?
- design idempotency keys which are unique
- identify the duplicates with idempotency key
- retry failed jobs
  - if failure is not because of job request, then retry
  - if failure is becuase of request, don't retry
  - keep retry count and max limit for retring
- for long running jobs,
  - break job into smaller steps
  - retry or resume the failed step


## How do you handle observability: logs, metrics and alerting for production support?
- logs
  - what happened
  - where it happended
  - structured logging
  - correlation IDs across request flows per transaction
  - include relevant identifiers (user/service/accound ids etc)
- metrics
  - actionable signals
  - cache hit ratios
  - latency percentiles
  - error rates by endpoints/module
  - message processing durations
  - connection/session health
- alert
  - cross threholds
  - severe failure
  - service down
  - suspecious activity


## How do you define SQL schema
- requirements
- require connection to other tables?
- transactions
- primary key
- foreign keys
- indexing for filters & pagination



## What are the trade-offs of storing files directly in a SQL database versus storing them in object storage like Amazon S3?
Although SQL databases support storing files using BLOB columns, it is generally not recommended for large files.

The main reason is that databases are optimized for structured data, whereas object storage is specifically designed for storing and serving unstructured data.

Storing large files in databases increases storage consumption, I/O operations, backup sizes, and recovery time. It can also affect the performance of normal database queries.

Object storage like Amazon S3 provides better scalability, cost efficiency, independent storage management, and integration with CDNs.

So, in production applications, I generally store actual files in S3 and maintain their metadata and storage references in a SQL database. This allows us to scale file storage and database operations independently




