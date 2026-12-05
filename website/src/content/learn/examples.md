---
title: Examples
order: 130
---

These complete programs combine the topics from the guide. Save an example to a text file and run it from the Qelno repository folder:

```bash
dotnet run -- example.txt
```

## Factorial

This example uses recursion to calculate factorials:

```text
def factorial(n)
    if n <= 1
        return 1
    end

    return n * factorial(n - 1)
end

for i = 0 to 6
    Cout(Str(i) + "! = " + factorial(i))
end
```

Output:

```text
0! = 1
1! = 1
2! = 2
3! = 6
4! = 24
5! = 120
6! = 720
```

The function calls itself with a smaller value until it reaches `1`.

## FizzBuzz

This example uses a loop, conditions, and the remainder operator:

```text
for i = 1 to 15
    if i % 15 == 0
        Cout("FizzBuzz")
    elif i % 3 == 0
        Cout("Fizz")
    elif i % 5 == 0
        Cout("Buzz")
    else
        Cout(i)
    end
end
```

Output:

```text
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

Numbers divisible by both `3` and `5` print `FizzBuzz` first. The other branches handle multiples of `3` and `5`.

## Array total and average

This example loops over an array and calculates a total and an average:

```text
set numbers = [10, 20, 30, 40]
set total = 0

for i = 0 to Len(numbers) - 1
    total = total + numbers[i]
end

set average = total / Len(numbers)

Cout("Total: " + total)
Cout("Average: " + average)
```

Output:

```text
Total: 100
Average: 25
```

If the total does not divide evenly, Qelno prints a decimal result.

## Simple calculator

This example reads two whole numbers and an operator:

```text
set left = Int(Cin("First number: "))
set operator = Cin("Operator (+ - * /): ")
set right = Int(Cin("Second number: "))

if operator == "+"
    Cout(left + right)
elif operator == "-"
    Cout(left - right)
elif operator == "*"
    Cout(left * right)
elif operator == "/"
    if right == 0
        Cout("Cannot divide by zero")
    else
        Cout(left / right)
    end
else
    Cout("Unknown operator")
end
```

Example session:

```text
First number: 10
Operator (+ - * /): +
Second number: 5
15
```

The program uses `Int` because `Cin` returns a string. It also checks for division by zero before dividing.

## Next steps

You have completed the guide. Return to the [Learn](../) page to see all available chapters.
