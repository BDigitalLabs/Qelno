---
title: First Program
order: 30
---

## Create a script

Create a file named `hello.txt` and add this line:

```text
Cout("Hello, World!")
```

`Cout` prints a value to the console. Text must be inside quotes.

## Run the script

From the Qelno repository folder, run:

```bash
dotnet run -- hello.txt
```

Output:

```text
Hello, World!
```

The `--` tells `dotnet run` that `hello.txt` is an argument for Qelno, not for the .NET tool.

## Print more lines

Call `Cout` once for each line you want to print:

```text
Cout("Hello")
Cout("from")
Cout("Qelno")
```

Output:

```text
Hello
from
Qelno
```

You can also combine text and values:

```text
set language = "Qelno"
Cout("Hello from " + language)
```

Output:

```text
Hello from Qelno
```

## Add comments

A comment starts with `#` and continues to the end of the line. Comments are ignored by the interpreter.

```text
# This is a comment
Cout("Hello")  # This is also a comment
```

A `#` inside a string is not a comment:

```text
Cout("This # is part of the text")
```

Output:

```text
This # is part of the text
```

## Try it

Create a script that prints your name and the result of a calculation:

```text
set name = "Ada"
Cout("Hello, " + name)
Cout(2 + 3 * 4)
```

Output:

```text
Hello, Ada
14
```

## Use the REPL

You can run the same code without creating a file. Start the REPL:

```bash
dotnet run
```

Then type:

```text
>>> Cout("Hello, World!")
Hello, World!
```

## Next steps

Continue with [Variables](../variables/) to store and reuse values.
