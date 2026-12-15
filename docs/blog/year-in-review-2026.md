---
title: 2026 in Review
author:
  - name: Paul Valladares
  - name: James Garbutt
sidebar: false
date: 2026-12-15
head:
  - - meta
    - property: og:type
      content: website
  - - meta
    - property: og:title
      content: 2026 in Review
  - - meta
    - property: og:url
      content: https://e18e.dev/blog/year-in-review-2026
  - - meta
    - property: og:description
      content: A look back at what the e18e community achieved in 2026
  - - meta
    - property: og:image
      content: https://e18e.dev/og/year-in-review-2026.png
---

# 2026 in Review

_December 15, 2026_

![2026 in Review cover image](/og/year-in-review-2026.png)

Back in January, we wrote about [the year ahead](/blog/the-year-ahead-2026). We had a Chrome sponsorship, project leads, a new community show, a new version of the module-replacements data set, and a long list of tooling we wanted to build. A year later, most of it shipped, along with a few things we never planned.

## What we said we'd do

### Module Replacements v3

Most of our plans this year depended on the new schema, and it shipped. After nine betas starting in February, [module-replacements 3.0.0](https://github.com/e18e/module-replacements/releases/tag/3.0.0) landed on July 3rd, followed by five minor releases up to [3.5.0](https://github.com/e18e/module-replacements/releases/tag/3.5.0) on December 2nd.

v3 gave us what v2 couldn't represent:

- Engine constraints, so tools only suggest a replacement your target runtimes support
- [web-features](https://github.com/web-platform-dx/web-features) IDs, validated against the upstream data
- Descriptions and examples for native and snippet replacements, which v2 only had for documented ones

The data set itself also grew a lot. Over the year:

- **537** merged PRs from **50** contributors
- **533** new issues, most of them replacement suggestions
- The number of mapped modules nearly doubled, from around **570** to over **1,000**

### Collaborating with npmx

In March, we [started collaborating with npmx](/blog/npmx-collaboration). npmx now uses our replacement data to flag redundant packages, packages that grew in size or dependencies since the last version, and dependencies that have lighter alternatives, right where people find them. This has already led to cleanup PRs from people who never went looking for e18e tooling.

### e18e & Friends

[@thealexlichter](https://bsky.app/profile/thealexlichter.com) hosted the first episode of [e18e & Friends](/blog/e18e-and-friends) on February 10th, and four episodes have aired so far:

- [E001](https://www.youtube.com/watch?v=I_PkdD7-G-4) with Josh Goldberg, maintainer of typescript-eslint and author of Learning TypeScript
- [E002](https://www.youtube.com/watch?v=MFXMqqKW94g), an in-person panel at Vue Amsterdam on the real-world impact of performance
- [E003](https://www.youtube.com/watch?v=Nyt5YyOqoIY) with Jake Bailey from Microsoft, on porting TypeScript to Go for TypeScript 7
- [E004](https://www.youtube.com/watch?v=L8EdgasdW6w) with Oliver Medhurst, creator of Porffor, an ahead-of-time JavaScript compiler

You can catch up on all of them on our [YouTube channel](https://www.youtube.com/@e18e-dev).

### Framework Performance

The framework tracker went from an idea with imaginary data to a live site at [frameworks.e18e.dev](https://frameworks.e18e.dev), which we [launched in November](/blog/launching-the-framework-performance-project). It tracks dev time and runtime metrics for Astro, Next.js, Nuxt, Pracht, React Router, Solid, SvelteKit, TanStack Start and Void, measured against a plain HTML baseline. With **829** merged PRs this year, it was by far our busiest repo. Big thanks to [@alexanderkaran](https://bsky.app/profile/alexanderkaran.bsky.social) for leading it.

Profiling the test apps also found bugs in the frameworks themselves, and contributors sent the fixes upstream:

- **Nuxt**: a batch of server rendering and initial load fixes landed in Nuxt `4.7.0`. Compared with `4.6.4`, the SSR load test with 1,000 `<NuxtLink>`s went from 134 to 547 requests per second. Client-rendered first contentful paint dropped from 225ms to 106ms, and the initial load went from 80 kB over 14 requests to 61 kB over 3

  ![Nuxt 4.7.0 vs. 4.6.4 on the framework tracker's CI runner: SSR load test with 1,000 links went from 134 to 547 requests per second, client-rendered first contentful paint went from 225ms to 106ms, and the initial load went from 80 kB over 14 requests to 61 kB over 3 requests](/images/nuxt-4-7-2026.png)

- **Solid**: adding Solid 2.0 to the tracker led to three fixes in Solid and Solid Router. In one of them, the single non-ASCII `→` in "View →" made V8 store the whole rendered page as a two-byte string. The Solid 2.0 app's SSR load test went from about 200 to about 390 requests per second under concurrency
- **React**: React Server Components payloads are now parsed with a plain `JSON.parse` and a walk instead of a reviver, [making parsing around 75% faster](https://github.com/react/react/pull/35776) for every framework built on top of it, including Next.js
- **TanStack Router** and **Vue Router**: link rendering fixes found through the tracker's 1,000-link table have been proposed upstream

The full list, with links to every PR, lives on the tracker's [impact page](https://frameworks.e18e.dev/impact/).

### ESLint plugin and CLI

We published the first version of the [ESLint plugin](https://github.com/e18e/eslint-plugin) a week before Christmas 2025. The idea was to catch the things we kept fixing by hand in ecosystem PRs, like a `.sort()` on a copied array that could be a `.toSorted()`, before they ever got merged. In January, it had around 1,000 weekly downloads.

In March, [@antfu/eslint-config](https://github.com/antfu/eslint-config) turned it on by default. By mid-March, weekly downloads had gone from around 16,000 to almost 100,000.

In April, we brought in the `ban-dependencies` rule, so every entry in the module-replacements data set now shows up as a lint warning in your editor. Contributors started sending rules of their own too. [@webpro](https://bsky.app/profile/webpro.nl), the author of knip, wrote nine of them, including `prefer-static-collator` and `no-spread-in-reduce`, and [@tkdodo](https://bsky.app/profile/tkdodo.eu) sent a fix.

Today, the plugin is a dependency of Vite, Sentry, Mapbox GL JS, Leaflet, changesets, lint-staged and knip, among many others, and it passed **1 million** weekly downloads.

![Weekly npm downloads of @e18e/eslint-plugin in 2026, rising from around 1,000 in January to over 1 million in December, with a marker on March 6 when @antfu/eslint-config turned it on by default](/images/eslint-plugin-downloads-2026.png)

The [e18e CLI](https://github.com/e18e/cli) looks at a whole project, its dependency tree, and the runtimes it targets. This year it moved onto module-replacements v3 and learned to read your `engines` field and browserslist config, so it only suggests replacements your targets actually support. It also started suggesting modern syntax through [web-features-codemods](https://github.com/e18e/web-features-codemods). It isn't 1.0 yet. Try the 0.8.0 pre-releases and tell us what breaks.

## New projects

We also started projects that weren't in January's plan:

- [replacements.fyi](https://replacements.fyi), a site for searching the replacements data set, [launched in April](/blog/replacements-fyi-launch)
- [@e18e/deopt](https://github.com/e18e/deopt), tools for tracing and visualizing V8 deoptimizations in Node.js
- [@e18e/mcp](https://github.com/e18e/mcp), an MCP server that advises agents on modern, performant packages
- [e18e/skills](https://github.com/e18e/skills), performance-focused skills for agents, distributed as a Claude Code plugin
- [npm.rest](https://github.com/e18e/npm.rest), an npm registry database and API enriched with extra metadata, still in early development
- [esmodule.com](https://esmodule.com), an introduction to ES modules with CommonJS comparisons and migration guides for esbuild, Rolldown, Rollup and webpack
- [setup-publish](https://github.com/e18e/setup-publish) reached 1.0

## Notable wins

The [ecosystem-issues](https://github.com/e18e/ecosystem-issues) tracker gained 90 new umbrella issues this year, including replacing clipboard packages with the Clipboard API and migrating off Babel 7.

## Milestones

In January, we shared some download milestones from 2025. Here's where those packages are now, plus a couple of new ones:

![Weekly npm downloads in January vs. December 2026: tinyglobby 62M to 340M, tinyexec 36M to 267M, obug 6.7M to 199M, knip 6M to 37M, modern-tar 309K to 30M](/images/milestones-2026.png)

- [tinyglobby](https://www.npmjs.com/package/tinyglobby) reached 340M weekly downloads, up from 62M
- [tinyexec](https://www.npmjs.com/package/tinyexec) reached 267M weekly downloads, up from 36M
- [obug](https://www.npmjs.com/package/obug) reached 199M weekly downloads, up from 6.7M
- [knip](https://www.npmjs.com/package/knip) reached 37M weekly downloads, up from 6M
- [modern-tar](https://www.npmjs.com/package/modern-tar) reached 30M weekly downloads, up from 309K
- [module-replacements](https://www.npmjs.com/package/module-replacements) passed 1.3M weekly downloads
- [@e18e/eslint-plugin](https://www.npmjs.com/package/@e18e/eslint-plugin) passed 1M weekly downloads, less than a year after its first release

## Sponsors

This year, companies started backing ecosystem performance with real money and real infrastructure.

Google Chrome [sponsored us](/blog/the-year-ahead-2026#sponsored-by-google-chrome) in January as part of their Chrome Performance fund. [Depot](https://depot.dev) joined as an infrastructure partner, and every benchmark on [frameworks.e18e.dev](https://frameworks.e18e.dev) runs on their runners, including the Nuxt numbers above. In October, Cloudflare's [Vite Ecosystem Fund](https://blog.cloudflare.com/launching-vite-ecosystem-fund) started sponsoring us too.

If e18e has ever saved you a dependency, a few megabytes or a slow install, our new [sponsors page](/sponsor) is the best way to help the next round of fixes happen.

Thank you to everyone who backed us this year.

## Looking ahead to 2027

We have a lot going on in 2027, let's take a look at some of the big things.

### Framework Performance v2

The Framework Performance project is already heading into its second version!

With the recent launch, the most common question has been: "can you add framework X?". Not every framework is a _meta_ framework, and not every framework aims to fill the same gap as every other. That means our biggest goal now is to grow beyond meta-frameworks and benchmark frameworks on their own too. This means rethinking the site so the results stay readable as the list grows.

On top of that, we have two other focuses: further rendering/interaction benchmarks, and security information. The interaction and rendering benchmarks should show us how each framework holds up with large data sets, while the security information should tell us things like how many CVEs each framework has. [@alexanderkaran](https://bsky.app/profile/alexanderkaran.bsky.social) is collecting all of it in the [v2 roadmap](https://github.com/e18e/framework-performance/discussions/1047), and it's a good place to jump in.

### AI Tooling

On the AI side, we want to make our MCP server and skills more useful, so agents reach for modern, lighter packages by default.

We also want e18e's data to show up in more of the tools people already use, the way it already does in npmx, ESLint and the CLI.

### Baseline Tooling

As part of our push to modernise the ecosystem, we recently added [Baseline](https://web.dev/baseline) tooling to our roadmap!

We're collaborating closely with our friends at Google on this one, and have already made great progress. Big thanks to them for supporting this community :heart:

Baseline tracks when each web feature became available across the core browsers. As per the Baseline documentation, these three stages exist:

- Limited availability: not yet supported across core browsers.
- Newly available: the feature is supported by all of the core browsers.
- Widely available: 30 months have passed since the newly available date.

All of this means we should be able to set a "Baseline target" in our codebase and know if we used something too new without a fallback. For example, we could define our project's target as "widely available" to allow only features which core browsers have supported for at least 30 months.

To that end, our roadmap includes:

- Baseline support to the `@e18e/eslint-plugin` ESLint plugin.
- Baseline information for each framework in the Framework Performance project.

## Get involved

Almost everything in this post started as a message in our Discord. replacements.fyi went from an idea to a live site in a couple of days. The Nuxt and Solid fixes came out of people profiling the framework tracker's test apps and asking why a number looked the way it did. Hundreds of module-replacements entries came from people who spotted a package they didn't need.

You don't need to be a performance expert to help. If you've ever removed a dependency, wondered why an install takes so long, or found a lighter way to do something, you already have something to share.

[Join the Discord](https://chat.e18e.dev), tell us what you're working on, and let's make 2027 even faster.
