---
title: On human-readable code and LLMs
date: '2026-12-19'
summary: My guiding principle for writing human-readable code, and whether such details still matter in the age of LLMs
tags: [programming, llms]
showTOC: false
---

In this post, I want to describe my personal guiding principle on how to design code for human understandability.[^1] I also comment on why I think human-readable code remains important, even as LLMs become increasingly capable at writing correct and efficient programs.

[^1]: I don't claim any originality for this principle. Nonetheless, I decided it would still be useful to write up my take on it so that I have something to refer to in discussions.

## The golden rule

My golden rule is that one should minimize the amount of auxiliary information or context required to reason about any given component of the system. I am deliberately being vague when I say "component"---this could describe anything from a single function to an entire module or service; the principle applies generally. From this rule one can derive many useful and well-known corollaries:

- Components should be loosely coupled, so that one need not poke into another module's implementation details to reason about the current one.
- Relatedly, components should have clearly defined interfaces. Moreover, the interface should be designed to minimize surprising behavior and be difficult to misuse, so that even if one does not fully read the contract and operates purely by intuition everything usually still works out.
- Components should enforce strong invariants, encoded in the type system when possible (as in the famous ["Parse, don't validate"](https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/) maxim). Often, a weakly enforced or implicit invariant leads to an apparent missing case in code, requiring one to explore additional parts of the system to understand why the case is not handled and why everything still works out.
- Components should have high internal cohesion, so that related code lives in the same place and one need not jump around to understand some behavior of the system.
- Pure computation should be separated from side effects, so that one can reason about a function from only its inputs and outputs.

Broadly speaking, the key benefit of the rule is that it enables reasoning about systems locally, instead of having to keep everything in your head all the time. It is almost tautological in a sense: code is easier to reason about when we design the system to minimize the amount of information needed to reason about the code!

The rule also helps inform where to focus review: we should devote additional attention toward changes that have an disproportionately large impact on how we reason about future code. One consequence is that if we consider the dependency graph of our systems, changes to a node at the center of the graph deserve special attention. An example of a central component of this kind is the module that defines the data model of your system. It might even make sense to bikeshed every single name in such a module, since the vocabulary chosen there will be used in almost all other code in your project. In contrast, a change to a leaf node which no other nodes depend on requires less careful review.

## Does it even matter?

One might ask whether there will come a point where we don't need to read any code at all. Indeed, some argue that we are already past this point: that is, we should be able to view software as a black box and need only review the final output. See for instance ["Farewell to human readable code"](https://csailmit.substack.com/p/farewell-to-human-readable-code). While I think this perspective has merit in certain settings, I don't think that it is tenable in general. I believe that human understanding will always be required for certain critical systems, if only perhaps for liability reasons, and [even the very best of abstractions are leaky](https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/). In the course of (say) refining a new feature, understanding why the system behaves in a certain way, or fixing a bug, we will inevitably be exposed to some implementation details that we must understand to make progress, even if the LLM is doing all the coding. (One case where this is unavoidable is when the code is already essentially the most compact representation of the underlying behavior possible. For instance, consider the implementation of a complex policy with many different cases: a natural language description is unlikely to be substantially easier to grok than the code.)

An increasingly popular counterpoint is that, instead of reading the code, we (or our LLM agents) can use formal methods to prove properties of the implementation, and then we need only read the specification. In this way the specification acts as a kind of perfectly accurate abstraction over the implementation. I agree that formal methods are incredibly powerful when applicable. Nonetheless, formal methods are far from a panacea, for two key reasons. First, formal methods are most useful when the properties of interest are easily stated and fully cover the intended behavior of the system. Although this is the case for certain domains such as standard library code, it is far trickier to come up with a set of general properties that cover the behavior of typical application software, especially accounting for side effects and interactions with other systems. (To use a project I'm familiar with as an example, I don't see how one would formally specify the behavior of a large Discord bot such as [YAGPDB](https://yagpdb.xyz) in a sufficiently complete way that would obviate code review.) The second and perhaps more obvious problem with formal methods is that specifications are themselves code that we must review. When the specification itself becomes large and sprawling, we must find ways to organize it for ease of review---and so we are back where we started.

For these reasons, I believe that ensuring that software remains structured in an understandable way _at some level_ to a human is still important, and will remain important for the foreseeable future---barring the distinctly sci-fi future where LLMs are able to beam perfect understanding right into our brains. In turn, the best way to understand the software is to continue reading new changes and continually update one's mental model of the system, though certainly the level of abstraction at which we review might rise.
