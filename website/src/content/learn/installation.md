---
title: Installation
order: 20
---

## Prerequisites

Qelno requires the [.NET 10 SDK](https://dotnet.microsoft.com/).

Check your installed version:

```bash
dotnet --version
```

The version number should start with `10.`.

## Get the source

Clone the repository:

```bash
git clone https://github.com/BDigitalLabs/Qelno.git
cd Qelno
```

## Build

Build the project from the repository folder:

```bash
dotnet build
```

## Run the REPL

Start Qelno without any arguments:

```bash
dotnet run
```

You should see a prompt like this:

```text
Hello, write some code!
>>>
```

Type Qelno code at the prompt. Type `exit` on an empty line to quit.

## Run a script

Create a file named `hello.txt`:

```text
Cout("Hello, World!")
```

Run it with:

```bash
dotnet run -- hello.txt
```

Output:

```text
Hello, World!
```

The `--` separates the `dotnet run` options from the arguments passed to Qelno. Any plain text file can be used as a script; the file extension does not matter.

## Check the version

```bash
dotnet run -- --version
```

Output:

```text
Qelno v0.6
```

## Next steps

Continue with [First Program](../first-program/) to write and run your first script.
