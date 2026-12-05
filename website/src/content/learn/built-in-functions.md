---
title: Built-in Functions
order: 110
---

## Math

| Function | Example | Result |
| --- | --- | --- |
| `Abs` | `Abs(-7)` | `7` |
| `Sqrt` | `Sqrt(81)` | `9` |
| `Pow` | `Pow(2, 8)` | `256` |
| `Min` | `Min(8, 3)` | `3` |
| `Max` | `Max(8, 3)` | `8` |
| `Round` | `Round(4.6)` | `5` |

`Round` rounds to the nearest whole number. Half values are rounded away from zero:

```text
Cout(Round(4.5))
Cout(Round(-2.5))
```

Output:

```text
5
-3
```

`**` is the operator form of a power; `Pow()` is the function form:

```text
Cout(2 ** 8)
Cout(Pow(2, 8))
```

Output:

```text
256
256
```

## Type conversion

| Function | Example | Result |
| --- | --- | --- |
| `Int` | `Int(9.9)` | `9` |
| `Float` | `Float(10)` | `10` |
| `Str` | `Str(42)` | `"42"` |
| `Bool` | `Bool(0)` | `false` |
| `TypeOf` | `TypeOf(42)` | `"number"` |

`Int` removes the decimal part. It does not round:

```text
Cout(Int(9.9))
Cout(Int(-5.8))
```

Output:

```text
9
-5
```

`TypeOf` reports values as `number`, `string`, `bool`, or `array`:

```text
Cout(TypeOf(3.14))
Cout(TypeOf("hello"))
Cout(TypeOf([1, 2]))
```

Output:

```text
number
string
array
```

`Bool` returns `false` for `0`, an empty string, and an empty array. The strings `"true"` and `"false"` are parsed as booleans; other non-empty values become `true`.

## Strings

| Function | Example | Result |
| --- | --- | --- |
| `Len` | `Len("Qelno")` | `5` |
| `ToUpper` | `ToUpper("hello")` | `"HELLO"` |
| `ToLower` | `ToLower("HELLO")` | `"hello"` |
| `Trim` | `Trim("  hi  ")` | `"hi"` |
| `Contains` | `Contains("apple pie", "pie")` | `true` |
| `Replace` | `Replace("banana", "a", "o")` | `"bonono"` |
| `Substr` | `Substr("Antigravity", 4, 7)` | `"gravity"` |
| `Split` | `Split("a,b", ",")` | `["a", "b"]` |

See [Strings](../strings/) for examples of these functions in use.

## Arrays

| Function | Purpose |
| --- | --- |
| `Len` | Number of items |
| `Push` | Add an item to the end |
| `Pop` | Remove and return the last item |
| `Contains` | Check whether an item exists |
| `Clone` | Create an independent copy |

```text
set items = []
Push(items, "a")
Push(items, "b")
Cout(items)

set last = Pop(items)
Cout(last)
Cout(items)
```

Output:

```text
["a", "b"]
b
["a"]
```

See [Arrays](../arrays/) for more about array behavior.

## Input and output

| Function | Purpose |
| --- | --- |
| `Cout` | Print one value and a new line |
| `Cin` | Read a line of input |
| `Exit` | Stop the program |

See [Input & Output](../input-output/) for examples.

## Next steps

Continue with [Errors](../errors/) to learn how to read Qelno error messages.
