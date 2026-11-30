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


#### React Transition:
- Introduced in react18
- mark certain state updates as non-urgent
- const [isPending, startTransition] = useTransition()
- import { startTransition } from 'react';


#### React server functions:
- Earlier, If a Server Function is passed to an action prop or called from inside an action then it is a Server Action, but not all Server Functions are Server Actions
- Server Functions allow Client Components to call async functions executed on the server.
- It is defined with use server directive
- Framework(ex: NextJs) will automatically create a reference to the Server Function, and pass that reference to the Client Component. When that function is called on the client, React will send a request to the server to execute the function, and return the result
- Authentication and authorization should be done separately
- Response body contains return value and RSC payload to update DOM




