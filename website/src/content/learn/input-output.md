---
title: Input & Output
order: 100
---

## Print output

Use `Cout` to print a value followed by a new line:

```text
Cout("Hello")
Cout(42)
Cout(true)
```

Output:

```text
Hello
42
true
```

`Cout` takes one value. Passing more than one value is an error. To print several values, join them with `+` first:

```text
set name = "Ada"
set score = 95

Cout(name + ": " + score)
```

Output:

```text
Ada: 95
```

Calling `Cout` with no arguments prints an empty line.

## Read input

Use `Cin` to read a line of text from the user. You can pass a prompt:

```text
set name = Cin("What is your name? ")
Cout("Hello, " + name)
```

Example session:

```text
What is your name? Ada
Hello, Ada
```

`Cin` always returns a string. Convert it when you need a number:

```text
set age = Int(Cin("Age: "))
Cout(age + 1)
```

Example session:

```text
Age: 20
21
```

## Exit a program

`Exit()` stops the program immediately:

```text
Cout("Starting")
Exit()
Cout("This line does not run")
```

Output:

```text
Starting
```

`Exit()` takes no arguments.

## REPL and script files

In the REPL, type `exit` on an empty line to leave:

```text
>>> exit
```

In a script, use `Exit()` when you want the program to stop.

## Next steps

Continue with [Built-in Functions](../built-in-functions/) for a complete list of available functions.
