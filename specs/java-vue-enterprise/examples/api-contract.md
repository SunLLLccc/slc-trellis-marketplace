# Sanitized API contract example

```java
public record CreateWidgetRequest(@NotBlank String name) {}
public record WidgetView(UUID id, String name, Instant createdAt) {}
```

```ts
export interface WidgetView {
  id: string
  name: string
  createdAt: string
}
```

The controller maps the request to one application command. The API client parses the response and the page handles loading, empty/error, and success states. Names are generic and unrelated to the reference project.
