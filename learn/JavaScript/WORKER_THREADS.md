## **Browser Workers**

Browser workers allow JavaScript to execute in separate execution contexts without blocking the main thread.

There are **3 major types of Web Workers** and **4 specialized Worklets**.

### **1. Dedicated Worker**

- Runs in a separate background execution context.
- Used by a single page/script.
- Communicates with the main thread using `postMessage()`.
- Cannot access DOM directly.
- Supports CPU-intensive tasks.

**Use cases:**

- Image processing.
- Large data processing.
- Complex calculations.
- Parsing large JSON files.

```javascript
// Main thread
const worker = new Worker("worker.js");
worker.postMessage("Hello");

worker.onmessage = (e) => console.log(e.data);

// worker.js
self.onmessage = (e) => {
  self.postMessage("Received: " + e.data);
};
```

### **2. Shared Worker**

- Can be shared by multiple tabs, windows or scripts.
- Multiple clients communicate with the same worker.
- Uses `MessagePort` for communication.
- Cannot access DOM directly.

**Use cases:**

- Sharing data between tabs.
- Maintaining a shared WebSocket connection.
- Cross-tab coordination.

```javascript
const worker = new SharedWorker("shared.js");

worker.port.start();
worker.port.postMessage("Hello");

worker.port.onmessage = (e) => console.log(e.data);
```

### **3. Service Worker**

- Acts as a proxy between the application and network.
- Can operate independently of the webpage.
- Can intercept network requests.
- Supports offline functionality.
- Has an event-driven lifecycle.
- Can be terminated by the browser when idle and restarted when needed.
- Requires HTTPS (localhost is an exception).

**Use cases:**

- PWA applications.
- Offline support.
- Caching static assets and API responses.
- Push notifications.
- Background synchronization (browser support varies).

```javascript
// Register
navigator.serviceWorker.register("/sw.js");

// sw.js
self.addEventListener("fetch", (event) => {
  console.log(event.request.url);
});
```

### **4. Worklets**

Worklets are specialized execution contexts designed for specific browser operations.

There are four notable types:

| Type             | Purpose          | Use case                 |
| ---------------- | ---------------- | ------------------------ |
| AudioWorklet     | Audio processing | Real-time audio          |
| PaintWorklet     | CSS painting     | Custom backgrounds       |
| AnimationWorklet | Animations       | Scroll-linked animations |
| LayoutWorklet    | Custom layouts   | Custom CSS layout        |

**Important:** LayoutWorklet is experimental and not widely supported.

### **Quick comparison**

| Feature                    | Dedicated       | Shared            | Service               |
| -------------------------- | --------------- | ----------------- | --------------------- |
| Separate execution context | Yes             | Yes               | Yes                   |
| Shared across tabs         | No              | Yes               | Yes, through clients  |
| DOM access                 | No              | No                | No                    |
| Network interception       | No              | No                | Yes                   |
| Offline support            | No              | No                | Yes                   |
| Communication              | postMessage     | MessagePort       | postMessage / clients |
| Lifecycle                  | Page-controlled | Connected clients | Browser-controlled    |












## Node.js Workers

In Node.js, workers allow JavaScript to execute in separate threads, enabling CPU-intensive tasks to run without blocking the main event loop.

There are **3 important concepts** to understand:

1. Worker Threads
2. Child Processes
3. Cluster Module

### **1. Worker Threads**

True multithreading

- Node.js provides the `worker_threads` module.
- Each worker runs JavaScript in a separate thread.
- Each worker has its own V8 isolate and event loop.
- Workers can communicate using `postMessage()`.
- They can share memory using `SharedArrayBuffer`.
- Best suited for CPU-intensive operations.

**Use cases:**

- Image processing.
- Encryption and hashing.
- Large data processing.
- Complex calculations.

**Example:**

`main.js`

```javascript
const { Worker } = require("worker_threads");

const worker = new Worker("./worker.js");

worker.on("message", (result) => {
  console.log("Result:", result);
});

worker.on("error", console.error);
worker.on("exit", (code) => {
  console.log("Worker exited:", code);
});
```

`worker.js`

```javascript
const { parentPort } = require("worker_threads");

let result = 0;

for (let i = 0; i < 1000000; i++) {
  result += i;
}

parentPort.postMessage(result);
```

**Important:** Worker Threads are useful for CPU-intensive tasks, not necessarily for ordinary asynchronous API calls or database queries.

### **2. Child Processes**

- Node.js provides the `child_process` module.
- Creates separate operating-system processes.
- Each process has its own memory and V8 instance.
- Processes communicate using IPC (Inter-Process Communication), streams or other supported mechanisms.
- Provides better process-level isolation than Worker Threads.

**Use cases:**

- Running shell commands.
- Executing independent scripts.
- Running background jobs.
- Running external programs.

**Important methods:**

| Method       | Purpose                                             |
| ------------ | --------------------------------------------------- |
| `spawn()`    | Starts a process with streaming I/O                 |
| `exec()`     | Executes a command using a shell and buffers output |
| `execFile()` | Executes a file directly without a shell by default |
| `fork()`     | Creates a Node.js child process with IPC support    |

**Example:**

`main.js`

```javascript
const { fork } = require("child_process");

const child = fork("./child.js");

child.send("Hello");

child.on("message", (data) => {
  console.log(data);
});
```

`child.js`

```javascript
process.on("message", (data) => {
  process.send("Received: " + data);
});
```

### **3. Cluster Module**

- Allows you to create multiple Node.js processes.
- Each process runs its own event loop and has its own memory.
- Multiple processes can share a server port through the cluster mechanism.
- Helps utilize multiple CPU cores for handling incoming requests.
- Uses child processes internally.

**Use cases:**

- Scaling HTTP servers.
- Handling high traffic.
- Utilizing multiple CPU cores.

**Example:**

```javascript
const cluster = require("cluster");
const os = require("os");
const http = require("http");

if (cluster.isPrimary) {
  const cpuCount = os.cpus().length;

  for (let i = 0; i < cpuCount; i++) {
    cluster.fork();
  }
} else {
  http.createServer((req, res) => {
    res.end(`Handled by ${process.pid}`);
  }).listen(3000);
}
```

### **4. Libuv Thread Pool**

This is another important Node.js interview concept.

- Node.js uses **libuv**, a C library, to handle asynchronous I/O operations.
- Libuv maintains a thread pool for certain operations.
- Default thread pool size is **4 threads**.
- You can configure it using `UV_THREADPOOL_SIZE`.

**Operations that use the thread pool include:**

- File system operations (`fs`).
- Cryptographic operations (`crypto`).
- DNS lookup (`dns.lookup`).
- Some compression operations (`zlib`).

```javascript
process.env.UV_THREADPOOL_SIZE = 8;
```

**Important distinction:**

- Asynchronous network I/O generally uses the operating system's non-blocking I/O mechanisms, not the libuv thread pool.
- Worker Threads create separate JavaScript execution threads.
- Libuv's thread pool handles certain native operations in the background.

### **Comparison: Node.js concurrency mechanisms**

| Feature         | Worker Threads      | Child Processes   | Cluster            |
| --------------- | ------------------- | ----------------- | ------------------ |
| Execution       | Separate thread     | Separate process  | Multiple processes |
| V8 instance     | Separate isolate    | Separate instance | Separate instance  |
| Memory          | Isolated by default | Isolated          | Isolated           |
| Shared memory   | Yes                 | Not directly      | Not directly       |
| Communication   | Messages            | IPC               | IPC                |
| Primary purpose | CPU-intensive tasks | Process isolation | Server scaling     |

### Node.js Workers

| Feature          | Browser               | Node.js                |
| ---------------- | --------------------- | ---------------------- |
| Dedicated Worker | Yes                   | Worker Thread          |
| Shared Worker    | Yes                   | No direct equivalent   |
| Service Worker   | Yes                   | No built-in equivalent |
| Child Process    | No browser equivalent | Yes                    |
| Cluster          | No                    | Yes                    |
| Worklets         | Yes                   | No direct equivalent   |

