---
title: Strings
order: 80
---

## Create a string

Strings can use double or single quotes:

```text
set greeting = "Hello"
set name = 'World'
Cout(greeting + ", " + name)
```

Output:

```text
Hello, World
```

Use `\n` for a new line, `\t` for a tab, and `\\` for a backslash:

```text
Cout("First line\nSecond line")
Cout("Name:\tQelno")
```

Output:

```text
First line
Second line
Name:	Qelno
```

## Join strings and values

When one side of `+` is a string, the other value is converted to text:

```text
set count = 3
Cout("Count: " + count)
Cout("Ready: " + true)
```

Output:

```text
Count: 3
Ready: true
```

Use `Str()` when you want to convert a value explicitly:

```text
set count = 3
Cout("Count: " + Str(count))
```

## Length and indexing

`Len()` returns the number of characters. Indexes start at `0`:

```text
set word = "Qelno"
Cout(Len(word))
Cout(word[0])
Cout(word[4])
```

Output:

```text
5
Q
o
```

## Useful string functions

| Function | Example | Result |
| --- | --- | --- |
| `ToUpper` | `ToUpper("hello")` | `HELLO` |
| `ToLower` | `ToLower("HELLO")` | `hello` |
| `Trim` | `Trim("  hello  ")` | `hello` |
| `Contains` | `Contains("apple pie", "pie")` | `true` |
| `Replace` | `Replace("hello world", "world", "qelno")` | `hello qelno` |
| `Substr` | `Substr("Antigravity", 4, 7)` | `gravity` |
| `Split` | `Split("a,b,c", ",")` | `["a", "b", "c"]` |

`Substr` takes the start index and the number of characters.

`Split` returns an array:

```text
set parts = Split("a,b,c", ",")
Cout(Len(parts))
Cout(parts[1])
```

Output:

```text
3
b
```

## Next steps

Continue with [Arrays](../arrays/) to store ordered lists of values.
