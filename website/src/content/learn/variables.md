---
title: Variables
order: 40
---

## Create a variable

Use `set` to create a variable:

```text
set name = "World"
Cout("Hello, " + name)
```

Output:

```text
Hello, World
```

The `+` operator joins two strings.

## Values

A variable can hold different kinds of values:

- **Number:** `42`, `-7`, `3.14`
- **String:** `"hello"`, `'hello'`
- **Boolean:** `true`, `false`
- **Array:** `[1, 2, 3]`, `["a", "b"]`

Whole numbers and decimal numbers are both reported as `number`:

```text
Cout(TypeOf(42))
Cout(TypeOf(3.14))
```

Output:

```text
number
number
```

There is no `null` literal in the current version. In a simple assignment, unquoted `null` is stored as the string `"null"`; in expressions, it is treated as a variable name.

## Reassign a variable

After a variable is created, you can change its value without `set`:

```text
set score = 10
score = score + 5
Cout(score)
```

Output:

```text
15
```

Use `set` when you create a new variable. Assigning to a name that does not exist yet is an error.

## Strings

Strings can use double or single quotes:

```text
set first = "Hello"
set second = 'World'
Cout(first + " " + second)
```

Output:

```text
Hello World
```

You can join strings and other values with `+`:

```text
set count = 3
Cout("Count: " + count)
```

Output:

```text
Count: 3
```

## Arrays

An array holds an ordered list of values. You can read an item by its index, starting from `0`:

```text
set colors = ["red", "green", "blue"]
Cout(colors[0])
Cout(colors[2])
```

Output:

```text
red
blue
```

Arrays are covered in more detail in a later chapter.

## Next steps

Continue with [Control Flow](../control-flow/) to make decisions in your programs.
