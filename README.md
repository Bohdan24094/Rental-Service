Shutafim is an Israeli-oriented rental and roommate matching platform designed to streamline how users find housing and compatible living partners. 
Built as a containerized, production-ready application, the system handles listings, user matching profiles, and high-performance data querying.

Architecture & Tech StackBackend: 

  Engineered with .NET / ASP.NET Core using C#.Frontend: Developed with TypeScript, driving the client side of the application.

  Database: Powered by PostgreSQL for relational data management.

  DevOps: Orchestrated using Docker and Docker Compose for cross-service environment configuration.

Structure & Components:
  ShutafimGatewayAPI: Acts as the API Gateway to route client requests, handle cross-cutting concerns, and aggregate microservices.
  
  backend: Houses the core business logic, adhering strictly to Clean Architecture, SOLID principles, and dependency injection.
  
  db: Contains the structural database schemas, migration scripts, and indexing configurations.
  frontend: The user-facing application built on TypeScript.
  
Key Deliverables & Contributions 
  End-to-End Architecture: 
  Designed and implemented the entire backend framework from scratch, enforcing high maintainability through Clean Architecture and decoupling.
  
  API & Security Design: 
  Built secure RESTful APIs and robust authentication modules to manage secure user profiles and matchmaking data.
  
  Database Optimization: 
  Modeled complex PostgreSQL schemas for roommate matching logic and optimized raw SQL performance to maintain low latency.
  
  Containerization & CI/CD: 
  Packaged the gateway, backend, database, and frontend into Docker containers, automating developer environments and setting up deployment pipelines.
