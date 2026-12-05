---
title: Functions
order: 70
---

## Define and call a function

Use `def` to create a function. Close it with `end`, then call it by name:

```text
def greet()
    Cout("Hello from a function")
end

greet()
```

Output:

```text
Hello from a function
```

## Parameters

Functions can accept values called parameters:

```text
def add(a, b)
    return a + b
end

Cout(add(10, 25))
```

Output:

```text
35
```

The values you pass when calling the function are copied into `a` and `b`.

## Return values

`return` sends a value back to the caller and stops the function:

```text
def square(x)
    return x * x
end

Cout(square(5) + 1)
```

Output:

```text
26
```

A function without `return` returns no value. You can call it as a statement, but you cannot use its result in an expression:

```text
def show(name)
    Cout("Hello, " + name)
end

show("Ada")
```

Output:

```text
Hello, Ada
```

## Recursion

A function can call itself. This is useful for problems that can be broken into smaller versions of themselves:

```text
def factorial(n)
    if n <= 1
        return 1
    end

    return n * factorial(n - 1)
end

Cout(factorial(5))
```

Output:

```text
120
```

## Scope

A variable created with `set` inside a function is local to that function:

```text
def show_local()
    set message = "inside"
    Cout(message)
end

show_local()
```

Output:

```text
inside
```

`message` is not available outside the function.

Functions can also use variables from the outer scope. Assigning to an existing outer variable without `set` updates that variable:

```text
set total = 0

def add_to_total(n)
    total = total + n
end

add_to_total(5)
Cout(total)
```

Output:

```text
5
```

## Next steps

Continue with [Strings](../strings/) to work with text.
