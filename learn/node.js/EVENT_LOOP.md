
## Event Loop
![event loop](../assets/node-event-loop.png)


### Order of queues
- Microtask queue
  - nextTick queue
  - promise queue
- Task queue
  - timer queue
  - i/o poll queue
  - setImmediate (check) queue
  - close queue


**Browser task & microtask rule**
- After finishing one task from any task queue (macrotask queue), the event loop drains the entire microtask queue (including newly queued microtasks) before picking up the next task.
- In node.js, any task is finished from microtask queue and task queue, the event loop drains **nextTick queue** and then **promsie queue**.
- 




