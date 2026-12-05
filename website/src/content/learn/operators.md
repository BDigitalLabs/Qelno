---
title: Operators
order: 45
---

## Arithmetic

Use these operators for calculations:

| Operator | Meaning | Example |
| --- | --- | --- |
| `+` | Addition | `2 + 3` → `5` |
| `-` | Subtraction | `10 - 4` → `6` |
| `*` | Multiplication | `3 * 4` → `12` |
| `/` | Division | `10 / 2` → `5` |
| `%` | Remainder | `10 % 3` → `1` |
| `**` | Power | `2 ** 3` → `8` |

```text
Cout(2 + 3 * 4)
Cout((2 + 3) * 4)
Cout(2 ** 3)
Cout(10 % 3)
Cout(5 / 2)
```

Output:

```text
14
20
8
1
2.5
```

Multiplication, division, and remainder are evaluated before addition and subtraction. Use parentheses when you want a different order.

Division produces a decimal result when the numbers do not divide evenly.

## String concatenation

When one side of `+` is a string, the other value is joined as text:

```text
set count = 3
Cout("Count: " + count)
```

Output:

```text
Count: 3
```

See [Strings](../strings/) for more about working with text.

## Comparison

Comparison operators produce `true` or `false`:

| Operator | Meaning | Example |
| --- | --- | --- |
| `==` | Equal to | `5 == 5` → `true` |
| `!=` | Not equal to | `5 != 3` → `true` |
| `>` | Greater than | `5 > 3` → `true` |
| `<` | Less than | `5 < 3` → `false` |
| `>=` | Greater than or equal to | `5 >= 5` → `true` |
| `<=` | Less than or equal to | `4 <= 3` → `false` |

```text
Cout(5 > 3)
Cout(5 == 5)
Cout(5 != 3)
```

Output:

```text
true
true
true
```

Comparisons do not convert between strings and numbers:

```text
Cout("42" == 42)
```

Output:

```text
false
```

## Logical operators

Combine conditions with `and`, `or`, and `not`:

```text
Cout(true and false)
Cout(true or false)
Cout(not true)
```

Output:

```text
false
true
false
```

`and` and `or` use short-circuit evaluation. If the result is already known from the left side, the right side is not evaluated.

## Next steps

Continue with [Control Flow](../control-flow/) to use these operators in decisions.
