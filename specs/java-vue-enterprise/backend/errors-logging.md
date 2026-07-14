# Errors and logging

- Convert domain, validation, and infrastructure failures through one exception boundary.
- Return safe public messages and retain diagnostics in structured logs. Never log secrets or complete personal records.
- Include correlation identifiers and stable event names. Preserve causes when wrapping exceptions.
- Define timeout, retry, and fallback behavior at each integration boundary.
