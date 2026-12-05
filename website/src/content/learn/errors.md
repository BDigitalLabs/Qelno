---
title: Errors
order: 120
---

When Qelno finds a problem, it prints an error and stops. The message tells you where the problem was found and what went wrong.

## How to read an error message

An error looks like this:

```text
Error [Line 3] | The divisor cannot be zero: 10 / 0
```

- `Error` means that something went wrong.
- `[Line 3]` is the line where Qelno detected the problem.
- The text after `|` explains the problem.

For a missing `end`, the line number may point to the line where the block started, not to the end of the file.

In a script, Qelno stops at the first error. In the REPL, it prints the error and continues running. REPL errors usually do not include a line number.

## Syntax errors

Syntax errors are found before the program runs. In a script, no code runs when a syntax error is found.

Examples:

- A block is missing its `end`.
- `break` or `continue` is used outside a loop.
- A function definition is invalid.
- A reserved name or built-in function name is reused.

## Runtime errors

Runtime errors happen while the program is running. Output printed before the error is still visible.

Examples:

- Using a variable that was not created.
- Calling a function that does not exist.
- Dividing by zero.
- Calling a function with the wrong number of arguments.
- Reading an array index that is out of range.
- Recursing too deeply.

## Error message reference

| Message | Meaning |
| --- | --- |
| `Invalid syntax: 'end'` | A block is missing an `end` or is structured incorrectly |
| `Variable not found: 'name'` | The variable has not been created or its name is misspelled |
| `Function not found: 'name'` | The function has not been defined or its name is misspelled |
| `The divisor cannot be zero` | A division or remainder operation uses zero as the divisor |
| `Invalid parameter count for function` | A function was called with the wrong number of arguments |
| `Invalid value` | A value has the wrong type, an index is out of range, or a function returned no value |
| `Maximum call depth (500) exceeded` | A recursive function keeps calling itself without stopping |

## Examples

### Missing end

```text
if true
    Cout("Hello")
```

Error:

```text
Error [Line 1] | Invalid syntax: 'end'
```

Qelno expected an `end` for the `if` block that starts on line 1.

Correct version:

```text
if true
    Cout("Hello")
end
```

### Undefined variable

```text
Cout(name)
```

Error:

```text
Error [Line 1] | Variable not found: 'name'
```

Create the variable before using it:

```text
set name = "Ada"
Cout(name)
```

### Division by zero

```text
set result = 10 / 0
```

Error:

```text
Error [Line 1] | The divisor cannot be zero: 10 / 0
```

Make sure the divisor is not zero:

```text
set divisor = 2
set result = 10 / divisor
Cout(result)
```

### Wrong number of arguments

```text
def add(a, b)
    return a + b
end

Cout(add(1))
```

Error:

```text
Error [Line 5] | Invalid parameter count for function: 'add'
```

`add` expects two arguments, but it received one:

```text
Cout(add(1, 2))
```

## Debugging checklist

When you see an error:

1. Read the line number first.
2. Check that every block has a matching `end`.
3. Check the spelling of variable and function names.
4. Check that function calls use the correct number of arguments.
5. Check that divisors are not zero.
6. Check that array indexes are inside the array.
7. Make sure recursive functions have a stopping condition.

## Next steps

Continue with [Examples](../examples/) to see complete programs that combine these topics.
