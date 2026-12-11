---
title: A slick proof of Cayley-Hamilton
date: '2026-12-10'
summary: A proof of Cayley-Hamilton via generating functions of matrices
tags: [math]
---

The Cayley-Hamilton theorem states that every matrix is a root of its characteristic polynomial. In this short note, I present a particularly slick proof of C-H, which I first saw in the paper ["Markov chains via generating functions"](https://math.dartmouth.edu/~doyle/docs/mc/mc.pdf) by Doyle.

Let $A$ be an $n \times n$ matrix over a commutative ring $R$, and let $\chi_A (x) = \det(xI - A)$ be the characteristic polynomial of $A$. We need to show that $\chi_A (A) = 0$.

The central object in the argument is the matrix $I - xA$. It is related to the characteristic polynomial since $$ \det(I - xA) = x^n \det(1/x \cdot I - A) = x^n \chi_A (1/x) $$
is the reciprocal polynomial of $\chi_A$: that is, the coefficients of $\det(I - xA)$ are the coefficients of $\chi_A$ in reverse order. We'll see why this is important at the end.

Regard $I - xA$ as an element of $R [[x]]^{n \times n}$, the ring of matrices over formal power series in $x$. Then $I - xA$ is invertible with
$$ (I - xA)^{-1} = I + xA + x^2 A^2 + \cdots. $$
On the other hand, since the inverse of a matrix is equal to its adjucate divided by its determinant,
$$ (I - xA)^{-1} = \frac{1}{\operatorname{det} (I - xA)} \operatorname{adj} (I - xA). $$
Comparing the two display equations and rearranging gives
$$ \det(1 - xA) (I + xA + x^2A^2 + \cdots) = \operatorname{adj}(I - xA). \tag{1} $$
From the Leibniz formula for the determinant, we deduce that $\det(I - xA)$ is a polynomial of degree at most $n$, and similarly the entries of the matrix $\operatorname{adj}(I - xA)$ have degree at most $n-1$. Interpret (1) as an equality in $R^{n \times n}[[x]]$ and compare coefficients on $x^n$. Recalling that $\det(I - xA)$ is the reciprocal polynomial of $\chi_A$, we find that the coefficient of $x^n$ on the left side is $\chi_A (A)$. But on the right side $\operatorname{adj}(I - xA)$ has degree at most $n-1$, whence $\chi_A (A) = 0$. We are done. $\square$
