---
title: Introduction
order: 10
---

Qelno is a small interpreted programming language written in C# and running on .NET 10. You write Qelno code in plain text files, and the interpreter reads and runs them.

> Qelno is currently at **v0.6**. It is an early, experimental release, so the syntax and behavior may change.

## What you can do with Qelno

- Store values in variables
- Do arithmetic and comparisons
- Write conditions and loops
- Define your own functions
- Work with strings and arrays
- Read input and print output

## Two ways to run Qelno

**REPL:** Start Qelno without a file and type code one line at a time. This is useful for trying small examples.

**Script file:** Write your code in a text file and pass the file to Qelno. This is how you run complete programs.

## A quick look

```text
set name = "World"
Cout("Hello, " + name)

for i = 1 to 3
    Cout(i)
end
```

Output:

```text
Hello, World
1
2
3
```

This example uses a variable, string concatenation, a loop, and the `Cout` function. You will learn each of these in the following chapters.

## Next steps

Start with [Installation](../installation/) to build Qelno and run your first program.
