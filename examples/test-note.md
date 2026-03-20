---
title: "NotePub Test Note"
description: "A test note to verify all features are working"
tags: ["test", "markdown", "mermaid"]
author: "NotePub"
mermaid: true
---

# NotePub Test Note

This is a comprehensive test note to verify that all NotePub features are working correctly.

## Text Formatting

This is **bold text** and this is *italic text*. You can also use ~~strikethrough~~.

## Lists

### Unordered List
- First item
- Second item
  - Nested item
  - Another nested item
- Third item

### Ordered List
1. First step
2. Second step
3. Third step

### Task List
- [x] Completed task
- [ ] Pending task
- [ ] Another pending task

## Code

### Inline Code

Use `const` for constants and `let` for variables in JavaScript.

### Code Block

```javascript
// A simple function
function greet(name) {
  return `Hello, ${name}!`;
}

console.log(greet('World'));
```

```python
# Python example
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))
```

## Tables

| Feature | Status | Notes |
|---------|--------|-------|
| Markdown Rendering | ✅ | Working |
| Code Highlighting | ✅ | Working |
| Mermaid Diagrams | ✅ | See below |
| Frontmatter | ✅ | Working |

## Quotes

> This is a blockquote.
> It can span multiple lines.
>
> And have multiple paragraphs.

## Links and Images

[Visit NotePub](https://notepub.dev)

External image example:
![Placeholder](https://via.placeholder.com/400x200)

## Mermaid Diagram

```mermaid
graph TD
    A[User writes Markdown] --> B{Frontmatter?}
    B -->|Yes| C[Parse YAML]
    B -->|No| D[Use defaults]
    C --> E[Render to HTML]
    D --> E
    E --> F[Store in Database]
    F --> G[Generate URL]
    G --> H[Publish!]
```

## Another Mermaid Example

```mermaid
sequenceDiagram
    participant User
    participant Editor
    participant API
    participant Database

    User->>Editor: Write Markdown
    Editor->>Editor: Live Preview
    User->>Editor: Click Publish
    Editor->>API: POST /api/publish
    API->>Database: Save Note
    Database-->>API: Return Note ID
    API-->>Editor: Return URL
    Editor-->>User: Redirect to Note
```

## Horizontal Rule

---

## Footnotes

Here's a sentence with a footnote[^1].

[^1]: This is the footnote content.

## Math (if supported)

Inline math: $E = mc^2$

Block math:
$$
\int_{0}^{\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2}
$$

---

## Summary

If you can see all of the above rendered correctly:
- ✅ Text formatting works
- ✅ Lists work
- ✅ Code highlighting works
- ✅ Tables work
- ✅ Mermaid diagrams render
- ✅ Frontmatter is parsed

**Your NotePub instance is fully functional!** 🎉
