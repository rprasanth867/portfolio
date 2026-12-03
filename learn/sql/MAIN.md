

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










