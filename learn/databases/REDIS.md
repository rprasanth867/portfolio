## Redis

**Redis** (**RE**mote **DI**ctionary **S**erver) is an ultra-fast, open-source data store.
- In-Memory Storage
- Key-Value Structure
- Rich Data Structures (key-value, lists, sets, sorted sets, hashes, JSON, Streams, etc)
- Optional Persistence
- Schemaless NoSQL data store
- Single threaded event loop
- Built-in replication

**Advantages:**
- Flexibility to store any data
- No migration is required
- Speed because no validation for incoming data
- Eliminate concurrency bugs
- Eliminate lock overhead
- No Context Switching

**Disadvantages:**
- Data inconsistency (store any data)
- App level responsibility (must handle missing field or data format)
- No structural indexing (can't query "all users where age > 30")

**Common use cases:**
- Caching
- Low latency
- Session Management
- Leaderboards & Gaming
- Pub/Sub & Messaging
- Rate limiting
- Event-Driven through streams


### Commands:
**Key management & Utility commands:**
- `EXISTS key` — Checks if a key exists (`1` if yes, `0` if no).
- `DEL key` — Deletes a key and its value.
- `EXPIRE key seconds` — Sets a time-to-live (TTL) on a key in seconds.
- `TTL key` — Returns remaining seconds before a key expires (`-1` if no expiry, `-2` if key doesn't exist).
- `KEYS pattern` — Finds all keys matching a pattern (e.g., `KEYS user:*`). Note: Use `SCAN` in production instead to prevent blocking the server.
- `FLUSHALL` — Deletes all keys across all databases (use with caution!).

**Strings:**
- `SET key value` — Sets the string value of a key.
- `SETEX key seconds value` — Sets a key with an automatic expiration time in one atomic step.
- `GET key` — Retrieves the value of a key.
- `INCR key` — Increments an integer value by 1 (useful for page view counters or rate limiting).
- `INCRBY key amount` — Increments an integer by a specific number.

**Hashes:**
- `HSET key field value` — Sets the value of a specific field inside a hash.
- `HGET key field` — Gets the value of a specific field.
- `HGETALL key` — Gets all field-value pairs stored in the hash.
- `HDEL key field` — Removes a field from a hash.

**Lists:**
- `LPUSH key value` — Prepends one or more values to the left (head) of a list.
- `RPUSH key value` — Appends values to the right (tail) of a list.
- `LPOP key` — Removes and returns the first element on the left.
- `RPOP key` — Removes and returns the last element on the right.
- `LRANGE key start stop` — Retrieves a range of elements (e.g., `LRANGE mylist 0 -1` fetches the full list).

**Sets:**
- `SADD key member` — Adds one or more unique members to a set.
- `SREM key member` — Removes a member from a set.
- `SISMEMBER key member` — Checks if a member exists in the set.
- `SMEMBERS key` — Returns all members in the set.
- `SINTER key1 key2` — Finds the intersection (common items) between two sets.

**Sorted Sets:**
- `ZADD key score member` — Adds a member with a specific score.
- `ZRANGE key start stop [WITHSCORES]` — Gets members sorted low-to-high.
- `ZREVRANGE key start stop [WITHSCORES]` — Gets members sorted high-to-low (ideal for high-score leaderboards).
- `ZINCRBY key increment member` — Increases a member's score by a given amount.

**Diagnostic Commands:**
- `PING`                        # Tests connection (returns "PONG")
- `INFO memory`                 # Shows memory usage and database metrics
- `DBSIZE`                      # Returns total number of keys in current DB
- `SLOWLOG GET 10`              # Shows the top 10 slowest executing queries
- `MONITOR`                     # Streams all incoming commands live (use carefully!)




