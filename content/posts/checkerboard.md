---
title: Checkerboards, perfect squares, and hyperbolic sine
date: '2026-12-20'
summary: When is the number of rectangles on a checkerboard a perfect square?
tags: [math, puzzle]
showTOC: false
---

Here's an odd little puzzle. Your friend Argyle is an avid collector of checkerboards, but not just any old checkerboard: he only likes _wide_ checkerboards whose width is a multiple of their height.

One day, visiting Argyle's house, out of sheer boredom you start counting the number of rectangles on some of his checkerboards. For instance, there are $30$ rectangles on a $2 \times 4$ checkerboard.

After spending a frankly absurd amount of time counting rectangles, you notice something peculiar: for some checkerboards, the number of rectangles comes out to a _perfect square_. For instance, there are 900 rectangles on a $2 \times 24$ checkerboard, and $900 = 30^2$. However, these special checkerboards are rather elusive: most of the time, the number of rectangles isn't a perfect square, as in the $2 \times 4$ board before.

**Can you describe the shapes of all wide checkerboards for which the number of rectangles is a perfect square?**

We can formulate the puzzle more precisely as follows. A _wide checkerboard_ has dimensions $h$-by-$kh$ where $h \in \mathbb{N}$ is the height and $k \in \mathbb{N}$ is the ratio of the width to the height. We seek a 'nice' description of the pairs $(h, k)$ for which the number of rectangles on a $h$-by-$kh$ checkerboard is a perfect square (for instance, write down a recurrence relation that generates all such pairs).

## A strange connection

Perhaps the statement of the puzzle is not particularly interesting to you in itself. But here is an observation I find strange and beautiful, which significantly added to the mystery of the puzzle when I discovered it. Consider the [hyperbolic sine function](https://en.wikipedia.org/wiki/Hyperbolic_functions) $\sinh$. It turns out that there are certain trigonometric identities that express $\sinh^2(nx)$ using only powers of $\sinh x$. For example,

$$
\begin{align*}
\sinh^2 (2x) &= 4\sinh^4 x + 4\sinh^2 x, \\
\sinh^2(3x) &= 16\sinh^6 x + 24\sinh^4 x + 9\sinh^2 x, \\
\sinh^2(4x) &= 64\sinh^8 x + 128\sinh^6 x + 80\sinh^4 x + 16\sinh^2 x;
\end{align*}
$$

see [OEIS A082649](https://oeis.org/A082649).

Now, suppose that we have a specific height $h$ in mind. For instance, let's only focus on checkerboards with height $h = 2$. In each of the equations above, every time you see $\sinh^2 x$ on the right side, replace it with $h = 2$. So, using the first equation for $\sinh^2(2x)$ as an example, we get

$$
4\sinh^4 x + 4\sinh^2 x \longrightarrow 4 \cdot 2^2 + 4 \cdot 2 = 24,
$$

and, as we saw earlier, the number of rectangles on a $2 \times 24$ checkerboard is a perfect square!

Is this just a coincidence? Let's try the second equation:

$$
16\sinh^6 x + 24\sinh^4 x + 9\sinh^2 x \longrightarrow 16 \cdot 2^3 + 24 \cdot 2^2 + 9 \cdot 2 = 242.
$$

You'll have to take my word for it, but the number of rectangles on a $2 \times 242$ checkerboard is $88\,209$, which is a perfect square since $297^2 = 88\,209$.

One can show that not only does the procedure above always generate perfect-square checkerboards, but in fact all solutions arise in this way. Isn't that simply bizarre?!

## Onto you

I encourage you to play around with the puzzle yourself (warning: it is very hard!)

<details>
<summary>Hint 1</summary>

Let $f(h,k)$ denote the number of rectangles on a $h$-by-$kh$ checkerboard. Find a closed-form expression for $f(h,k)$.

</details>

<details>
<summary>Hint 2</summary>

Show that $f(h,k)$ is a perfect square $\iff$ $k(h+1)(kh+1)$ is a perfect square. Thus we need to solve the Diophantine equation $k(h+1)(kh+1) = z^2$.

</details>

<details>
<summary>Hint 3</summary>

Fix the height $h$. Use substitutions to rewrite $k(h+1)(kh+1)=z^2$ in the form of a [Pell's equation](https://en.wikipedia.org/wiki/Pell%27s_equation) $x^2-Dy^2=1$, where the parameter $D$ depends only on $h$.

</details>

<details>
<summary>Hint 4</summary>

The following is true: for any positive integers $h$, $k$, if $k(h+1)(kh+1)$ is a perfect square, then necessarily $(h+1) \mid k(kh+1)$. Proving this is quite hard but you can do it using Vieta jumping.

</details>

<details>
<summary>Solution</summary>

I claim that

**Theorem.** Fix the height $h$. The valid values of $k$ are in one-to-one correspondence with the solutions of a [Pell's equation](https://en.wikipedia.org/wiki/Pell%27s_equation) $x^2 - 4h(h+1)y^2 = 1$.

As a corollary, using the theory of Pell's equations we can derive, say, an explicit recurrence for the solutions (any other method to solve Pell's equation can be used as well). Moreover, using [the connection between Pell's equation and Chebyshev polynomials](https://en.wikipedia.org/wiki/Pell%27s_equation#Chebyshev_polynomials) and the property $T_n (\cosh \theta) = \cosh (n \theta)$ (where $T_n$ is the $n$th Chebyshev polynomial), we can prove the strange connection to $\sinh$ described earlier in the post.

For a proof of the theorem, see [my answer on Math Stack Exchange](https://math.stackexchange.com/a/5089234/1674765); note that the variable $m$ in the answer corresponds to the height $h$ in this post.

</details>

## History of the puzzle

(Be warned if you are interested in trying the problem: minor spoilers ahead!)

This puzzle, perhaps surprisingly, has some sentimental value to me. When I was in my final year of high school, a kid in the math club I organized asked me this problem. After trying to solve it without much luck (including running various computational experiments), I gave up, searched for the problem online, and found that the original source was a little-known olympiad problem book titled [_Combinatorial Explorations_](https://cms.math.ca/wp-content/uploads/2022/12/ATOM-V-Combinatorial-Explorations.pdf) (2005) by Hoshino and McLoughlin. To my disappointment, there was no posted solution nor any discussion of the problem online...

A year later, still having not made any progress, I set off for the University of Waterloo to begin my undergrad studies, though I kept the problem at the back of my mind. In my first term at Waterloo I shared the problem with some smart people in the enriched math courses I was taking, in hopes they would come up with a solution. No dice.

Several more months passed; it was now summer. On a whim I shared the problem with my now-girlfriend---though she was just a friend at the time :)---and, lo and behold, the next day she sent me an elegant solution. On checking it over, though, I realized there was a gap: at one point, the solution implicitly assumed that if $a(b+1)(ab+1)$ is a perfect square, then $b+1$ divides $a(ab+1)$. It is not at all obvious that this assumption holds---but surprisingly, after extensive computational experiments, it did. Yet we had no proof. At this point, I gave up and posted the assumption as a conjecture on the [Math Stack Exchange](https://math.stackexchange.com/questions/5089072/if-ab1ab1-is-a-perfect-square-then-does-b1-mid-aab1-always-hol) forum. Two days later I received [an ingenious proof](https://math.stackexchange.com/a/5089350/1674765) by user Mastrem there using [Vieta jumping](https://en.wikipedia.org/wiki/Vieta_jumping). At last, the puzzle was solved!

I excitedly tracked down and messaged the kid who had posed the problem to me originally, who was surprised but happy to see his question answered after a mere two years. In addition, I sent an email to the two authors of the _Combinatorial Explorations_ book inquiring about the history of the problem. Some days later, Dr. Hoshino responded and shared that he had created the problem himself two decades ago and only had a partial solution at the time. He was quite happy to see it fully solved---as was I. $\square$
