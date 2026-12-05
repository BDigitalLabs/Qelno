---
title: Loops
order: 60
---

## while

Use `while` to repeat a block as long as a condition is true:

```text
set count = 1

while count <= 3
    Cout(count)
    count = count + 1
end
```

Output:

```text
1
2
3
```

The condition is checked before each pass. Make sure something inside the loop changes the condition; otherwise the loop never ends.

## for

Use `for` when you know the range of values you want to visit:

```text
for i = 1 to 3
    Cout(i)
end
```

Output:

```text
1
2
3
```

The end value is included. `1 to 3` runs for `1`, `2`, and `3`.

## step

Add `step` to change the amount added after each pass:

```text
for i = 0 to 6 step 2
    Cout(i)
end
```

Output:

```text
0
2
4
6
```

A negative step counts down:

```text
for i = 5 to 1 step -1
    Cout(i)
end
```

Output:

```text
5
4
3
2
1
```

The step cannot be zero.

## break and continue

`break` stops the loop immediately:

```text
for i = 1 to 5
    if i == 4
        break
    end
    Cout(i)
end
```

Output:

```text
1
2
3
```

`continue` skips the rest of the current pass and moves to the next one:

```text
set i = 0

while i < 5
    i = i + 1

    if i == 3
        continue
    end

    Cout(i)
end
```

Output:

```text
1
2
4
5
```

## Next steps

Continue with [Functions](../functions/) to group reusable code into named blocks.
