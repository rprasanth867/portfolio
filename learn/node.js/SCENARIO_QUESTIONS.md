## What happens internally and what problems it produces and how to tackle them?
```javascript
async function processUsers(users) {
  users.forEach(async(user) => {
    await sendMail(user);
  })

  console.log("All users processed");
}

processUsers(userList);
```

**Call stack execution:**
1. Call processUsers(userList).
2. Execute users.forEach().
3. Invoke callback for User 1.
4. Invoke callback for User 2.
5. Invoke callback for User 3.
6. forEach() returns.
7. Execute console.log().
8. processUsers() finishes and returns its Promise.

**Problems:**
- Cannot wait for all asynchronous operations
  - forEach doesn't wait to finish its callback promises
  - but print "All users processed"
- Error handling becomes difficult
  - if sendMail fails, forEach ignores that promise
- Uncontrolled concurrency
  - Imagine there are 10,000 users
  - Too many simultaneous network requests
  - SMTP or API rate-limit errors
  - Increased memory consumption
  - Connection pool exhaustion
  - Server overload.

**Solutions:**
- `Promise.all()` – Parallel execution
- `for...of` – Sequential execution
- `Promise.allSettled()` – Wait for every operation
- For bulk number of users, batch processing and `Promise.allSettled()` is good approach








