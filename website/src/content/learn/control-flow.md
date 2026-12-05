---
title: Control Flow
order: 50
---

## if

Use `if` to run a block only when a condition is true. Close the block with `end`.

```text
set age = 20

if age >= 18
    Cout("Adult")
end
```

Output:

```text
Adult
```

Code inside the block is indented for readability. Qelno uses `end` to find the end of the block.

## else

Add `else` to run another block when the condition is false:

```text
set age = 16

if age >= 18
    Cout("Adult")
else
    Cout("Underage")
end
```

Output:

```text
Underage
```

## elif

Use `elif` to check more conditions in order:

```text
set score = 75

if score >= 85
    Cout("Excellent")
elif score >= 60
    Cout("Passed")
else
    Cout("Failed")
end
```

Output:

```text
Passed
```

Only the first matching branch runs. After it runs, the rest of the chain is skipped.

## Nested conditions

You can put an `if` block inside another block:

```text
set age = 20
set score = 90

if age >= 18
    if score >= 85
        Cout("Accepted")
    else
        Cout("Rejected")
    end
else
    Cout("Underage")
end
```

Output:

```text
Accepted
```

Each `if` needs its own `end`.

## Combine conditions

Use `and`, `or`, and `not` to build larger conditions:

```text
set age = 20
set score = 90

if age >= 18 and score >= 85
    Cout("Accepted")
end
```

Output:

```text
Accepted
```

## Next steps

Continue with [Loops](../loops/) to repeat code without writing it again and again.
