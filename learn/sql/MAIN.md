

## Indexing
- Indexing in SQL is a database optimization technique that uses separate data structures (most commonly B-trees) to speed up data retrieval without scanning every row in a table.
- Similar to a book's index, an SQL index maps indexed column values to the location of their corresponding rows so queries can jump directly to matching records
- **Common query boosts:** Indexes speed up `SELECT` lookups, `WHERE` filters, `JOIN` conditions, `ORDER BY` sorting, and `GROUP BY` operations
- **Trade-offs:** Indexes consume extra disk space and slow down write operations (`INSERT`, `UPDATE`, `DELETE`) because the index must also be updated whenever table data changes

**Clustered** and **non-clustered** indexes differ in how they store and organize table data: a clustered index defines the physical sort order of the actual rows in a table, whereas a non-clustered index creates a separate structure containing sorted key values and pointers back to those rows.

| Feature | Clustered Index | Non-Clustered Index |
|---|---|---|
| Data Storage | Stores the actual data rows directly in the leaf nodes of the index. | Stores only the indexed column values and a pointer (row locator) to the actual row. |
| Limit per Table | One per table (rows can only be physically sorted in one order). | Multiple per table (up to 999 in SQL Server, for example). |
| Lookup Speed | Faster for range queries (`BETWEEN`, `>`, `<`) and retrieving full rows, as no extra lookup step is needed. | Slightly slower for full-row lookups because it must follow the pointer back to the main table (key/RID lookup). |
| Storage Space | Requires minimal extra disk space because it organizes the table itself. | Requires additional disk space for each separate index structure. |
| Default Creation | Usually created automatically when you define a `PRIMARY KEY` (in databases like SQL Server and MySQL InnoDB). | Usually created automatically for `UNIQUE` constraints or manually via `CREATE INDEX`. |

### Composite Indexing
A composite index is an index created on two or more columns of a database table to improve query performance when searching or filtering using multiple columns.
```sql
CREATE INDEX idx_department_city
ON employees(department, city);
```

It follows **the leftmost prefix rule** in **MySQL**
For an index on (department, city), the useful prefixes are:
- department
- department, city



## ACID
**ACID stands for Atomicity, Consistency, Isolation, and Durability**. These four properties define how reliable database transactions process data despite errors, crashes, or concurrent access.
- **Atomicity:** A transaction is all-or-nothing. If any part fails, the entire transaction rolls back so no partial changes remain.
- **Consistency:** A transaction moves the database from one valid state to another. All rules, constraints, and triggers stay intact before and after execution.
- **Isolation:** Concurrent transactions run independently without interfering with one another. Intermediate changes stay hidden until committed.
- **Durability:** Once a transaction commits, its changes persist permanently—even after a power loss or system crash—typically via write-ahead logs and non-volatile storage.



## Database pooling
- A database connection pool is a collection of reusable database connections maintained by an application.
- Instead of creating a new database connection for every API request, the application reuses existing connections from the pool.
- This improves performance and reduces the overhead of repeatedly establishing database connections.

**Without connection pooling:**
- Each request may create a new database connection.
- Creating connections repeatedly takes time and resources.
- Too many connections can overload the database.
- Database performance may decrease.

**With connection pooling:**
- The application maintains a fixed number of database connections.
- Requests borrow available connections from the pool.
- After executing queries, connections are returned to the pool.
- Other requests can reuse them.



## Pagination
**Offset Pagination**
```sql
SELECT *
FROM employees
ORDER BY id
LIMIT 10 OFFSET 0;
```
**Cursor-Based Pagination**
```sql
SELECT id, name
FROM employees
WHERE id > 10  -- 10 is cursor
ORDER BY id
LIMIT 10;
```
| Feature | Offset Pagination | Cursor-Based Pagination |
|---|---|---|
| Implementation | Uses `LIMIT` and `OFFSET`. | Uses a cursor value. |
| Complexity | Simple to implement. | Slightly more complex. |
| Suitable For | Small/medium datasets. | Large datasets. |
| Performance | Large offsets can be slow. | Avoids large offset scans. |
| Navigation | Supports jumping to a specific page. | Usually navigates sequentially. |






