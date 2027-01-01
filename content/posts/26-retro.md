---
title: '2026 in retrospect'
date: '2026-12-31T00:00:01' # to sort higher than workflow-orchestration
summary: In which I muse about my 2026
tags: [life, retrospective]
---

To cap off a year of renewed activity on this blog, I decided it would be nice to record some of my thoughts on 2026. I anticipate that no one other than me will read this post, but even so it will be fun to look back in a couple years and see what I was doing and thinking.

## Beyond Waterloo: summer and fall

After completing my 2B term at Waterloo, I spent an incredible summer in New York City [interning at Bloomberg](/posts/big-apple-26).

In the fall, I then set off to London, UK for an academic exchange term at [King's College London](https://www.kcl.ac.uk/). (If by chance you happen to read this post and are thinking about an exchange in the UK or at King's specifically, feel free to email me.) Compared to the usual hectic terms at Waterloo and even work terms, I had significantly more free time while on exchange, which I split between an undergraduate research role, writing blog posts, and of course travelling Europe. I have a separate section about my writing activity this year, so I'll just talk about research and travel here. My longtime interest in compilers led me to work with [Dr. Yizhou Zhang](https://cs.uwaterloo.ca/~yizhou/) on _probabilistic programming languages_, a research area at the intersection of compiler design and Bayesian statistics. More specifically, I researched compilation rules extending some of Dr. Zhang's previous work to support a more flexible loop construct. The experience was great fun and I learnt a lot about statistics and probabilistic programming in general, though I'm afraid my biggest insight is that research is hard!

As for travel, besides the UK, I visited four other countries (Switzerland, Italy, Portugal, and Germany). Some highlights and lowlights from these trips:

- In Switzerland, to avoid poor weather in the north (where I was staying), I travelled ~2 hours each way by train daily to the other end of the country. Fortunately, the weather in the south was excellent and I particularly enjoyed the views from the lake town of Lugano.

- In Italy, I spent several charming days in Venice---a tourist destination well worth the hype---and then made my way to Trieste on the coast. Unfortunately, the [bora wind](<https://en.wikipedia.org/wiki/Bora_(wind)>) was in full force during my time in Trieste, reaching speeds of up to 150 km/h. Even so, I was able to find some indoor activities to pass the time, notably visiting the massive cave [Grotta Gigante](https://en.wikipedia.org/wiki/Grotta_Gigante).

- In Portugal, despite rainy weather (starting to notice a trend?) my friend and I were still able to see much of the island of Madeira. I also had some of the best seafood dishes that I can remember there. A distinct lowlight of the trip, however, was when I left my shoes out to dry on the terrace of our Airbnb, only to wake up the next day to find my shoes filled to the brim with water. In my defence, I thought the terrace was covered. I also feel obligated to note that Levent Alpöge announced the proof of the Riemann hypothesis during this trip.

- In Germany, I met [my friend Luca](https://github.com/l-zeuch) in person after many years tinkering on software projects together. Afterward I had a delightful time visiting the 11 different Christmas markets of Lübeck.

I greatly enjoyed my time studying abroad overall. It's a real privilege to both have the time and means to travel freely for an entire term. My main (minor) gripe is that exams at King's occur in January: this poses no logistical problem as exchange students may take them online, but is nonetheless irksome as it means one has to study over the break. Oh well :)

## Blogging more

It was a great year for this blog. I wrote 11 posts totalling around 19,691 words, two of which were quite popular on programming forums. My rant about [the massive size of the Anthropic and OpenAI SDKs](/posts/chonky-sdk/) reached #3 on the front page of Hacker News, and my derivation of [bitap, my favorite string matching algorithm](/posts/bitap/) was well-received on Lobsters. Besides these two, I also recommend my post on [my favorite math puzzle](/posts/checkerboard/).

I've always enjoyed explaining concepts to others, and most of my writing this year follows this theme. Understanding ideas deeply and expositing them coherently are timeless skills, in my opinion. I hope to continue writing regularly on this blog in 2027, though the work terms ahead of me bode poorly for my free time. Nonetheless, I'll do my best.

## Reading list

In December I bought a [Kobo e-ink reader](https://ereader.kobo.com/en-ca/products/kobo-clara-colour). For the past couple of years, I've mostly read blog posts and similar short technical content, but I've wanted to get back into reading long-form content (both fiction and nonfiction) for some time. My new shiny toy seems to have been sufficient motivation to load up on some sci-fi novels and computer science books. Just a few days ago, I completed Adrian Tchaikovsky's excellent post-apocalyptic novel _Children of Time_---which, I'm somewhat embarrassed to admit, is the first piece of fiction I've read in at least the past two years. I'm now starting Liu Cixin's _The Three-Body Problem_[^1], and am slowly working through the following computer science books:

[^1]: it would seem that my entire friend group at Waterloo has read this novel before me

- _Algorithms for Modern Hardware_ by Sergey Slotin
- _Operating Systems: Three Easy Pieces_ by Remzi H. Arpaci-Dusseau and Andrea C. Arpaci-Dusseau
- _Rust Atomics and Locks_ by Mara Bos (I'm in the process of writing a post about memory orderings from a hardware perspective, inspired by some of the content of this book!)
- _Designing Data-Intensive Applications_ by Martin Kleppmann

By the way, if you also happen to own a Kobo, I've been using a really nice [set of fonts](https://github.com/nicoverbruggen/ebook-fonts) optimized for e-reading on Kobo devices by Nico Verbruggen, which I highly recommend.

## LLMs

I don't think it is possible for a programmer to reflect on 2026 without commenting on LLMs in some way, so comment on LLMs I shall. At the start of the year I was exceedingly skeptical of LLMs. People had succeeded primarily in vibecoding flashy demos that fell over the moment you looked at them strangely. Though I believed that LLMs would find their place in serious software engineering and applications eventually, I did not think of them as a paradigm shift.

This all changed in the second half of the year. I now believe that LLMs are the most consequential technology of our time, and also some of the most dangerous. That sounds alarmingly dramatic, so I'll immediately caveat with the following: I have very mixed feelings about what LLMs entail for software engineering and society more broadly. At the moment I think that LLMs have been a net negative for humanity, and I strongly endorse the sentiment in [this excellent recent comment of @sunshowers on Lobsters](https://lobste.rs/s/e7py4w/rust_s_llm_policy_doesn_t_work#c_6n4beb). I have [commented](/posts/llms-and-swe/#prelude) [elsewhere](https://lobste.rs/s/ckfcg1/advent_code_2026#c_ep0jxp) on the profound sense of melancholy I feel knowing that humans are no longer the best at coding.

At the same time, to me there is no denying that LLMs are incredibly capable at coding and superhuman at essentially any verifiable task (including solving math problems, in the sense of generating a correct proof only). I strongly believe that a responsible programmer in any domain will do better work (which does not necessarily mean writing more code) with LLM assistance than without. I find it frustrating that much anti-AI discourse online [hates AI 'cause it's bad instead of 'cause it's good](https://aspiz.uk/essays/dont-hate-ai). There are many valid criticisms of LLMs, but the discourse needs to be grounded in an accurate picture of the current capabilities of LLMs. It's also worth noting that---in the best case---LLMs also have the potential of ushering in an era where everyone in the world, not just programmers, can customize and build deeply personalized software to their desire. I've started down this journey myself and have written various tools that have smoothed over many inconveniences in my life. [LLMs have potential to do good beyond coding too](https://www.seangoedecke.com/the-left-wing-case-for-ai/).

Let me now put the rosy-eyed view aside and write a bit about two aspects of LLMs that concern me. (The list is by no means complete, nor do I claim these are these are the most critical concerns about LLMs.) The first concern I have is [signal collapse](https://thelastsoftwareengineer.substack.com/p/ai-is-causing-signal-collapse-everywhere): LLMs have completely obviated many indicators of high-quality work. One effect is that it is now significantly more difficult to judge whether some new software is worth adopting. I am instinctively hesitant to rely on any new LLM-assisted software---I don't just mean vibecoded software, but also software with significant human involvement that otherwise meet my standard of responsible LLM usage!---because LLMs have made developing new projects cheap. To me, there is little guarantee that the authors will continue to maintain the project long-term even if they're doing a good job now. Another effect of signal collapse relates to entry-level hiring: how do you interview a new grad or a student in this age? I don't envy the job of the folks at tech companies who have to redesign interviews. I'm also not looking forward to doing more poorly designed AI-assisted interviews.

The second concerning aspect of LLMs is simply that as far as I can tell we... don't really seem to know what's going on under the hood. It is astounding that a black box of matrix multiplications has generated a proof of the Riemann hypothesis. So, how did it do it? I'm not sure even the researchers in the labs have an answer for _why_ LLMs exhibit superintelligence (in coding and mathematics). [Earlier this month mech interp expert Neel Nanda resigned from GDM](https://www.theguardian.com/commentisfree/2026/dec/18/google-deepmind-ai-development) on the basis that the labs are developing LLMs too fast for interpretability to catch up. I think that LLMs _can_ be understood, but time is required---time that the labs do not appear to be investing at the moment, and perhaps never will out of fear that some hostile company or government will speed past them. The cat is thoroughly out of the bag, and we are stuck working with jagged superintelligence that we don't fully understand.

On that pleasant note, thanks to everyone who made 2026 a great year! I'll be in San Francisco during the spring and Austin during the summer for work. Please feel free to reach out if you're in the area :)
