# Most common questions
## React Native projects (Enterprise, Personal)

## What challenges you faced while

### Building react native app (feature specific)

### Building react native app (version compatability)

### Integrating with other application

### Publishing to PlayStore & AppStore



## Performance improvements

### Unnecessary re-renders
- Used `useCallback`, `useMemo` and `React.memo`


## Network reconnection

### How to store data in app and resume when internet is up

## PlayStore & AppStore publish

### Downloads






---
---

# FAANG Interview Questions

For Tier 1 and Tier 2 companies (such as FAANG/MAMAA, top product startups, and global fintech/e-commerce giants), React Native interviews go far beyond basic syntax or standard hooks. Interviewers focus heavily on internals (architecture, JSI, Fabric), performance profiling, native bridge communications, and system design.

## 1. Architecture & Internals (The Bridge, JSI, and Fabric)
Tier 1 companies expect you to understand how React Native works under the hood, especially regarding the recent architectural rewrites.

Explain the old React Native Bridge architecture and its bottlenecks.

What they look for: Understanding that the JS thread and Native (UI/Main) thread communicated asynchronously via a serialized JSON queue over a "Bridge", causing performance lag, latency, and blocking during heavy data parsing.

What is JSI (JavaScript Interface), and how does it change React Native?

What they look for: JSI allows JavaScript to hold references to C++ host objects and invoke methods directly without serialization over a bridge. This enables synchronous execution and drastically reduces overhead.

What is Fabric and Concurrent React?

What they look for: Fabric is the new rendering system. Explain how it moves away from the old shadow tree model to a C++ based shared core, enabling priority-based rendering, smoother animations, and synchronous layout measurements.

What is TurboModules?

What they look for: Unlike legacy native modules that initialized all native modules at app startup (slowing down boot time), TurboModules use JSI to lazy-load modules only when they are requested.

## 2. Performance Optimization & Troubleshooting
At a senior level, you must be able to diagnose and fix performance bottlenecks in production apps.

How would you debug and fix an app suffering from dropped frames (jank) during scroll gestures?

What they look for: Mentioning tools like the React Native Performance Monitor, Flipper/Flipper alternatives, React DevTools (Profiler), and identifying whether the bottleneck is on the JS thread (heavy computations) or UI thread (expensive layout passes).

How do you optimize a FlatList rendering thousands of complex items?

What they look for:

Proper implementation of getItemLayout (if item heights are fixed).

Using keyExtractor correctly (avoiding inline functions or array indices).

Optimizing props with React.memo and useCallback.

Tuning props like windowSize, maxToRenderPerBatch, initialNumToRender, and removeClippedSubviews.

How do you prevent memory leaks in React Native components?

What they look for: Proper cleanup inside useEffect return functions (canceling active network requests, clearing timers/intervals, removing event listeners like Keyboard or NetInfo).

## 3. Native Modules & Platform Integration
Tier 1/2 companies frequently require you to write native code or bridge custom platform capabilities.

When and how would you build a custom Native Module vs. a Native Component (View)?

What they look for: Knowing when JavaScript isn't enough (e.g., heavy image processing, custom hardware SDK integrations, complex Bluetooth or cryptography features) and explaining how to write it using Swift/Objective-C for iOS and Kotlin/Java for Android.

How does threading work in React Native? Can you perform heavy background data processing?

What they look for: Identifying the main threads: JS Thread (business logic/React rendering), Main/UI Thread (native UI updates), and Shadow Thread (layout calculations). Mentioning how heavy tasks block the JS thread and how to offload them using Native Modules, Background timers, or Web Workers / JS-based multi-threading libraries.

## 4. System Design & Architectural Scalability
Senior and Lead rounds often feature a mobile system design question.

System Design Question: “Design a real-time chat application or an offline-first e-commerce cart using React Native.”

What they look for:

State Management Strategy: Choosing between Redux Toolkit, Zustand, or MMKV for fast synchronous local persistence.

Offline Capability: How network drops are handled, local database synchronization (SQLite, WatermelonDB, or Realm), and queueing mutations (CQRS pattern or optimistic updates).

Image Caching & Memory Management: Utilizing high-performance caching libraries (like react-native-fast-image) to prevent Out-Of-Memory (OOM) crashes on low-end Android devices.

## 5. Advanced Coding & Scenario-Based Questions
Coding Challenge Example:
Implement a custom hook useDebounce or a throttling mechanism tailored for an auto-complete search bar API call in React Native, ensuring cleanup on unmount.

Scenario Question:
Your app's Cold Startup Time (TTI - Time to Interactive) is high on lower-end Android devices. What steps will you take to profile and reduce it?

Expected Answer: Analyze bundle size (Metro bundler analyzer), implement code-splitting/lazy loading where applicable, eliminate synchronous native module loading at startup (leveraging TurboModules), and optimize bridge/JSI startup sequences.

Would you like to deep-dive into a specific coding problem, system design blueprint, or architectural deep-dive from this list?