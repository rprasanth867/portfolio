## Resources
- How Databases work -- [Youtube](https://youtu.be/bB7YAWPiJR4?si=kqWL9MXIYm4SpxkO)



## DBMS vs RDBMS
DBMS (Database Management System) and RDBMS (Relational Database Management System) are software systems used to store, manage, retrieve, and manipulate data.

| Feature | DBMS | RDBMS |
|---|---|---|
| Full form | Database Management System | Relational Database Management System |
| Data storage | Different structures | Tables |
| Relationships | Not necessarily supported | Supported between tables |
| Primary key | Not mandatory | Used to uniquely identify records |
| Foreign key | Not necessarily supported | Supported |
| Data integrity | Depends on the system | Enforced through constraints |
| Normalization | Not necessarily supported | Supports normalization |
| Scalability | Depends on implementation | Depends on implementation |
| Examples | Hierarchical DBMS, XML DB | MySQL, PostgreSQL, Oracle |


## Primary key vs Foreign key
| Feature | Primary Key | Foreign Key |
|---|---|---|
| Purpose | Uniquely identifies records | Establishes relationships |
| Uniqueness | Must be unique | Duplicates allowed |
| NULL values | Not allowed | Allowed unless restricted |
| Number per table | One primary key constraint | Multiple foreign key constraints |
| References | Does not need to reference another table | References a candidate key |
| Main purpose | Entity identification | Referential integrity |


## Constraints & their types
- SQL constraints are rules applied to table columns to control the type of data that can be inserted, updated, or deleted.
- We use constraints to maintain data integrity, accuracy, and consistency in a database.

**Types**
  - NOT NULL
  - UNIQUE
  - PRIMARY KEY
  - FOREIGN KEY
  - CHECK
  - DEFAULT


## SQL commands
| Category | Full Form | Main Commands |
|---|---|---|
| DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE, RENAME |
| DML | Data Manipulation Language | INSERT, UPDATE, DELETE |
| DQL | Data Query Language | SELECT |
| DCL | Data Control Language | GRANT, REVOKE |
| TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT |


## Aggregate functions
- Aggregate functions in SQL are used to perform calculations on multiple rows and return a single result.
- They are commonly used with GROUP BY to calculate results for each group of records.

**Common Aggregate Functions**
- COUNT()
- SUM()
- AVG()
- MAX()
- MIN()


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



## Normalization & its types
- Normalization is the process of organizing data in database tables to reduce data redundancy and improve data integrity.
- In simple terms, we divide large tables into smaller, related tables and establish relationships between them using primary keys and foreign keys.

**Types**
- 1NF
- 2NF
- 3NF
- BCNF
- 4NF
- 5NF


## Views
- A View in SQL is a virtual table created using a SELECT query. It displays data from one or more existing tables without necessarily storing the actual data separately.
- In simple terms, instead of writing the same complex SQL query repeatedly, we can create a view and reuse it whenever required.

**Advantages**
- Reusability
- Security
- Simplicity
- Maintainability

**Limitations**
- Don't store actual data
- Complex views may have performance overhead
- Views depend on their underlying tables
- Views do not automatically improve query performance


## Triggers
- A Trigger in SQL is a database object that automatically executes a predefined set of SQL statements when a specific event occurs on a table.
- In simple terms, a trigger allows us to execute database logic automatically when someone performs an INSERT, UPDATE, or DELETE operation.

| Trigger | When it executes |
|---|---|
| BEFORE INSERT | Before inserting a record |
| AFTER INSERT | After inserting a record |
| BEFORE UPDATE | Before updating a record |
| AFTER UPDATE | After updating a record |
| BEFORE DELETE | Before deleting a record |
| AFTER DELETE | After deleting a record |

| Keyword | Meaning | Available in |
|---|---|---|
| NEW | Represents the new row values | INSERT, UPDATE |
| OLD | Represents the existing row values | UPDATE, DELETE |

```sql
CREATE TRIGGER after_employee_delete
AFTER DELETE ON Employees
FOR EACH ROW
BEGIN
    INSERT INTO Employee_Audit (
        employee_id,
        action
    )
    VALUES (
        OLD.employee_id,
        'DELETE'
    );
END;
```















