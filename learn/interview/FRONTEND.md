## How do you build a React application that display large amount of data?
## How do you architect React application?
I would design the frontend using a feature-based architecture with clear separation between UI components, business logic, API services, and state management.
1. **Architecture and folder structure:** I would use a feature-based folder structure so that each module is independently maintainable and scalable.
2. **State management:** I would divide state into three categories
    - **Server state:** Use TanStack Query (React Query) to manage API data, caching, background refetching, and synchronization.
    - **Global client state:**: Use Redux Toolkit or Zustand for shared UI state such as filters, user preferences, and dashboard configuration.
    - **Local state:** Use React's `useState` for component-specific state.
3. **Asynchronous API requests:** Since data comes from multiple REST APIs, I would create a centralized API layer using Axios or Fetch.
4. **Loading and error states:** I would handle these states at both component and page levels. I would also use React Error Boundaries to prevent one component failure from crashing the entire dashboard.
    - **Loading:** Display skeleton loaders instead of blocking the entire dashboard.
    - **Error:** Show meaningful error messages with retry options.
    - **Empty:** Display an appropriate message when no records are available.
    - **Partial failure:** Show successfully loaded sections even if another API fails.
    - **Stale data:** Keep previously fetched data visible while refreshing in the background.
5. **Performance optimization:** Since we are dealing with large datasets, performance is important.
    - **Server-side pagination:** Fetch only the required records instead of loading everything.
    - **Virtualization:** Use libraries like TanStack Virtual or React Window to render only visible table rows.
    - **Debouncing:** Avoid unnecessary API calls when users search or change filters rapidly.
    - **Memoization:** Use React.memo, useMemo, and useCallback where they provide measurable benefits.
    - **Code splitting:** Use React.lazy and dynamic imports to load dashboard modules on demand.
    - **Caching:** Configure appropriate cache and stale-time policies using React Query.
    - **Optimized rendering:** Keep component state localized and avoid unnecessary re-renders.
6. **TypeScript and API contracts:** 
    - I would define TypeScript interfaces for API requests and responses.
    - Maintain consistent data types.
    - Validate API responses at runtime using a library like Zod when necessary.
    - Handle optional and nullable fields safely.
7. **Data security:**
    - Role-based access control.
    - Secure authentication and authorization.
    - Avoid storing sensitive data in local storage.
    - Prevent sensitive information from appearing in logs.
8. **Testing and monitoring:**
    - Unit testing using Jest or Vitest.
    - Component testing using React Testing Library.
    - API integration testing.
    - End-to-end testing using Playwright or Cypress.
    - Monitor API failures and frontend performance using appropriate monitoring tools.




## CORS
CORS (Cross-Origin Resource Sharing) is a browser security mechanism that controls whether a web application running on one origin can access resources from another origin.

CORS is a browser-enforced security mechanism. The server may successfully process a request, but the browser can still prevent frontend JavaScript from reading its response.

```
// Simple request (No preflight)
Frontend
   |
   | GET /users
   |
   v
Backend
   |
   | Access-Control-Allow-Origin
   |
   v
Browser checks CORS headers
   |
   v
JavaScript can access response




// Preflight request
Frontend
   |
   | OPTIONS (Preflight)
   v
Backend
   |
   | CORS permission headers
   v
Browser validates permission
   |
   | If allowed
   v
Actual PUT request
   |
   v
Backend response
```

**Can a browser show a CORS error when the actual issue is not CORS?**
- Yes. A CORS error doesn't always mean the CORS configuration itself is incorrect.
- For example, the backend might return a 500, 401, or 502 response without the required CORS headers.
- In that case, the browser blocks JavaScript from accessing the response and reports a CORS error.
- Similar situations can happen with reverse proxies, redirects, and network failures.
- I would check the Network tab, response headers, HTTP status codes, and backend logs to identify the root cause






## How do you optimise your react application?

- First, I identify performance bottlenecks instead of optimising everything unnecessarily.
- I focus on reducing unnecessary re-renders, optimising component rendering, reducing bundle size, and improving network performance.
- I use the following techniques:

**1. Prevent unnecessary re-renders**

- `React.memo()` – Prevents re-rendering when props haven't changed.
- `useMemo()` – Memoizes expensive calculations.
- `useCallback()` – Memoizes function references.
- Keep state as close as possible to the components that need it.

**2. Optimise component rendering**

- Avoid unnecessary state updates.
- Avoid creating unnecessary objects and functions during rendering when their references matter.
- Use proper keys when rendering lists.
- Split large components into smaller components.

**3. Optimise bundle size**

- Use lazy loading with `React.lazy()` and `Suspense`.
- Implement code splitting using dynamic imports.
- Remove unused dependencies.
- Use tree shaking.
- Analyse bundle size and avoid importing entire libraries unnecessarily.

**4. Optimise large lists**

- Use list virtualization libraries such as `react-window`.
- Render only visible items instead of rendering thousands of elements at once.

**5. Optimise API and network calls**

- Implement debouncing for search inputs.
- Avoid duplicate API calls.
- Cache API responses where appropriate.
- Implement pagination or infinite scrolling.
- Avoid unnecessary API requests.

**6. Optimise assets**

- Compress and resize images.
- Use modern formats such as WebP or AVIF.
- Implement lazy loading for images.
- Use CDN for static assets.







## How do you analyze your react application performance?

I follow a systematic approach to identify performance bottlenecks.

**1. React Developer Tools – Profiler**

- I use React DevTools Profiler to record component rendering.
- Identify which components are rendering.
- Check how frequently components render.
- Analyse the render duration.
- Identify unnecessary re-renders and optimise those components.

**2. Chrome DevTools – Performance tab**

- I record application interactions using the Performance tab.
- Analyse JavaScript execution time.
- Identify long-running tasks.
- Check scripting, rendering, layout and painting time.
- Identify main-thread blocking issues.

**3. Chrome DevTools – Network tab**

- Analyse API response times.
- Identify unnecessary network requests.
- Check resource loading time.
- Identify large JS, CSS and image files.
- Check caching and compression.

**4. Lighthouse**

- I use Lighthouse to analyse overall application performance.
- Check Core Web Vitals.
- Identify performance improvement opportunities.
- Analyse metrics such as LCP, CLS and INP.

**5. Bundle analyser**

- I use tools like `webpack-bundle-analyzer` to analyse bundle size.
- Identify large dependencies.
- Find duplicate packages.
- Identify opportunities for code splitting and tree shaking.


