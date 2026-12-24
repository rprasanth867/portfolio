#### HLD
High level design is a phase in the software development life cycle (SDLC) where the overall architecture and structure of a software system  or application are planned and documented comprehensively.

It is an essential step that bridges the gap between the requirements specification and the actual implementation of the system.
The goal of HLD is to provide a blueprint or roadmap for how the system will function and how its various components will interact.


**When we want to construct a villa/house, we should consider these**
- Client requirement
- Architect
- Designer
- Developers
- Project Manager
- Stackholders (Water, Power, etc)


**Key Aspects**
![alt text](../assets/hld-key-aspects.excalidraw.png)

####

#### Functional Requirements
Dive into Project Manager perspective
- Demand/Supply (B2C/B2B)
- Module level thinking (examples are below)
  - User management
  - Help & Support
  - Payment Gateway
  - Pricing & Subscription
  - Product listing
  - Cart page
  - Account management
- Feature level thinking (Features of modules)
  - Product listing
    - Search
    - Listing
    - Product details
    - Reviews
    - wishlist
  - Card page
    - Add/remove item to cart
    - Price breakup
    - Total price
    - Discount
    - Coupon code
    - Payment Gateway
    - 



#### Non Functional Requirements
- Mobile/Desktop
- Responsive/Adaptive
- Internet speed/Location
- Configurable interface
- Accessibility
- Asset optimization (CSS, JS, Images, etc)
- Performance (FCP, LCP, Web Vitals)
- CSR/SSR
- Authentication/Authorization
- Security (RBAC)
- Caching
- Offline support
- Logging & Monitoring
- A/B testing
- Testing (Unit, E2E, BDD, Integration, etc)
- Internationalization (timezones)
- Localization (i18n)
- Versioning
- PWA
- CI/CD
- Compatibility (different browsers)


**Tech Choices**
- Library/Framework
- State management
- Folder structure
- Packages
- Dependencies
- Design system (MUI, AntD)
- Built tools (Vite, Webpack, Rollup, Parcel,  NPM package)


**Component Architecture**
- Component Hierarchy
- Routing
- Handle different states (Redux, component states, localStorage)
- Data sharing b/w components


**Data API & Protocols**
- REST APIs
- GraphQL
- SSE
- rPF
- JSON/Protocol buffers


**Implementation Details**
- Paginatin/Infinite scrolls
- Deboucning/Throlling

**APIs**
- getProductList()
- getProductDetails()
- addProductToList()
- removeProductFromCart()

**API Modeling**
- URL
- Methods
- Request (query, path, body)
- Response (Data, Error)
- Status code


**Components**
   - State/props
   - Event handling
   - Async/Timers
   - Customization (Theming)
   - Reusability
   - Data Source (where to fetch data)


#### Key takeways
- Straight forward problem (Junior) and Open-ended problem statement (Senior)
- Topic doesn't decide with intent. Don't assume things. Ask clarifying questions
- Drive the interview with interviewers intent
- System Design isn't about creating boxes
- HLD System Design isn't about coding


**Tools**
- draw.io
- Gliffy.com
- Lucidchart.com
- Miro.com
- One Note (Microsoft)
- Jambaord (Google)

**Mantra to Crack SD round**
- Don't be like Pushpa
- Keep on checking requirements/expectations
- Keep taking
- Don't rush into implementation
- Pick one problem at a time
- Get familiar with the tools
- Practice 2-3 system design using different tools
- Discuss --> Think --> Take an approach --> Repeat






