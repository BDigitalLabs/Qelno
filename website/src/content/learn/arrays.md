---
title: Arrays
order: 90
---

## Create an array

An array is an ordered list of values:

```text
set numbers = [10, 20, 30]
Cout(numbers)
Cout(Len(numbers))
```

Output:

```text
[10, 20, 30]
3
```

Arrays can hold different kinds of values:

```text
set mixed = [1, "hello", true]
Cout(mixed)
```

Output:

```text
[1, "hello", true]
```

## Read and change items

Use an index to read an item. Indexes start at `0`:

```text
set numbers = [10, 20, 30]
Cout(numbers[0])
Cout(numbers[2])
```

Output:

```text
10
30
```

Assign to an index to replace an item:

```text
set numbers = [10, 20, 30]
numbers[1] = 99
Cout(numbers)
```

Output:

```text
[10, 99, 30]
```

Reading or writing an index outside the array is an error.

## Add and remove items

`Push` adds an item to the end. `Pop` removes and returns the last item:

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

Calling `Pop` on an empty array is an error.

## Loop over an array

Use `Len` with a `for` loop to visit every item:

```text
set items = [100, 200, 300]

for i = 0 to Len(items) - 1
    Cout(items[i])
end
```

Output:

```text
100
200
300
```

## Arrays are shared

Assigning an array to another variable does not copy it. Both names refer to the same array:

```text
set a = [1, 2]
set b = a

Push(b, 3)
Cout(a)
```

Output:

```text
[1, 2, 3]
```

Use `Clone` when you need an independent copy:

```text
set a = [1, 2]
set b = Clone(a)

Push(b, 3)
Cout(a)
Cout(b)
```

Output:

```text
[1, 2]
[1, 2, 3]
```

Arrays are also passed to functions by reference. Changes made inside a function are visible to the caller.

## Useful array functions

| Function | Purpose |
| --- | --- |
| `Len` | Number of items |
| `Push` | Add an item to the end |
| `Pop` | Remove and return the last item |
| `Contains` | Check whether an item exists |
| `Clone` | Create an independent copy |

## Next steps

Continue with [Input & Output](../input-output/) to read input and control the program flow.
