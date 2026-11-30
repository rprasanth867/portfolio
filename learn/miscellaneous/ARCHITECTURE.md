## Client-server architecture
Client-server architecture is a distributed computing model where workloads are partitioned between service providers (**servers**) and service requesters (**clients**) over a network.

**Core components:**
- Client
- Server
- Network & Protocols

**Request-Response cycle:**
- Initiation
- Request
- Processing
- Response
- Rendering

**Pros:**
- Centralized Data Management
- Scalability
- Modularity

**Cons:**
- Single point of failure
- Network dependence (Bandwidth)
- Traffic bottlenecks (Overload)




## Tiers

| Architecture Tier | Structure | Primary Use Case | Key Advantage |
| ------------------- | -------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| 1-Tier Architecture | Client, logic, and database all exist on a single machine. | Desktop applications (e.g., MS Office, local tools). | No network latencies, high simple speed. |
| 2-Tier Architecture | Client communicates directly with a central database server. | Internal enterprise apps, POS systems. | Direct data access, fast for small scale. |
| 3-Tier Architecture | Client (Presentation Tier) --> Application Server (Logic Tier) --> Database (Data Tier). | Modern web services, e-commerce, cloud platforms. | High security, scalability, and modular maintenance. |
| N-Tier Architecture | Application layer split into microservices, load balancers, caching layers, and databases. | Large-scale platforms (e.g., Netflix, Amazon). | Extreme resilience and independent scalability. |


