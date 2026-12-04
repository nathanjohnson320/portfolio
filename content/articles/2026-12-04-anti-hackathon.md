---
title = "Antihackathon"
date = "2026-12-04"
description = "On my way out the company held a hackathon. I didn't participate. Some random thoughts I had over this week."
---

So my company this week held a hackathon to test out some new AI platform we built. I won't get into specifics as it's highly customized to the company but since I'm on the way out of the company they put me on support for the week so I could only observe. During this time I noticed a few things.


## Social Coding is Dead

This hackathon was a bunch of solo teams. We had the opportunity to work together but it seems most of the people either took the week off and did a bare minimum demo, or they worked with "a team of agents" (dumbest thing I've heard) to produce some highly abstracted slop garbage. Nobody worked together, everyone was off in their own bubble building.

A little while ago I read a PR comment from Jose Valim on some elixir repo saying something similar, but AI has definitely murdered social coding. Nobody talks to each other anymore. I can kind of understand why and this company the culture has shifted to a purely output based metric guided system of maximum feature development. But it's kind of sad to see this happening outside as well in the open source communities. People are prompting and pushing up their own repos never working with anyone outside of agents. I mean I am no different I literally made my own programming language and multiple applications including this one without talking to anyone else, but I never really worked with anyone on these hobby projects besides myself before so it's not much different.

I don't really know how to solve this other than starting from scratch with a team culture around a shared AI planner. Maybe I'll build a horizon workrooms knockoff with built in AI integration to help whiteboard stuff. Who knows. But I know at my current company (at least until thursday) this isn't going to change anytime soon.

## Ideas are Cheap. Your Time is Not

Another thing I noticed was that because we have I think 50 or 60 people participating we now have 50ish ideas that are pursued and implemented. Some people are putting up multiple ideas during the week long hackathon. Now that people can use AI to crap out every possible idea they have in record time as a PoC with little cost, you have an overwhelming amount of paths to pursue. You really have to slow down and evaluate up front which ideas are worth going down before you waste your time reviewing things that are complete garbage.

You can do this a few different ways I always like the up front chat about ideas usually co-owned by at least one product person. Not saying engineers are bad at product but we tend to fixate on things that don't actually matter. So pulling in someone with a pure product mindset and not really engineering based tends to help guide these discussions. Then you pitch a few different high level ideas, these can be LLM assisted or whatever that's fine, and then settle on the top two that have the most business or user impact. After this go crazy with your AI workflows or whatever it can generate the plan that you then vet and put to implementation. I don't think breaking down these top level tasks into buckets engineers at this point even makes sense though you can have one engineer assigned to each thing and have them roll with it. AI is good enough at this point to do that you don't need your huge team of devs anymore those days are gone.

## AI Environments Need More Thought

If your company has billions of dollars to throw at engineering, this kind of solves itself. You can leverage cloud providers to the gills, maximize your token spend, fly by the seat of your pants and not care about a thing while people yolo slop into the stratosphere. But for regular people who do not have access to billions of dollars, you need to think about how your AI pipeline really works.

### 1. You cannot run in an unsanboxed environment

This is super obvious, but your LLMs cannot run outside a sandbox. Claude / Cursor (Grok Build? gross) / Opencode all kind of operate with some kind of sandbox. You have permissions for what can be executed and when. A lot of people, however, don't actually run these things themselves inside a sandbox resulting in nuked / and hours of system repair. Even more people just roll with auto mode and allow whatever happens to happen. This is not ok.

Some people I've seen mitigate this by offloading execution into isolated containers. That seems to work ok. For me, I actually find myself interacting with agents directly via ACP and specifying explictly which tools it can run. They can still be delegated inside a container, but narrow tool scoping is the only real way I've found this stuff works.

### 2. Git should be separate

This idea I got from Lars from Underjord, but his idea was to actually create a separate git remote that you push to before pushing to your main. The reason being that you can isolate the slop commits before they land on your actual remote and prevent a ton of unnecessary git operations/commits from landing. I like this idea and I actually have a couple variants of private git repositories than I can use for this. Reason I would use my own remote is because I have 3 different computers running local LLM agents on the same codebases so I would need a single sandboxed repo, combine the results, then push up to my main. There may be a different way to think about change control that I can roll with here. I'll noodle on it some more.

### Vendor lockin is (~~stupid~~) bad

This one is super obvious to me but companies seem to not get it. Locking yourself into a single provider for your AI workflows is the most insane thing possible right now. Not to name names, but if your strategy is "roll our entire dev cycle into cloudflare" you are going to end up with an org wide total outage someday. It is guaranteed and there is no contingency plan. You are locked in. Same with cursor/claude/whatever else. If you really want a resilient developer cycle in the end of 2026 you need multi tiered local backed LLM capabilities.

I totally understand companies racking their own servers and strapping them with GLM 5+. I totally understand the crazy people like me duct taping different agents like claude/cursor/opencode together into a fully managed local fallback solution. I will not understand people who dive headfirst into one runtime/platform. That to me is just a narrowsighted solution to a problem that is incredibly easy to solve.


## That's all

I think that's all I have to say about this stuff. Needless to say I won't be attending any of the hackathon follow ups since I'll be gone, but I hope the people who are left maybe put some thought into what is happening culture wise at the company. Otherwise I just see 90% of the staff leaving or being termed by planned obsolesence.
