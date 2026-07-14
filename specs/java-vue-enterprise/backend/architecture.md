# Architecture and modules

- Use Java 21 and Spring Boot 3. Parent Maven POMs own dependency management; child modules remain cohesive.
- Dependency direction is `application -> domain <- infrastructure`. Applications assemble features; infrastructure implements external concerns.
- Do not expose persistence entities or transport DTOs as domain models. Prefer constructor injection and immutable requests.
- New cross-module dependencies require an explicit reason and contract coverage at the boundary.
