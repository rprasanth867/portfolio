## Self Intro
Hello, my name is **Prasanth Rudrakshula**. I'm currently working as a **Senior Software Engineer at Nouveau Labs**, with **4+ years of experience in full-stack development**.

~I completed my Graduation from Adikavi Nannaya University and later transitioned into software development by completing a Full Stack Development program at NxtWave.~

I have hands-on experience building enterprise applications using technologies like **React.js, Next.js, React Native, and TypeScript** on the frontend, and **Node.js and Express.js** on the backend. I've also worked with databases like **MySQL, MongoDB, and Redis**, along with AWS, Docker, and real-time communication technologies like WebSockets, XMPP and SSE.

Throughout my experience, I've worked on multiple enterprise applications, focusing on building scalable features, improving application performance, and developing reliable backend services.

One of my key contributions has been developing and maintaining a reusable **Design System Library** that is shared across multiple enterprise applications. I took ownership of the library, including development, NPM package releases, versioning, and documentation.

I also worked on frontend performance optimization using code splitting and lazy loading, which helped reduce initial page load time by approximately **35–40%**. On the backend, I improved API performance through Redis caching and database query optimization.

Apart from development, I actively participate in code reviews and enjoy mentoring junior developers. I've also been recognized with the **Rising Star Award in 2024** and the **Star Award in 2025** at Nouveau Labs.

I'm now looking for an opportunity where I can contribute to large-scale product development, take ownership of challenging engineering initiatives, and continue growing as a full-stack engineer.

Thank you.

```
Your self-introduction framework
1. Introduction
   Name → Current company → Designation → Experience

2. Technical expertise
   Frontend → Backend → Databases → Infrastructure

3. Professional experience
   Enterprise applications → Responsibilities → Contributions

4. Key achievements
   Design System Library → Performance optimization → Measurable impact

5. Additional achievements
   Code reviews → Mentoring → Awards

6. Career objective
   What kind of opportunity are you looking for?
```





```text
// Prompt
Here, dolphincc is contact center application where agents can communicate to end customers uisng this product through chat, call. Agents can talk to other agents through call, chat. Can have groups. Can see reports of their. Admin/supervisor can access everything related agents and can monitor agent's reports and live status and customer reports of both interactions and customer emotions and etc

dolphinvc is a product where contact center configuration are being done and as well as landing page. Admin can create/update/delete users and groups. Can configure cc call and chat flows. Can see recordings and transcriptions. Can control agent's privileges. and more

Sysadmin product: (which is not mentioned in resume)
System administator can onboard/offboard new tenants and its billings
And can manage thier privileges and can manage infra (deployments, services health check, etc)


Provide me brief description for each product
I only mention few points. Add relavent features of those products
These products work together
```


## Project Explanation

### How the Three Products Work Together

It's a **three-tier multi-tenant platform** where control flows top-down and real-time traffic flows across configured routing paths:

* **Sysadmin (Platform Layer):** Provisions new tenants, sets billing/quotas, assigns top-level admin privileges, and monitors service/infrastructure health so tenants run reliably.
* **DolphinVC (Control & Configuration Layer):** Serves as the public landing experience and tenant configuration hub where admins define users, groups, permissions, call/chat routing flows, and review recordings and transcripts.
* **DolphinCC (Execution & Live Operations Layer):** Consumes the tenant’s configuration and real-time events to run live customer calls/chats, internal agent collaboration, AI copilot assistance, and supervisor/agent analytics.

---

### 1. DolphinCC (Web Agent & Supervisor Workspace)

**DolphinCC** is the real-time web application where contact center agents handle live customer interactions and team communication, while supervisors and admins monitor live operations and performance analytics.

* **Customer & Internal Communications**
* **Customer Channels:** Handle inbound/outbound customer calls and real-time chat sessions within a unified agent workspace.
* **Internal Collaboration:** One-on-one agent-to-agent calls and chats, plus group/team channels for quick escalations, handoffs, and announcements.
* **Session & Presence Handling:** Live agent availability/status states (e.g., available, busy, on call, break) and session lifecycle management.


* **Agent Productivity & AI Assistance**
* **AI Copilot:** Context-aware, natural-language assistance integrated into the workspace to help agents draft responses, summarize context, or speed up routine workflows.
* **Personal Reporting:** Individual agent performance views covering handled interactions, response/resolution metrics, and activity summaries.


* **Supervisor & Admin Oversight**
* **Live Monitoring:** Real-time visibility into agent statuses, active workloads, and ongoing queue/interaction activity.
* **Analytics & Sentiment:** Access to agent reports alongside customer interaction reports and customer emotion/sentiment insights to spot friction or escalation trends early.


* **Frontend, Real-Time & Security Stack**
* **UI & State:** React.js, AntD, Redux, and render optimizations (memoization, careful state updates) to keep high-frequency live UIs responsive.
* **Real-Time Transport:** XMPP and WebSockets for low-latency messaging/events, supplemented by SSE, long polling, and short polling as fallback/streaming mechanisms.
* **Security Controls:** Secure session handling, safe storage practices, CAPTCHA, account lockout policies, and strict CORS origin whitelisting.





---

### 2. DolphinVC (Dolphin Virtual Control) (Configuration Portal & Landing Page)

**DolphinVC** is the administrative web portal and public-facing landing site where contact center rules, team structures, access controls, and interaction records are configured and managed.

* **Public Landing Experience**
* **Acquisition & Positioning:** Public landing page presenting the contact center offering, built with SEO and fast initial load performance in mind.


* **User, Group & Privilege Management**
* **Directory & Teams:** Create, update, and delete user accounts and organize agents/supervisors into functional groups or queues.
* **Granular Privileges:** Control what agents, supervisors, and admins can access or perform across workflows, channels, and data.


* **Call & Chat Flow Configuration**
* **Routing & Automation:** Configure call and chat flows—such as entry points, greeting/prompt logic, queue assignment, group routing, and fallback/escalation rules.
* **Live Sync to Operations:** Changes made in configuration propagate to govern how incoming chats and calls are routed and handled in DolphinCC.


* **Recordings, Transcripts & Backend Stack**
* **QA & Review:** View and access call recordings and transcriptions for quality assurance, training, dispute review, and compliance checks.
* **Tech Stack:** React.js and Next.js (including SSR and metadata optimization for the landing page) backed by Node.js, Express.js, MySQL, and REST APIs.
* **Auth & Access Control:** JWT, OAuth 2.0, API keys, SDK keys, SSO, and RBAC.





---

### 3. Sysadmin (Platform & Infrastructure Control Plane)

**Sysadmin** is the internal platform-level console used by system administrators to manage multi-tenant lifecycle, billing, elevated privileges, and underlying infrastructure health.

* **Tenant Lifecycle & Billing**
* **Onboarding & Offboarding:** Provision new tenant organizations, configure initial environments/limits, and suspend or offboard tenants cleanly.
* **Billing & Plans:** Manage subscription tiers, usage/billing records, seat or capacity limits, and account status.


* **Privilege & Access Governance**
* **Platform & Tenant Admin Controls:** Manage administrative privileges, tenant-owner access, and cross-account permission boundaries.


* **Infrastructure & Operations**
* **Deployments & Release Control:** Trigger, track, or manage service deployments and environment configurations.
* **Health Checks & Observability:** Monitor service health checks, uptime, resource utilization, and operational alerts across platform components so issues can be isolated and resolved quickly.


* **Typical Stack & Platform Alignment**
* **Application & Data:** React/TypeScript frontend paired with Node.js/Express services, MySQL, and Redis (for caching, sessions, or rate/state tracking).
* **Infra & Delivery:** Docker, AWS (EC2, S3, CloudFront), and CI/CD pipelines supporting containerized deployments, static/media asset delivery, and environment management.


---

### Quick Interview Talking Points

* **Why split DolphinCC, DolphinVC, and Sysadmin?** Separation of concerns: keeps high-frequency real-time agent UIs decoupled from administrative flow/user configuration and platform-wide tenant/infra operations.
* **How data flows during an interaction:** Sysadmin ensures the tenant is active and provisioned → DolphinVC defines who is in which group, what permissions they have, and how calls/chats route → DolphinCC executes the live call/chat over real-time channels, assists the agent with Copilot, and surfaces reports/emotions.





## Mentor Juniors
- Don't too controlling (step-by-step how to write the code)
- Empower them to build problem-solving skills
- Strategy S.I.T.E
- S - Scaffolding (Not handholding) (Not line by line instructions)
- I - Psychological Safety (Make them to ask questions/issues they are facing)
- T - Teaching How to think
- E - Empathy & Patience
- Code reviews as Teaching Moments
- If he stuck at some point, I will teach him how to unblock themselves next time
- Help him to where to refer documentation
- Teach debugging strategies
- Monitor application behaviour

## Code reviews: (Technical rigor & Collaboration skills)
- Code is reliable
- performant
- maintainable
- Level1- Style & Formatting (Prefer automate)
- Level2- Correctness & Logic (Edge cases, Security, Tests, Performance)
- Level3 - Architecture & Design (Extensibility, Patterns, Coupling)
- Explain the "why"
- Praise good code



## Why did you choose MBA after graduation
After completing my graduation, I considered different options for further studies. Considering my family's financial situation and the support available to me, pursuing an MBA at a college near my hometown was a practical decision.

It allowed me to continue my education while managing my financial responsibilities and staying close to my family.

So, I decided to pursue my MBA in 2019 and successfully completed it in 2021.



## Career change from MBA
After completing my MBA in 2021, I started exploring different career opportunities. Over time, I developed an interest in the IT industry, particularly in software development.

I was interested in understanding how applications are built and how technology solves real-world problems. So, I decided to transition into the software industry.

I joined NxtWave to learn full-stack development, where I gained practical knowledge of frontend, backend, and database technologies.

After completing my training, I got an opportunity to start my career as a software developer. Since then, I've been continuously learning, improving my technical skills, and gaining experience in the software industry.



## Why didn't you continue in the MBA field?
- During my learning journey, I realized that my interests were more aligned with technology and problem-solving.
- I wanted to build something rather than limit myself to a particular business domain.
- Software development offered me opportunities to learn continuously and work on challenging problems.
- That's why I decided to transition into IT.





## Introduction & Career

### 1. Walk me through your professional experience.
- I have over 4 years of experience in software development, primarily working with React, React Native, Next.js, Node.js, and TypeScript.
- I have worked on enterprise web and mobile applications, reusable component libraries, real-time communication, and backend APIs.
- My experience includes frontend development, API integration, authentication, performance optimization, and application architecture.
- I have also worked with MySQL, MongoDB, Redis, WebSockets, and various testing tools.
- Currently, I'm working as a Senior Software Engineer, taking ownership of features and contributing to technical decisions, code reviews, and mentoring junior developers.

### 2. Explain your current project and your responsibilities.
- I'm currently working on enterprise web and mobile applications, including a contact-center application.
- My responsibilities include developing reusable UI components, implementing real-time messaging, managing application state, and integrating backend APIs.
- I have also worked on offline-first messaging using WatermelonDB and real-time communication using WebSockets and XMPP.
- Apart from development, I handle performance optimization, code reviews, debugging, and production support.
- I also collaborate with other developers and help junior team members.

### 3. What are your roles and responsibilities in your current organization?
- Understanding requirements and converting them into technical implementations.
- Developing reusable components and application features using React and React Native.
- Integrating REST APIs and implementing authentication workflows.
- Optimizing application performance and improving code quality.
- Participating in code reviews and technical discussions.
- Debugging issues and supporting production releases.
- Mentoring junior developers and helping them resolve technical challenges.

### 4. What is your biggest professional achievement?
- One of my biggest achievements is developing a reusable Design System Library with more than 30 UI components.
- I designed and developed it as an NPM package so that multiple enterprise applications could reuse the same components.
- It helped maintain UI consistency and reduced duplicate development efforts across more than five applications.
- I'm proud of this because I took ownership of building something reusable that benefited multiple projects.

### 5. What is the most challenging project you have worked on?
- One of the challenging projects I worked on was implementing offline-first messaging in a contact-center application.
- The main challenge was maintaining a consistent messaging experience even when the network was unavailable.
- I worked with WatermelonDB for local storage and background synchronization.
- I also worked on real-time communication using WebSockets, XMPP, and fallback mechanisms.
- It required careful handling of local data, synchronization, and network connectivity.

### 6. What are your strengths and weaknesses?
**Strengths:**
- I take ownership of the tasks assigned to me.
- I'm comfortable learning new technologies and solving unfamiliar problems.
- I focus on writing reusable, maintainable code.
- I can work independently and collaborate effectively with a team.

**Weakness:**
- Sometimes I spend more time exploring different approaches before finalizing a solution.
- I'm improving by setting time limits for research and choosing practical solutions based on project requirements.

### 7. Why are you looking for a job change?
- I've gained good experience in my current organization, working on different web and mobile applications.
- Now I'm looking for opportunities where I can take on more challenging responsibilities and work on larger-scale applications.
- I also want to improve my technical and architectural skills while contributing more to the organization.
- I'm looking for the next step in my career.

### 8. Why do you want to join our company?
- I'm looking for an organization where I can work on challenging products and solve real-world technical problems.
- I believe this opportunity aligns with my experience and career goals.
- I'm also interested in working with experienced teams where I can contribute my knowledge and continue learning.
- I see this as an opportunity for long-term professional growth.

### 9. Where do you see yourself in the next 3–5 years?
- I see myself growing into a strong technical professional who can take ownership of larger modules and complex applications.
- I want to improve my system design, architecture, and technical decision-making skills.
- I also want to contribute to team growth by mentoring developers and sharing knowledge.
- My goal is to become someone the team can depend on for both technical guidance and delivery.






---

## Project Ownership & Technical Decisions

### 1. Explain a project you owned end-to-end.
- One example is the reusable Design System Library I developed.
- I was involved in designing the component architecture, implementing reusable components, and packaging the library as an NPM package.
- I also worked on maintaining consistency, documentation, and integration into multiple applications.
- The library eventually supported more than 30 components and was adopted across five or more enterprise applications.
- It was a good experience in taking ownership of a reusable product rather than implementing features for just one application.

### 2. How do you handle changing requirements?
- First, I try to understand why the requirement has changed.
- Then I analyze its impact on the existing implementation, architecture, and timelines.
- I discuss the impact with the team and identify what needs to be modified.
- I try to keep the implementation flexible so that future changes can be handled easily.
- I also communicate any impact on delivery timelines before proceeding.

### 3. Have you ever disagreed with a technical decision? How did you handle it?
- Yes, technical disagreements can happen when different people have different approaches.
- I first try to understand the reasoning behind the proposed decision.
- If I have concerns, I explain them with technical reasons and provide an alternative approach.
- We discuss the advantages and disadvantages of both approaches and make a decision based on project requirements.
- Once the decision is finalized, I support the team and move forward.

### 4. How do you ensure code quality?
- I follow consistent coding standards and maintain a clean project structure.
- I focus on reusable components and avoid unnecessary code duplication.
- I write unit and integration tests for important functionality.
- I use code reviews to identify potential issues and improve implementation quality.
- I also consider performance, security, error handling, and maintainability.

### 5. How do you handle technical debt?
- First, I identify the technical debt and understand its impact on the application.
- I prioritize issues based on their impact on performance, maintainability, and future development.
- I discuss important issues with the team and plan to address them without affecting feature delivery.
- I prefer fixing technical debt incrementally rather than postponing everything for a major refactoring.
- I also try to avoid introducing new technical debt during development.

### 6. How do you decide between implementing something yourself and using a third-party library?
- First, I understand the requirement and evaluate whether an existing library solves the problem.
- I consider its reliability, performance, security, maintenance, community support, and bundle size.
- If the functionality is standard and well-supported, I prefer using an existing library.
- If the requirement is specific to our application or requires significant customization, I consider implementing it ourselves.
- My goal is to avoid unnecessary complexity and long-term maintenance overhead.

### 7. Tell me about a technical decision that didn't work as expected.
- Sometimes an implementation that looks good initially may not perform well under real-world conditions.
- When that happens, I first identify the actual problem through debugging and performance analysis.
- Then I evaluate alternative approaches and discuss the trade-offs with the team.
- I make the necessary changes and validate the results through testing.
- I believe it's important to learn from such decisions rather than continue with an approach just because we initially selected it.

---





## Teamwork & Collaboration

### 1. Have you ever faced conflicts with teammates?
- Yes, sometimes we have different opinions about implementation approaches.
- I try to understand the other person's perspective before responding.
- I explain my concerns with technical reasoning rather than making it personal.
- We discuss the options and choose what is best for the project.
- I always maintain a professional relationship regardless of disagreements.

### 2. How do you handle disagreements with team members?
- I listen to their opinions and understand their reasoning.
- I explain my approach with technical facts and possible trade-offs.
- If necessary, I suggest discussing both approaches with the team.
- I don't consider disagreements personal.
- Once we reach a decision, I support it and focus on delivering the work.

### 3. How do you work with backend developers and QA engineers?
- I coordinate with backend developers to understand API contracts, request/response structures, and error handling.
- I clarify requirements and discuss API changes early to avoid integration issues.
- With QA engineers, I explain the expected behavior and share test scenarios.
- When bugs are reported, I work with them to reproduce, debug, and resolve the issues.
- I believe continuous communication between frontend, backend, and QA is important for smooth delivery.

### 4. How do you handle feedback from your manager?
- I take feedback positively because it helps me improve.
- First, I try to understand the reason behind the feedback.
- If something is unclear, I ask questions.
- I work on the improvement areas and try not to repeat the same mistakes.
- I see feedback as an opportunity to grow professionally.

### 5. Have you ever helped a junior developer?
- Yes, I have helped junior developers with implementation, debugging, and understanding the project architecture.
- I usually explain the reasoning behind an implementation rather than just providing the solution.
- I also help them understand coding standards and best practices.
- My goal is to make them comfortable solving similar problems independently.

### 6. How do you handle a team member who is not contributing?
- First, I try to understand whether they are facing technical difficulties, unclear requirements, or any other challenges.
- I discuss the issue with them and offer help wherever possible.
- If required, I break the task into smaller, manageable parts.
- If the problem continues and affects delivery, I communicate it to the manager.
- I prefer resolving the issue constructively rather than blaming someone.

### 7. How do you communicate technical challenges to non-technical people?
- I avoid using too much technical terminology.
- First, I explain what the problem is and how it affects the application or business.
- Then I explain the available solutions and their impact on timelines or functionality.
- I use simple examples wherever necessary.
- My focus is to make sure they understand the impact and can make informed decisions.

### 8. How do you handle situations where another developer's code has issues?
- I first review the code and understand the reason behind the implementation.
- I identify the actual issue and explain it with specific examples.
- I suggest improvements and discuss them with the developer.
- If it's a critical issue, I make sure it's addressed before merging or releasing.
- I focus on improving the code rather than criticizing the person.





---

## Ownership & Accountability

### 1. Tell me about a time you took ownership of a task.
- I took complete ownership of developing a reusable Design System Library.
- I worked on the component architecture, implementation, packaging, and integration.
- I also focused on making the components reusable across different applications.
- The library was eventually adopted by more than five enterprise applications.
- This experience helped me understand the importance of ownership beyond just completing assigned tasks.

### 2. Have you ever missed a deadline?
- There can be situations where tasks take longer than initially estimated, especially when unexpected technical challenges arise.
- In such situations, I communicate the delay as early as possible.
- I explain the reason, provide a revised estimate, and identify whether anything can be prioritized or simplified.
- I also analyze what caused the estimation gap so I can improve future planning.

### 3. What do you do when you realize you cannot complete a task on time?
- I communicate the situation to my manager as early as possible.
- I explain the blockers and the remaining work.
- I provide a realistic timeline instead of making unrealistic commitments.
- If possible, I suggest breaking the task into smaller deliverables or getting additional support.
- I make sure there are no last-minute surprises.

### 4. How do you handle production issues?
- First, I understand the impact and severity of the issue.
- I try to reproduce the problem and identify the root cause using logs and debugging.
- If it's critical, I prioritize restoring the application's functionality, using a rollback or hotfix if appropriate.
- After resolving it, I validate the fix and monitor the application.
- Finally, I analyze the root cause and take preventive measures to avoid similar issues.

### 5. Have you ever introduced a bug into production? How did you handle it?
- Bugs can happen during development, even with proper testing.
- If I introduce a production bug, I take responsibility instead of blaming others.
- I first understand the impact and work on fixing it as quickly as possible.
- After deploying the fix, I verify that the issue is resolved.
- I also identify why the bug was missed during testing and improve the test coverage.

### 6. How do you prioritize multiple tasks?
- I prioritize tasks based on business impact, urgency, dependencies, and deadlines.
- Production issues and critical blockers generally take priority.
- Then I focus on tasks that are important for ongoing delivery.
- If multiple tasks have the same priority, I discuss them with my manager.
- I also keep track of progress and communicate any changes in priorities.

### 7. What would you do if your manager assigned you an unfamiliar technology?
- I would first understand the requirement and why that technology is needed.
- Then I would explore its official documentation and build a small proof of concept.
- I would identify the important concepts and understand how it fits into the existing architecture.
- If I face difficulties, I would discuss them with experienced team members.
- I'm comfortable learning new technologies based on project requirements.

### 8. How do you work independently without constant supervision?
- First, I make sure I clearly understand the requirements and expected outcome.
- I break the task into smaller steps and plan the implementation.
- I regularly track my progress and validate my work.
- If I face blockers, I try to resolve them independently before asking for help.
- I also keep my manager updated on progress and important risks.





---

## Situational & Behavioral Questions

### 1. What would you do if your manager gave you an unrealistic deadline?
- First, I would understand the priority and expected deliverables.
- Then I would estimate the effort required and explain why the deadline might be difficult.
- I would suggest alternatives, such as prioritizing critical features or delivering the work in phases.
- I would discuss the trade-offs and agree on a realistic plan.
- My focus would be to deliver quality work without making unrealistic commitments.

### 2. What would you do if requirements were unclear?
- I would first identify the areas that are unclear.
- Then I would discuss them with the product owner or relevant stakeholders.
- I would ask questions and clarify the expected behavior using examples.
- If needed, I would document the agreed requirements before implementation.
- This helps avoid rework and misunderstandings later.

### 3. How would you handle a disagreement with your manager?
- I would first understand my manager's perspective.
- If I have a different opinion, I would explain my reasoning with facts and technical considerations.
- I would discuss the possible impact of each approach.
- Ultimately, I respect the manager's decision and support the agreed direction unless there is a serious technical or security concern that needs further escalation.

### 4. What would you do if a critical production issue occurred near a release?
- First, I would assess the severity and business impact.
- I would immediately communicate the issue to the relevant team members.
- If the issue affects critical functionality, I would recommend blocking the release until it's resolved or a safe mitigation is available.
- I would prioritize fixing and testing the issue.
- I would proceed with the release only after validating that the application is stable.

### 5. How would you handle multiple high-priority tasks?
- I would evaluate their business impact, urgency, and dependencies.
- I would discuss priorities with my manager to avoid conflicting expectations.
- I would break the work into smaller tasks and focus on the most critical ones first.
- If necessary, I would ask for additional support.
- I would communicate progress regularly.

### 6. What would you do if a client was unhappy with your work?
- First, I would listen carefully and understand their concerns.
- I wouldn't immediately defend my implementation.
- I would identify the gap between their expectations and the delivered functionality.
- Then I would discuss possible solutions and timelines.
- My priority would be to resolve the concern and maintain the client's confidence.

### 7. How would you handle a task when you don't know the solution?
- First, I would break the problem into smaller parts and understand what needs to be achieved.
- I would explore the existing codebase, documentation, and possible approaches.
- I would try a small proof of concept if required.
- If I'm still blocked, I would discuss it with experienced team members.
- I believe asking for help at the right time is better than spending too much time without progress.

### 8. What would you do if a teammate blamed you for their mistake?
- I would stay calm and focus on understanding what actually happened.
- I would check the implementation, communication, and available evidence.
- I would explain my part clearly without making personal accusations.
- If I made a mistake, I would accept responsibility.
- My priority would be resolving the issue rather than arguing about blame.

### 9. How would you handle pressure during tight deadlines?
- I try to stay organized and focus on priorities.
- I break large tasks into smaller deliverables.
- I identify blockers early and communicate them to the team.
- I avoid unnecessary changes and focus on the required functionality.
- I also make sure that quality and testing are not completely compromised under pressure.

### 10. Tell me about a mistake you made and what you learned from it.
- One important lesson I've learned is that implementing a solution without fully understanding all the requirements can lead to rework.
- Now, before starting development, I spend time clarifying requirements, understanding dependencies, and identifying edge cases.
- This helps me avoid unnecessary changes and deliver more reliable solutions.
- I've learned that spending time on proper analysis initially can save much more time during development.

---





## Leadership & Decision-Making

### 1. Have you ever led a feature or module?
- Yes, I have taken ownership of developing a reusable Design System Library.
- I was responsible for designing the architecture, implementing components, and making them available for integration into multiple applications.
- I also helped other developers understand how to use and integrate the library.
- I made sure the implementation was reusable, maintainable, and consistent.
- This gave me experience in handling a module independently and coordinating with other developers.

### 2. How do you distribute tasks among team members?
- First, I understand the requirements and break the work into smaller tasks.
- Then I identify dependencies, complexity, and required skills.
- I assign tasks based on team members' experience and availability.
- I make sure everyone understands the expected outcome and deadlines.
- I also track progress and help resolve blockers whenever necessary.

### 3. How do you ensure a team delivers work on time?
- I make sure requirements and expectations are clear before development starts.
- I break larger tasks into smaller milestones.
- I track progress regularly and identify blockers early.
- I encourage team members to communicate issues instead of waiting until the deadline.
- If there are risks, I communicate them to the manager and adjust the plan accordingly.

### 4. How do you handle disagreements within a team?
- I encourage everyone to share their opinions.
- I listen to different perspectives and evaluate the advantages and disadvantages of each approach.
- I try to make decisions based on technical requirements and business priorities.
- If we cannot reach an agreement, I involve the technical lead or manager.
- Once a decision is made, everyone should work towards the same goal.

### 5. How would you handle a team member who repeatedly misses deadlines?
- First, I would have a one-on-one discussion to understand the reason.
- I would check whether the issue is related to technical difficulties, workload, or unclear requirements.
- I would help them break tasks into smaller milestones and provide guidance if needed.
- I would monitor progress and provide constructive feedback.
- If the situation continues and affects the team's delivery, I would discuss it with the manager.

### 6. How do you make decisions when you have limited information?
- First, I identify what information is available and what is missing.
- I evaluate the possible options based on risks, impact, and project requirements.
- If necessary, I discuss the decision with experienced team members.
- I prefer making a small proof of concept when the technical feasibility is uncertain.
- I make the best possible decision with the available information and remain open to adjusting it when new information becomes available.

---





## Job Change & Compensation

### 1. What are you expecting from your next organization?
- I'm looking for challenging projects where I can apply my technical experience.
- I want to work with a team that encourages collaboration, ownership, and continuous learning.
- I'm also looking for opportunities to contribute to architecture and technical decisions.
- Most importantly, I want an environment where I can grow professionally while contributing to the organization's success.

### 2. Are you open to learning new technologies?
- Absolutely. I'm always interested in learning new technologies.
- I believe technology keeps evolving, so continuous learning is important for a software developer.
- Even in my current experience, I've worked across React, React Native, Next.js, Node.js, and different communication technologies.
- I'm comfortable exploring new tools and technologies based on project requirements.

### 3. Why should we hire you?
- I have over four years of experience building web and mobile applications.
- I have good experience with React, React Native, TypeScript, Node.js, and backend integrations.
- I take ownership of my work and focus on writing maintainable and reusable code.
- I'm comfortable working independently, collaborating with teams, and solving technical challenges.
- I believe I can contribute to the team from both technical and delivery perspectives.

### 4. What makes you a good fit for this role?
- My technical experience aligns well with the requirements of this role.
- I've worked on enterprise applications, reusable component libraries, real-time communication, and backend integrations.
- Apart from development, I have experience with performance optimization, code reviews, debugging, and production support.
- I'm also comfortable taking ownership and collaborating with different teams.
- I believe my experience and willingness to learn make me a good fit for this position.





