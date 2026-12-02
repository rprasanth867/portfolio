# React

* Components
* Hooks
  * https://react.dev/reference/react/hooks
* Component life cycle (Class components)
  * https://legacy.reactjs.org/docs/react-component.html
* JSX
* Props
* State
* Synthetic events
* Key prop
* Controlled/Uncontrolled components
* HOC
* React.lazy
* React Portals
* Testing Frameworks
  * Jest
  * Jasmine


### React Transition:
- Introduced in react18
- mark certain state updates as non-urgent
- const [isPending, startTransition] = useTransition()
- import { startTransition } from 'react';


### React server functions:
- Earlier, If a Server Function is passed to an action prop or called from inside an action then it is a Server Action, but not all Server Functions are Server Actions
- Server Functions allow Client Components to call async functions executed on the server.
- It is defined with use server directive
- Framework(ex: NextJs) will automatically create a reference to the Server Function, and pass that reference to the Client Component. When that function is called on the client, React will send a request to the server to execute the function, and return the result
- Authentication and authorization should be done separately
- Response body contains return value and RSC payload to update DOM



### Memory Leaks in React
A memory leak in React occurs when a component continues to hold references to memory that it no longer needs, even after that memory should have been released.

**In simple terms:**
Your application uses memory for different operations. When a component is removed from the screen, its unnecessary resources should be cleaned up. If they are not cleaned up, they may continue consuming memory.

**Over time, this can cause:**
- Increased memory consumption.
- Slow application performance.
- Unnecessary background operations.
- Unexpected state updates.
- Browser tab crashes in severe cases.

**Common causes include:**
1. Uncleaned setInterval and setTimeout.
2. Unremoved event listeners.
3. Uncancelled API requests.
4. Unclosed WebSocket connections.
5. Subscriptions that are not unsubscribed.
6. References to DOM elements or objects that are no longer needed.



### Stale memory (stale data / stale closure)
Stale data means your code uses an older value instead of the latest updated value.

In React, this commonly happens because of JavaScript closures.
```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      console.log(count); // It references to state data. It always prints `0`.
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <button onClick={() => setCount(count + 1)}>
      Increment
    </button>
  );
}
```






