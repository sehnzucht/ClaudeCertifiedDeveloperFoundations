# claude code certificate  (CCDV-F)

| Exam area | Weight | What to understand |
| --- | --- | --- |
| Applications and Integration | **33.1%** | API integration, requirements, streaming, batches, caching, errors, and deployment decisions |
| Model Selection and Optimization | **16.8%** | Choosing a model and balancing quality, cost, latency, and context limits |
| Agents and Workflows | **14.7%** | Agent loops, tools, subagents, memory, and when to use an agent versus a fixed workflow |
| Prompt and Context Engineering | **11.0%** | Prompt structure, examples, context management, structured output, and defensive parsing |
| Tools and MCPs | **10.6%** | Tool calls, tool errors, MCP servers, and choosing between tools, Skills, and MCP |
| Security and Safety | **8.1%** | Prompt injection, untrusted content, permissions, secrets, privacy, and guardrails |
| Claude Code | **3.1%** | Rules, Skills, agents, memory, commands, settings, and session features |
| Evals, Testing, and Debugging | **2.6%** | Testing behavior, evaluating quality, and troubleshooting |

---

claude code certificate  **(CCDV-F)**

- **Zero-shot:** give instructions, with no examples.
- **One-shot:** include one example of the desired result.
- **Multi-shot:** include multiple examples to show the pattern

Each example you add costs tokens on every call and consumes context budget, so the choice trades quality against cost. Reach for zero-shot when the task is simple and the output shape is obvious. Move to one-shot or multi-shot when the output has a specific structure, casing, or edge case that a description keeps missing. Often one or two correct examples usually fix the issue faster than another paragraph of instructions. The general discipline, which Module 2 reinforces, is to add the smallest amount of prompt that produces a reliable result.

**How your app calls Claude**

Your app can use an **SDK**, which wraps common API requests in a programming-language library, or call the **REST API** directly over HTTP.

Then choose the response pattern:

- **Synchronous:** send a request and wait for its response. Good when your app needs the answer in the current interaction.
- **Streaming:** receive parts of the response as they’re generated, so the user can see progress before Claude finishes.
- **Async or background work:** run tasks without making the user wait on the current screen.
- **Message Batches:** submit many independent requests for later processing. Useful for bulk work where immediate answers aren’t needed.

One distinction to remember: **async code** describes how your program handles waiting; **Message Batches** is a separate API pattern for processing a large set of requests together.

**A quick example**

Suppose a Hearst site wants Claude to summarize reader feedback.

1. Your app sends the instructions and feedback to Claude.
2. The input and expected response consume tokens.
3. You choose a model that fits the quality and latency needs.
4. If you need summaries while an editor is waiting, make a synchronous or streaming request.
5. If you’re summarizing thousands of comments overnight, use a batch.
6. Since outputs can vary, test that each summary meets your requirements rather than comparing it against one exact string.

### **Tokens: the unit of input, output, and cost**

Claude does not read characters or words directly. It reads **tokens**, and the characters-per-token average depends on the tokenizer of the model at hand and differs between model generations. Treat any chars-per-token rule of thumb as model-dependent and confirm current tokenizer behavior at build time. Everything the model processes is counted in tokens: your prompt, the conversation history, tool definitions, tool results, and the response the model generates. Tokens are the unit of both pricing and budget, so when you estimate what a feature costs or whether an input fits, you are counting tokens, not words. A useful habit is to think in tokens, since that is the unit the API bills in and the context window measures.

### **The context window: a fixed budget**

The **context window** is the total number of tokens the model can take in for a single request. It holds everything at once: the system prompt, the full conversation so far, any documents you inject, every tool result, and the model output. It is a fixed budget with two distinct edge behaviors. A request whose input is already larger than the window is rejected with a validation error before generation begins. A request that fits on input can still reach the ceiling during generation. Current models then stop and return the output generated so far with a model_context_window_exceeded stop reason rather than raising an error. Either way, keeping a long session running requires the application to trim or summarize history before each call. In development, the window rarely fills because test inputs are short. In production, on the other hand, longer inputs and more turns fill the window faster. This is the failure Module 2 explores in detail.

### **Sampling: why the same prompt can give different answers**

A language model does not pick one fixed next token. At each step it produces a probability distribution over possible next tokens and then **samples** from it. Settings, such as temperature, shape that distribution: a lower temperature concentrates probability on the most likely tokens and makes output more repeatable, while a higher temperature spreads it out and makes output more varied. Because the choice is sampled rather than fixed, the same prompt run twice can return different wording even when both answers are correct. This is a property of how the model generates. Note that sampling controls are model-dependent: the newest Claude models do not accept non-default sampling parameters. Setting temperature, top_p, or top_k returns a 400 error, and behavior on those models is steered through prompting instead. Even where temperature is accepted, temperature 0 makes outputs more repeatable but does not guarantee identical outputs across calls. Confirm current parameter support in the API reference at build time.

### **Non-determinism: what it means for testing and evals**

**Non-determinism** is the primary consequence of sampling: identical inputs do not guarantee identical outputs. That changes how you test a Claude feature. A test that asserts the exact text of a response will be inconsistent, because the model can express the same correct answer many ways. Instead, assert on the property that must hold: a required field is present, a value is in range, the structure parses. When you need to judge meaning rather than structure, use an eval with a model-graded judge. This is why the course treats evals as the standard for knowing a feature is correct, and why Module 3 builds that capability.

### **The Claude model family**

Claude is a family of models that currently spans four tiers: Fable, Opus, Sonnet, and Haiku. Each model represents a different tradeoff across cost, latency, and capability. Sonnet is the balanced default for most production workloads. Haiku is built for speed and cost efficiency on tasks that fit its capability envelope. Opus handles demanding work above the Sonnet envelope, and Fable is the most capable tier, built for the most demanding reasoning, coding, and agentic work where maximum intelligence is the priority. The practical default is to start with Sonnet, move up a tier only when an eval shows the current tier missing your quality bar, and move down to Haiku only when an eval shows the quality drop is acceptable for the task. Confirm the current model lineup and identifiers against platform.claude.com/docs at build time, since the Claude family is evolving.

### **Reasoning modes are a separate setting from model choice**

Choosing which model to run is one decision. Whether the model reasons before answering is a separate decision you make per call. On current models the reasoning mode is adaptive thinking: the model decides when and how much to think, and you tune depth with an effort setting rather than a fixed token budget (the older budget_tokens control is deprecated and, on the newest model generations, returns a 400 error). Thinking content is omitted from responses by default on the newest models. Request summarized display when you need to show it. Reasoning earns its cost on hard, multi-step problems and is wasted on lookups and classification. The key point for this module is that the two levers compose: model choice picks the family member, while the reasoning mode is configured per request. Per-model defaults differ (some of the newest models think adaptively by default or always), so confirm the current thinking defaults for your model at build time.

| Model | Best for | Thinking mode |
| --- | --- | --- |
| **Haiku** | Simple, fast, high-volume tasks like classification or extraction | Adaptive thinking; generally the quickest and most cost-efficient |
| **Sonnet** | Everyday tasks needing a good balance of speed and capability | Adaptive thinking; a strong general-purpose choice |
| **Opus** | Complex coding, reasoning, and agentic tasks | Adaptive thinking; use when the task needs deeper reasoning |
| **Fable** | The hardest reasoning and long-running agent tasks | Adaptive thinking; use when Opus is not capable enough |

### **How a developer reaches Claude: SDK versus raw REST**

At its core, Claude is reached over an HTTP REST API: your code sends a request to an endpoint with your API key and a JSON body, and reads a JSON response back. You can call that endpoint directly with any HTTP client. More commonly you use an official SDK, available for Python and TypeScript among others, which is a thin convenience layer over the same REST API. It handles authentication, request construction, retries, and response parsing so you write less boilerplate. The SDK and raw REST reach the same API and the same model. The SDK saves you from assembling requests by hand. Module 2 builds against the SDK and the Messages API, which sits on this same foundation.

A **synchronous** request is the simplest pattern: you send the request and wait for the complete response to come back in one piece, then act on it. That is fine for short responses and backend jobs where no one is waiting. When a response is long or a user is watching, **streaming** sends the response in pieces as the model generates it. Output appears immediately rather than after a blank-screen wait, and your code reassembles the pieces into the final message. Claude exposes streaming over the same HTTP connection using server-sent events

### **Asynchronous patterns for high-volume work**

Two patterns address high-volume work, and they solve different problems.

The Python SDK exposes an async client (AsyncAnthropic) that uses non-blocking async/await to make API calls without tying up your application thread. In the TypeScript SDK the standard Anthropic client is Promise-based, so you await calls directly. There is no separate async client class. Either way the request still returns in real time, but your application can handle other work while it waits. This is the right pattern when you need concurrency without blocking.

The Message Batches API is a separate pattern for bulk offline workloads. You submit a large set of requests in one call, receive an identifier, and poll for completion. Batch jobs can take up to 24 hours to complete and run at a lower per-token cost in exchange for that latency. This suits offline pipelines, evaluation runs, and bulk jobs where no user is waiting on each result and cost matters more than turnaround time.

---

# **Production-Grade Prompting, Agents & Tool-use — Second Module — Kinda Heavy**

Writing code that uses Claude is different from using Claude to write code. This module addresses everything beyond basic interactive use, including tool schemas, context management, and agent loops, so you can programmatically integrate Claude, ensure reliable output handling, and deploy a robust production solution.

| Technique | What it does | Example use |
| --- | --- | --- |
| **System prompt** | Sets the assistant’s role, behavior, and overall rules for the conversation. | “You are a support assistant. Answer using the provided help articles.” |
| **XML tags** | Labels parts of a prompt so Claude can distinguish instructions, context, and user input. | `<instructions>Summarize the text.</instructions><text>...</text>` |
| **Few-shot examples** | Shows Claude examples of the input and the kind of answer you want. | Provide two sample support tickets with the preferred summaries. |
| **Output constraints** | Limits the response to a required format or structure. | “Return only JSON with `issue` and `priority` fields.” |

### Diagnosing prompt failures

Don’t just add more wording. Identify what’s missing and add the specific fix:

| What goes wrong | Add this |
| --- | --- |
| Wrong response format | **Output constraint** that specifies the exact shape |
| Scope or tone drifts | **Clearer system prompt** with lasting rules |
| Claude invents an unexpected structure | **Few-shot example** showing the desired pattern |
| It fails on unusual inputs | **Constraint or example** covering that edge case |

**Key idea:** Diagnose the failure first, then add the missing structure.

- System prompts carry the behavioral contract for the whole session. Write them once and treat them as your persistent instruction layer. They define Claude’s role, the output format, and any rules that must not change between conversations.
- XML tags are used when the prompt mixes inputs with instructions. A prompt that asks Claude to debug code using provided documentation is a good example; without tags, the code and the documentation look the same to Claude — Wrap them with descriptive tag names like `<my_code>` and `<docs>` and the boundary becomes unambiguous. You do not need to use official XML tag names; descriptive names that match your content work best.
- Few-shot examples are considered useful because they show rather than just tell. Instead of trying to describe the exact format you want, you provide one correct input-output pair and let Claude infer the pattern. To use this, wrap examples using consistent XML structure, for instance `<sample_input>` and `<ideal_output>`, so the boundary between example and prompt is clear. You can use some examples from your highest-scoring evaluation outputs rather than writing them from scratch.
- Output constraints are the last line of defense before Claude’s response reaches your parser. You should specify exactly what you need, including field names, types, length limits, whether to include preamble, and what to do when data is absent. Use structured output features in cases when the format must be machine-readable.

**Structured outputs**

Structured outputs use a **JSON schema** to constrain Claude’s response, making it more reliable for production than asking for JSON in the prompt.

- **JSON outputs:** Constrain Claude’s final response to match a schema. Use when your application needs structured data.
- **Strict tool use:** Set `strict: true` on a tool so its arguments match the tool’s schema before your code runs.

**Trade-offs and limits:** The first request with a new schema may be slower because the API compiles it; schema instructions add some input tokens. Always check `stop_reason`: refusals and `max_tokens` truncation can still prevent a complete schema-matching result. Structured outputs are incompatible with assistant message prefilling.

**Takeaway:** Use schemas when downstream code depends on the exact shape; still handle refusals and truncated responses.

```flow
System:
You classify support tickets. Use only information in the ticket.
Return exactly these fields:
Category: technical, billing, or account
Urgency: urgent or not urgent
Summary: one sentence

Mark a ticket urgent if it describes a production outage, a security issue, or explicitly asks for immediate help. Otherwise, mark it not urgent. Do not invent details.

User:
<examples>
  <example>
    <ticket>I lost access to my account. This needs to be resolved immediately.</ticket>
    <output>Category: account, Urgency: urgent, Summary: The user lost access to their account.</output>
  </example>
  <example>
    <ticket>My VPN stopped working. Can we fix it? It is not urgent.</ticket>
    <output>Category: technical, Urgency: not urgent, Summary: The user's VPN stopped working.</output>
  </example>
</examples>

<ticket>
My API key stopped working after I rotated it last night. I have a production deployment that is failing. This needs to be fixed immediately.
</ticket>
```

**Extended thinking —** 

Extended thinking lets Claude spend extra effort before answering. Current models use **adaptive thinking**, where the model adjusts its reasoning to the task; you control depth with an **effort setting**, not the older `budget_tokens` parameter.

Thinking may be returned separately from the final answer, and its content is hidden by default on newer models unless you request a summary. It costs tokens, so use higher effort for complex tasks and keep it low or off for simple ones.

**Extended thinking: when to use it**

- **Use it** for complex, multi-step reasoning or plans involving several tool calls. Match the effort to the task.
- **Skip it** for simple lookups, classification, extraction, and formatting; a clear prompt is usually enough.
- **With tools:** return every thinking block unchanged in the next API request, including redacted blocks, or the request may be rejected.
- **Trade-off:** more reasoning can improve difficult tasks, but adds token cost and tool-loop complexity.

Model choice is a separate decision from whether to use extended thinking.

### Tool-use flow

1. **Define the tool**
    
    Provide a name, description, and input schema so Claude knows what the tool does and when to use it.
    
2. **Send the request**
    
    Your code sends Claude the user’s message along with the tool definition.
    
3. **Claude requests a tool call**
    
    Claude returns a `tool_use` block with the tool name, a unique ID, and the arguments. The response’s `stop_reason` is `tool_use`.
    
4. **Run the tool**
    
    Your code executes the requested action. Claude’s turn has ended, so your code starts a new API request to continue.
    
5. **Send back the result**
    
    Add the tool’s response as a `tool_result` block linked to the original tool-use ID.
    
6. **Claude continues**
    
    Claude uses the result to make another tool call or provide a final answer.
    

## Message blocks in a tool-use conversation

A tool-use conversation is made of **structured content blocks**, not just plain text. Assistant and user turns can each contain a list of blocks.

| Block | What it contains | What your code must do |
| --- | --- | --- |
| **Text** | Claude’s prose response | Preserve it as part of the assistant turn. Claude may return text and a tool call together, so keep the full content array in conversation history. |
| **`tool_use`** | The tool name, a unique ID, and the input arguments Claude wants to pass to the tool | Execute the tool call, then provide a matching result in the immediately following user turn. |
| **`tool_result`** | The tool’s result, the matching `tool_use_id`, and optionally `is_error: true` if the tool failed | Set `tool_use_id` to the exact ID of the call that produced the result. |
| **Thinking** | Claude’s reasoning, when extended thinking is enabled | Pass the block back unchanged in later requests. This also applies to redacted thinking blocks. |

### Required sequence

1. Claude returns an assistant turn containing one or more `tool_use` blocks.
2. Your code runs each requested tool.
3. Your next API request includes a user turn with a `tool_result` for **every** `tool_use` block from that assistant turn.
4. Claude uses the results to continue—by calling more tools or giving a final response.

### Important rules

- Every `tool_result` must reference its original call using the exact `tool_use_id`.
- All results must appear in the **immediately following user turn**. Missing results, mismatched IDs, or out-of-order turns cause API validation errors.
- An assistant turn can contain both text and tool calls. Preserve the **entire assistant content array**; dropping the text block can corrupt the context for the next turn.
- A tool failure can be returned with `is_error: true`.
- When extended thinking is enabled, preserve thinking blocks exactly as received—including redacted blocks. Editing, summarizing, or removing them can invalidate their signatures and cause the API to reject the request.

**Key invariant:** Preserve Claude’s complete assistant turn, then return a correctly matched `tool_result` for every tool call in the next user turn.

### **Schema anatomy: What Claude reads to make a tool selection decision**

### Schema design for tools

The schema tells Claude **which tool to choose, what arguments to provide, and whether it has enough information to call it**. Vague or incomplete schemas can lead to wrong tool choices, malformed inputs, or unnecessary call loops. Design for these five decisions:

| Decision | How to handle it | Why it matters |
| --- | --- | --- |
| **Subtask dependency** | Run dependent calls in sequence so Claude can use the first result to build the next call. Independent calls can run in parallel; Claude models generally do this by default. Use `disable_parallel_tool_use` to force one call per turn. | The schema and turn structure must reflect whether calls depend on earlier results. |
| **Required fields** | Put a field in `required` only if the call cannot make sense without it. | Requiring every field can make Claude invent values it does not know. |
| **Optional fields** | Leave fields optional when they have sensible defaults or when leaving them out is meaningful. Set defaults in your function signature. | Optional fields let Claude omit unknown information instead of guessing. |
| **Description length** | Write about **3–4 sentences per tool** explaining what it does, when to use it, and what it returns. Include valid input examples when formatting matters. | Too little detail makes tool choice ambiguous; too much can bury the trigger conditions. |
| **Overlapping parameter types** | If tools accept the same parameter shapes, use each description to clearly name its domain or intended trigger. | Claude routes mainly by tool name and description, with parameter types as a secondary clue. Similar signatures make clear descriptions especially important. |

### **Worked example: A schema that causes wrong-tool selection and the fix**

*This is an illustrative example based on common patterns observed in tool-use implementations. Tool names, descriptions, and test results are constructed to demonstrate the selection-disambiguation principle, not drawn from a specific production system.*

A developer registers two tools, including `search_knowledge_base` and `get_cached_result`. The tool names are distinct, but Claude’s tool selection weighs descriptions heavily; when descriptions overlap, name alone is not sufficient to disambiguate. Both have descriptions that start with "use this to find information." Without exclusion conditions, Claude frequently selected the wrong tool on ambiguous inputs during development testing.

The problem is that both descriptions look identical to Claude at the point where the selection decision is made. The fix is adding an additional sentence per description:

search_knowledge_base: "Use this to search the knowledge base when the user asks a question that requires looking up current information. Do not use this if the result of a prior search in this session already covers the question."

get_cached_result: "Use this to retrieve a result that was already fetched during this session. Only use this if search_knowledge_base was called earlier in this conversation for the same query."

The exclusion conditions give Claude a decision rule rather than two identical-looking options. These conditions rely on complete conversation history being passed in each request. If prior turns are truncated or dropped, Claude cannot evaluate them and the exclusion logic silently fails.

Every additional tool you register increases the surface area Claude has to reason over, so this discipline only pays off when the underlying tools are distinct. The table below shows where exclusion-condition disambiguation helps and where a different approach is warranted

### **MCP as an alternative to writing tools**

- **MCP** is a standard way to connect Claude to tools hosted by MCP servers. The server provides the tool definitions and handles the integration; Claude chooses tools in the same way it chooses manually defined tools.
- **The tool-use loop stays the same:** Claude sends `tool_use`, your app runs the tool and returns a matching `tool_result`.
- **Use MCP** when there’s a well-maintained server for the service you need. **Write tools manually** when you need a capability or precise tool design the server doesn’t provide. You can also combine both.
- Tool definitions use context, so connect only useful servers and limit exposed tools. The API MCP Connector supports deferred loading and enabling or disabling individual tools; it requires the `mcp-client-2025-11-20` beta header.
- **Transport:** Local MCP servers use stdio; remote servers use Streamable HTTP. Anthropic’s API connector supports remote HTTP servers, not local stdio servers.

**Key idea:** MCP changes who provides and maintains the tools; it doesn’t change Claude’s tool-use flow.

## Streaming responses

Streaming sends Claude’s response as a sequence of events instead of one complete message. Your code must assemble those events into the final content blocks.

| Event | Meaning / action |
| --- | --- |
| `message_start` | Start a new message and initialize its content array. |
| `content_block_start` | Create a block at the given index, such as text, `tool_use`, or thinking. |
| `content_block_delta` | Append text or partial JSON/input to that block. Tool input may not be valid JSON yet. |
| `content_block_stop` | Finalize the block. A `tool_use` input can now be parsed and run. |
| `message_delta` | Record the final `stop_reason` and usage information. |
| `message_stop` | The stream is complete; the assembled message can be treated like a regular response. |

**Important rules:**

- Don’t parse or run a tool call until its `content_block_stop`; its input may still be incomplete.
- Add the assistant turn to conversation history only after `message_stop`.
- If the stream is interrupted before `message_stop`, discard the partial turn and retry. Don’t save incomplete tool calls.
- Check `stop_reason`: `tool_use` means the completed tool calls are ready to run.

**Use streaming** for long responses or interactive interfaces where showing output as it arrives helps. For short responses or background jobs, non-streaming is simpler and avoids managing partial state.

# Model selection and keeping multi-turn sessions in budget

## Core idea

Choose a model based on **capability, speed, and cost**, then manage the context it receives. The **context window** holds the prompt, conversation history, tool results, documents, and generated response. Long agent sessions can fill it quickly because tool results remain in context.

**Context engineering** is deciding what goes into the live context, what gets summarized or removed, and what should never enter it. Plan this early: production documents and tool results may be much larger than test examples, causing sessions to hit the limit sooner.

## Model selection

The course material recommends starting with **Sonnet**, moving up to **Opus** only if evaluation results show Sonnet misses the quality bar, and moving down to **Haiku** only if testing shows its lower quality is acceptable for the task. **Fable** is described as the highest-capability tier for the most demanding reasoning, coding, research, and agent work.

Use evaluations on real prompts and data to make model changes deliberate. **Check current model names and recommendations in Anthropic’s docs**, since the lineup changes.

## Four ways to manage session context

| Strategy | What it does | Use it when | What you lose |
| --- | --- | --- | --- |
| **Pruning** | Rewinds to an earlier message and removes later conversation. | Claude went down an unhelpful path or the debugging history is no longer useful. | Work and useful information after the rewind point. |
| **Compaction** | Replaces earlier conversation with a shorter summary. In Claude Code, use `/compact`; the API supports server-side compaction, or you can summarize manually. | You want to continue the same task while reducing context use. | Details omitted from the summary. Make summaries preserve task-critical state, such as changed file paths, decisions, errors, and fixes. |
| **Clearing** | Starts a new conversation with empty context. In Claude Code, use `/clear`. | The next task is unrelated and old context could confuse Claude. | All session context. Save information needed later somewhere persistent, such as `CLAUDE.md`. |
| **Subagent handoff** | Gives a self-contained subtask to a subagent with its own context; the parent receives a summary. | Delegating isolated work, especially exploration whose steps would clutter the main session. | The subagent’s intermediate reasoning and detailed process. |

Use the smallest strategy that fits the task. For subagents, provide a scoped task, only the context and tools needed, relevant prior results, and clear exit conditions. They add implementation overhead, so short workflows usually don’t need them.

## Two cost and planning tools

- **Prompt caching** reuses processing for an unchanged prompt prefix across requests. Good candidates include stable system prompts, tool definitions, and reference documents. Mark the last block to cache with `cache_control` of type `ephemeral`; up to four breakpoints are supported. Caching reduces repeated processing cost, but does not remove those tokens from the context window.
- **Token counting** estimates request size before inference. The `count_tokens` endpoint accepts a Messages-style request and returns the token count without running the model. Use it during development and to check real tool outputs against your context budget.

## RAG: where retrieval can fail

A retrieval-augmented generation (RAG) pipeline has three key failure points:

1. **Chunking:** Chunks that are too small may lack useful context; chunks that are too large may contain unrelated information. Sentence- or section-based chunks with some overlap are a reasonable starting point. Overlap helps preserve facts that cross chunk boundaries.
2. **Matching:** Semantic similarity can return conceptually related text while missing an exact identifier. Combining semantic search with lexical matching can help.
3. **Assembly:** Retrieved chunks must be added to the prompt in the expected structure. Otherwise, Claude may answer from general knowledge rather than the retrieved material.

An index lets you inspect and test which chunks retrieval returns, but it must be built, maintained, and secured. Searching current files across turns avoids index upkeep and staleness, but can cost more time and tokens and be harder to inspect. An index often suits a stable corpus and simple lookups; iterative search can suit changing files and multi-step questions. Treat performance claims in the course as version-specific and verify them against the cited reference.

## Key takeaway

Measure context use with realistic production data. When sessions grow, **prune** unhelpful history, **compact** useful history, **clear** context between unrelated tasks, or **delegate** isolated subtasks. Cache stable prefixes to reduce repeated cost, and count tokens before requests that could exceed the model’s context limit.

## Accelerators: package work for reuse

An **accelerator** is a reusable solution that gives future projects a working starting point. Separate customer-specific details from the reusable core, then expose those details as **configuration with documented defaults**. Packaging while the build is fresh is easier than reconstructing hardcoded decisions later.

| Asset type | What it contains | Package it by… |
| --- | --- | --- |
| **Agent template** | System prompt, tool schemas, and agent loop | Making customer-specific prompts, paths, scopes, credentials, and thresholds configurable. |
| **MCP server package** | Tools and their inputs | Documenting each tool and letting teams configure its scope, credentials, and paths. |
| **Eval suite** | Graded test set and judge rubric | Shipping the dataset and rubric together so teams can test it in their environment. Use a pinned baseline as a deployment gate when promoting a new model version. |

For every asset, document its **environment assumptions, expected inputs, handled failure modes, and evaluation criteria**. Include an **audit record** covering the data it touches, the identity it acts under, and the actions it logs—especially for regulated customers.

**Takeaway:** Parameterize and document reusable work so the next team configures it instead of copying and rewriting it. This adds effort to the first build, so it’s worthwhile when reuse is expected; for a true one-off, ship the solution without packaging it.

**Contributing reusable assets to shared infrastructure**

An asset prepared for internal reuse is already close to being shareable: it has configurable parameters, documented assumptions, and an evaluation. To contribute it, package the **version, installation steps, and components** so another team can reproduce the working setup.

**Choose the right contribution channel**

- **Claude Cookbook:** focused, self-contained examples that demonstrate one pattern—or a small set of patterns—working end to end.
- **MCP server or tool:** contribute to that project’s own repository and follow its conventions.
- **Full application:** don’t submit it as a Cookbook example; it’s too broad for a repository meant to review focused patterns.

**Make it easy to verify**

A maintainer needs to see that:

1. The code does **one focused thing**.
2. A **runnable example** demonstrates it without requiring the maintainer to build a separate harness.
3. A **test** proves the behavior.
4. A short statement explains the **assumptions** and expected environment.

**Check rights before technical review**

Confirm you’re allowed to contribute code created during a customer engagement, and attribute prior work. Licensing and attribution are acceptance gates. If you can’t clear the rights to contribute, **don’t submit the code—escalate to its owner**.

**Developer’s role:** prepare focused code, an example, a test, documented assumptions, and a rights check. A packaged asset still needs this review work before it becomes dependable shared infrastructure.

**From business needs to requirements**

Before choosing a deployment platform, turn the business problem into **specific, checkable requirements**.

- **Functional requirements** describe what the system must do. Example: “Classify each support ticket into one of four queues, draft a reply citing the relevant policy, and require human approval before sending.”
- **Infrastructure requirements** describe constraints the deployment must meet. Ask about:
    - **Latency:** How quickly must it respond, and where are users?
    - **Scale:** How many requests are expected, including peak usage?
    - **Residency:** Where must data be processed, and which regulations apply?
    - **Identity:** Which credentials does the system use, and what actions must be auditable?

Write down the behaviors, constraints, and the regulations behind them. This record lets reviewers see why the platform choice follows from the requirements, rather than personal preference.

**Use lightweight notes** for throwaway prototypes with no review and no regulated data. For production or regulated systems, scope requirements before choosing the platform.

**Claude application lifecycle**

A Claude application follows a seven-phase engineering lifecycle:

1. **Requirements:** Define functional behavior and infrastructure constraints.
2. **Design:** Choose the platform, model, and trust boundaries.
3. **Build:** Create the agent, tools, and prompts.
4. **Test:** Run evals and unit, integration, and end-to-end checks.
5. **Deploy:** Pin the version and gate promotion on evaluation results.
6. **Operate:** Monitor cost, latency, and errors; enforce guardrails.
7. **Iterate:** Use production findings to update requirements.

A **gate** is a check before moving to the next phase. For example, confirm the platform meets data residency requirements before building, and require a new version to pass evals against a pinned baseline before production.

**Key idea:** Keep work in the right phase and don’t skip required gates—especially for regulated deployments. A one-off experiment may combine phases; a regulated deployment needs the checkpoints.

## Choosing a deployment platform and versioning what ships

The deployment platform is where the Claude workload runs. Choose it based mainly on the customer’s **existing cloud, identity setup, and compliance agreements**. The same Claude model can be available through different platforms, but the identity, data boundary, API, and versioning rules can differ.

| Platform | Identity and data boundary | Choose it when… | Versioning |
| --- | --- | --- | --- |
| **Claude API** | Anthropic identity and terms; typically gets new features first. | There’s no binding cloud or residency requirement and the customer wants the newest capabilities. | Pin the full model ID and retain the previous version. |
| **Claude Platform on AWS** | Accessed through the customer’s AWS account, but inference is Anthropic-operated **outside the AWS boundary**. Uses Anthropic model IDs and lifecycle. | The customer is on AWS and wants Anthropic’s API and model lifecycle. | Use the Claude API model ID format; follow Anthropic’s deprecation schedule. |
| **Claude in Amazon Bedrock** | AWS identity and billing; data stays inside the customer’s configured AWS boundary. Uses the Messages API at `/anthropic/v1/messages` with broad feature parity; check Bedrock docs for feature-specific support. | The customer is on AWS and wants Claude within its compliance boundary. | Use Bedrock’s `anthropic.` model ID format; partner retirement dates can differ from Anthropic’s. |
| **Claude on Bedrock (legacy)** | AWS identity and billing; uses `InvokeModel` or `Converse` APIs. | The customer has an existing legacy Bedrock integration. | Use ARN-versioned model identifiers. |
| **Google Vertex AI** | Google Cloud identity, IAM, billing, and regional or global endpoints. | The customer is on Google Cloud and has its compliance posture there. | Use Vertex’s model ID format; partner retirement dates can differ. |
| **Third-party platform, such as Microsoft Foundry** | Uses the platform’s identity and billing. Hosting form affects where inference runs and therefore residency. | The customer already operates that platform. | Follow that platform’s versioning rules. Confirm hosting and residency terms. |

**Microsoft Foundry hosting distinction in the source:** *Hosted on Azure* runs inference on Azure infrastructure; *Hosted on Anthropic* runs inference on Anthropic-operated infrastructure. Confirm the current model availability and hosting form with Microsoft before making a regulated deployment decision.

### Security, residency, and versioning

- **Identity and data location depend on the chosen platform and hosting form**, not just your application code. Match the platform to the customer’s compliance agreement; AWS and Vertex may offer regional routing for residency needs.
- **Pin model versions for production.** Moving aliases can change over time and may resolve differently across platforms. A pinned model ID makes updates deliberate; also version the prompt and asset, and retain the previous version for rollback.
- The source says Claude **4.6 and later** model IDs pin a specific snapshot, while earlier model IDs need a date suffix. Its example contrasts `claude-haiku-4-5` with `claude-haiku-4-5-20251001`. Verify current ID formats and lifecycle rules at build time.
- **Gate promotion on evals:** send the new version to a portion of traffic, compare it against the pinned baseline, then promote or roll back based on results.

**Exam takeaway:** Select the platform to meet the customer’s cloud, identity, and residency requirements; pin what ships; and use evals as the production promotion gate. This adds release overhead but supports review and rollback. A moving alias may be acceptable for a throwaway prototype that never reaches production.

**1. AWS residency and rollback —** 

A customer runs AWS with a data-residency requirement and needs to roll back a model update.

- **Platform:** Amazon Bedrock
- **Identity:** AWS identity reference
- **Model reference:** A pinned full model ID
- **Rollback:** Retain the prior pinned version

**Why:** Bedrock keeps identity and data within the customer’s AWS boundary. Pinning makes updates deliberate, and retaining the previous version enables rollback.

**2. Google Cloud residency and rollback**

A customer runs on Google Cloud, has a data-residency requirement, and needs to roll back if a model update causes problems.

- **Platform:** Google Vertex AI
- **Identity:** Google Cloud identity and IAM
- **Model reference:** A pinned full Vertex model ID
- **Rollback:** Retain the prior pinned version

**Why:** Vertex fits the customer’s Google Cloud environment and residency needs; version retention makes rollback possible.

**3. Existing legacy Bedrock integration**

A customer already uses Bedrock’s `InvokeModel` API and wants to keep that integration while preserving a rollback option.

- **Platform:** Claude on Amazon Bedrock (legacy)
- **Identity:** AWS identity and billing
- **Model reference:** An ARN-versioned Bedrock model identifier
- **Rollback:** Retain the prior version

**Why:** This matches the existing Bedrock integration and its versioning approach.

**4. Support agent with human approval**

A business wants an agent that classifies support tickets, drafts policy-based replies, and never sends a reply without human approval.

- **Functional requirement:** Classify tickets into queues, draft replies citing policy, and require approval before sending.
- **Infrastructure requirement:** Clarify expected response latency and peak request volume.
- **Deployment gate:** Confirm platform constraints and pass the eval before promotion.

**Why:** Requirements should describe checkable behavior and infrastructure constraints before platform selection.

**5. Reusable agent contribution**

A team wants to share a customer-service agent through the Claude Cookbook. The original code includes customer-specific prompts and paths.

- **Contribution channel:** Claude Cookbook for a focused, self-contained example.
- **Preparation:** Remove or parameterize customer-specific details and document assumptions.
- **Before technical review:** Confirm contribution rights and attribute prior work.

**Why:** Cookbook contributions should be focused and verifiable, and customer code must be cleared for contribution.

**6. Model update in production**

A team wants to promote a new model version while keeping production behavior reviewable and reversible.

- **Versioning:** Pin the model version and version the prompt and asset.
- **Evaluation:** Compare against a pinned baseline eval.
- **Rollout:** Send the new version to part of traffic, then promote or roll back based on results.

**Why:** Pinning, evaluation, and staged rollout make production changes deliberate and reversible.

## Comparing deployment platforms

A platform choice must meet the customer’s needs **and** be defensible to procurement and security teams. Compare latency, compliance, and total cost before committing.

| Dimension | What matters | How to assess it |
| --- | --- | --- |
| **Latency** | A platform in the customer’s region may reduce round-trip time. The first-party Claude API may receive new features sooner. On Bedrock, global vs. regional endpoints affect residency and may affect cost. | Measure from the **customer’s actual region** using the **actual payload**. For Bedrock, test both endpoint options. |
| **Compliance** | Residency, certifications, and audit controls depend on the platform. Existing cloud certifications can make one platform a pass-or-fail choice, especially for regulated customers. | Identify residency, certification, and audit requirements during scoping—not at contract review. Check current coverage. |
| **Total cost** | Token rates are only part of the cost. Egress, platform fees, and integration effort also matter. | Instrument and compare **total cost per call** for the real workload, not token price alone. |

**Residency details from the course material:** The first-party Claude API may not support EU data residency; verify current regional coverage. Bedrock or Vertex may be needed for EU-only residency. On Microsoft Foundry, residency depends on the specific model’s hosting: Azure-hosted models run on Azure, while Anthropic-hosted models do not meet EU regional residency requirements. Confirm the model and deployment details with Microsoft.

**Decision rule:** Measure all three dimensions when the customer has room to choose. If a compliance requirement is pass-or-fail, it may determine the platform on its own. Check current platform capabilities and pricing during scoping.

## Multi-component Claude applications and trust boundaries

When an application connects Claude components—such as the API, a Claude Code task, and an MCP server—map **each component’s role and every connection between them** before integrating them. Connections are trust boundaries because identity, secrets, data, or instructions can cross there.

| Component | Role | Boundary and control |
| --- | --- | --- |
| **First-party API** | Orchestrates the workflow and receives the request. | Validate incoming input and control the identity used for the call. |
| **Claude Code task** | Performs agentic work and may fetch external content. | Treat fetched content as **untrusted data** when passing it to another component; don’t let it act as instructions. |
| **MCP server** | Connects to customer systems to read or act. | Give it only the access its task needs and log its access. |

**Apply least privilege across the whole application:** each component should have only the permissions it needs. One overprivileged component can weaken the entire system, even if the others are well scoped.

For regulated deployments, justify **audit logging, data residency, and permission controls across every component**. Bedrock and Vertex AI are commonly used for regional residency requirements, but confirm current support. Check **ZDR and HIPAA BAA eligibility** for each component with the Anthropic Trust Center and current platform documentation.

**Key rule:** identify and secure every boundary. If a connection cannot be secured, don’t ship around it—escalate to a human owner.

# **Key takeaways**

**01**

#### Package while the build is fresh.

An accelerator keeps the reusable logic, exposes the customer-specific parts as documented parameters, and bundles the eval and the audit log alongside the asset. Correct packaging produces an asset teams configure. The knowledge of what is customer-specific is most expensive to reconstruct after the people who held it have moved on.

**02**

#### A maintainer accepts what they can verify.

Moving an asset into shared infrastructure means matching it to the channel built for its shape, then clearing the review bar: focused code, a runnable example, a test, and a statement of assumptions, with licensing rights confirmed before the technical review. A contribution a reviewer cannot verify sits at the back of the queue. Readiness moves a private asset into shared infrastructure others build on.

**03**

#### Pin what ships.

Choose the deployment platform based on the customer's cloud and compliance posture, then pin the specific model version rather than the moving alias and keep the prior version available. An alias is like asking for the current edition of a book: convenient, but the text can change. Pinning cites a fixed edition, so an upstream model change is something you adopt deliberately rather than something that arrives overnight with no rollback path.

**04**

#### Measure the dimension that decides the placement.

A platform choice is defensible only when latency, compliance, and cost are measured: latency from the customer's region, compliance against their existing certification, and cost as the total per call rather than the token price alone. For regulated customers, compliance is usually pass-or-fail. Raising compliance as a constraint during scoping prevents it from rejecting the build later at contract review.

**05**

#### Mark every seam as a boundary.

A multi-component application is only as contained as its most privileged seam. Scope each component to the minimum access its role requires and treat every point where data crosses as a trust boundary. Fetched content is treated as data, not instructions. Trust at a component boundary must be explicitly established. It does not carry over from the component that sent the data. When a seam cannot be secured, it goes to a human owner rather than being shipped.

What comes next

You can now package a build into a reusable asset, contribute it back, place and version it on the right platform, defend that placement, and connect components together so the boundaries hold. That completes the build-to-deploy arc for this persona: from writing production code in the earlier modules to shipping assets a regulated customer can audit and a team can reuse.

### **Anthropic public references (time-sensitive)**

| **ID** | **Source** | **Type** | **Used for** |
| --- | --- | --- | --- |
| S1 | platform.claude.com (Claude in Amazon Bedrock, Claude on Vertex AI) | Product documentation | Deployment platforms, identity and data models, residency routing, regional and global endpoints. |
| S2 | platform.claude.com (Model IDs and versioning, Model deprecations) | Product documentation | Pinned model IDs, alias resolution, lifecycle and retirement, partner-set schedules. |
| S3 | anthropic.com and the Anthropic GitHub organization (Cookbook) | Product and repository | Contribution channels, the Cookbook as a home for focused examples, contribution conventions. |
| S4 | Building with the Claude API (Skilljar) | Course source | Eval datasets, graders, and the evaluation pipeline used as the deployment gate. |
| S5 | Claude Code 101 In Action (Skilljar) | Course source | Claude Code agentic tasks and MCP server roles in a multi-component workflow. |

A reliable way to solve it is to check **each layer separately**: Is the asset reusable? Is the deployment version pinned? Is data crossing a trust boundary safely? That’s the problem-solving method I can show; I can’t provide private internal chain-of-thought.

## The three defects

| Layer | Defect | Correction |
| --- | --- | --- |
| **Packaging** | `repo_path="/home/acme/checkout"` is hardcoded to one customer’s environment, so the accelerator can’t be configured cleanly for another team. | Make the path configuration, e.g. `repo_path=config.repo_path`. |
| **Deployment and versioning** | `model="opus"` is a moving alias, not a pinned model snapshot. | Use the platform’s **full pinned Bedrock model ID** and keep the previous version for rollback. |
| **Multi-component boundary** | `fetched` comes from a customer page and is passed directly to `next_call`. The page is untrusted and could contain prompt-injection instructions. | Pass it as clearly labeled **untrusted data**, and make sure the receiving component treats it as content to analyze—not instructions. |

The AWS platform and AWS role aren’t the planted defects in this example. The issue is the missing pin, customer-specific hardcoding, and unsafe handling of fetched content.

## How this may appear on the exam

Expect scenario questions asking you to identify a flaw and choose a correction—possibly selecting multiple answers. The official guide describes **scenario-based multiple-choice questions**, and its objectives include model versioning, configuration, security boundaries, and least privilege. This exact exercise is practice; it doesn’t guarantee the same question will appear. [cc.sj-cdn.net](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf?utm_source=chatgpt.com#page=5)

There’s **no published percentage for this cumulative task or for “accelerators” specifically**. The concepts it combines are tested across several domains. In the guide currently in effect through **December 6**, related domains include Applications and Integration (**33.1%**), Model Selection and Optimization (**16.8%**), Security and Safety (**8.1%**), and Tools and MCPs (**10.6%**). Those are whole-domain weights—not percentages for this particular question. A revised guide is listed as effective **December 7**, so check the guide matching your exam date. 

**Production Engineering, Evals & Security**

This topic is about taking an agent that works in a demo and making it **reliable, measurable, and safe in production**.

**1. Production engineering**

Production code needs to handle failures and changes deliberately:

- **Diagnose the error before choosing a recovery.** For example, fix a malformed request (`400`) or credential problem (`401`); retry temporary rate limits or overloads (`429` / `529`) with appropriate backoff.
- **Handle streaming interruptions and tool failures** without treating incomplete output as a finished answer.
- **Monitor** errors, latency, and cost.
- **Control releases:** pin model and prompt versions, test changes, and keep a rollback path.

The exam may give you a failure trace and ask whether the problem is in your integration code or in Claude’s output—and which fix matches the cause.

**2. Evals**

An **evaluation (eval)** checks whether the application meets defined quality goals.

- Set measurable success criteria for the task.
- Build a test set, ideally including a **golden set** of examples with expected behavior.
- Choose a suitable grader: code-based checks for exact outputs, or a rubric/LLM judge for more open-ended answers. Calibrate an LLM judge against human-labeled examples.
- Run evals after changes to prompts, tools, or models to detect regressions.
- Use traces and test results to diagnose failures, rather than changing things blindly. [Claude Platform Docs](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests?utm_source=chatgpt.com)

**3. Security**

Treat user input and external content—such as webpages, documents, and tool results—as **untrusted**. They may contain prompt injections that try to change Claude’s instructions.

Use layered controls:

- Keep untrusted content separate from trusted instructions, and label its source.
- Give each component and tool only the permissions it needs (**least privilege**).
- Use sandboxing and deterministic checks for sensitive or destructive actions; don’t rely on the model’s behavior or a prompt alone as a security control.
- Protect and scope credentials carefully.
- Test with deliberately malicious inputs and verify that the system blocks unsafe actions. [Claude Platform Docs](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks?utm_source=chatgpt.com)

**Exam takeaway**

For a scenario, identify **what failed** (integration, model output, or security boundary), choose a fix that addresses the cause, and verify it with an eval or deterministic control.

**Weighting note:** The exam blueprint assigns weights to domains, not to this course module. In the guide currently in effect through **December 6**, Eval, Testing, and Debugging is **2.6%**, Security and Safety **8.1%**, and Model Selection and Optimization **16.8%**. A revised guide is listed as effective **December 7**, so use the blueprint that matches your exam date.

## Defining “done”: evals and a calibrated judge

### 1. Write a design document before building

A short design document defines what the system must do, survive, cost, and protect. It keeps implementation, testing, error handling, budgets, and security aligned.

Include four checkable decisions:

1. **Success criteria:** Describe the expected behavior precisely enough to grade.*Example: “Write a two-sentence summary listing every action item and its owner.”*
2. **Failure handling:** List likely errors, whether each is retriable or terminal, and what the user sees if recovery fails.
3. **Cost and latency budget:** Set per-request and monthly cost limits, latency targets, and minimum reliability **before** choosing the architecture.
4. **Trust boundary:** Identify inputs someone else can control, plus the minimum access and actions the feature needs. This informs least privilege and enforced controls such as hooks.

For agentic coding, give the agent this plan before it writes code.

### 2. An eval makes “done” measurable

An **eval** is a dataset of test cases, expected behaviors, and grades. Run every case through the feature, grade the output, and report scores. Write the eval before implementation so success is defined in advance.

An eval score is a measurement—not proof that a feature is good by itself. Use it to compare changes. Change **one thing at a time**—the prompt, tools, or model—then rerun the eval and inspect both the average and each case. Averages can hide cases that improved while others regressed.

### 3. Match the grader to the task

| Output type | Grader | Best for / limitation |
| --- | --- | --- |
| **One correct label or value** | Exact or string match | Cheap and clear when only one form is correct; fails valid paraphrases or reordered answers. |
| **Structured or code output** | Code check | Validates rules such as JSON parsing, required fields, syntax, or numeric ranges; checks structure, not content quality. |
| **Open-ended quality** | LLM-as-judge | Grades qualities such as faithfulness, completeness, instruction-following, and tone; costs an extra model call and can be noisy. |

Use exact or code-based grading for inexpensive, frequent checks. Reserve an LLM judge for qualities that code cannot reliably assess; a large judge-graded eval can mean many extra API calls.

### 4. Calibrate an LLM judge

Give the judge a clear rubric and ask for **strengths, weaknesses, reasoning, and a score**. A score alone may drift toward a generic middle value.

Before trusting its scores:

- Compare the judge against cases already labeled by humans.
- Measure how often its grades agree with human grades.
- If agreement is poor, clarify what each score means, add good and bad examples, and test agreement again.

Calibration turns a plausible-looking score into evidence you can defend.

### 5. Prioritize coverage and targeted iteration

A broader test set with somewhat noisy grading often catches more regressions than a tiny, highly polished set. Include irregular and edge inputs; generate more cases from a labeled seed if helpful, then spot-check them.

**Eval loop:** Set the goal → write the initial prompt → run the eval → inspect failed cases → make one targeted change → rerun.

Use the failure to locate the likely cause: formatting issues suggest output instructions; factual errors on retrieved content suggest retrieval; failures on long inputs suggest context handling.

**Takeaway:** Define success before coding, measure it across representative cases, calibrate subjective grading, and use per-case failures to make controlled improvements.

## Testing and tracing

An **eval** measures whether the result meets its quality target, but it doesn’t show where the workflow failed. Use different test levels to isolate failures, and **traces** to locate the failing step.

| Test level | Checks | Limitation |
| --- | --- | --- |
| **Unit** | One function, such as a parser or tool wrapper | Doesn’t test how components work together |
| **Functional** | One Claude call returns the expected shape for an input | Doesn’t test the surrounding system |
| **Integration** | A handoff between components, such as retrieval results passed into a model call | Doesn’t catch problems that appear only in the full workflow |
| **End-to-end** | The whole user flow, from input to output | Slowest and hardest to diagnose because it shows the final failure, not necessarily its cause |

A **trace** records the run’s steps—prompts, tool calls, intermediate outputs, and timing. When an eval case fails, the trace helps identify exactly where, such as a parser failing because the model omitted a field. Tests show that something broke; traces help show **where and why**.

### Choosing a retrieval path

For a stable corpus, use **fetch-once retrieval** for simple, single-fact lookups. Use **search across multiple rounds** for multi-part questions or changing information. A small classifier can route mixed queries between the two paths. Routing adds a model call, but can cost less than using iterative search for every question. If queries all have the same shape, skip the router and use the appropriate path directly.

**Takeaway:** Match each test to the failure it can catch, use traces to localize failures, and use iterative retrieval only when the question needs it.

**Handling production failures**

- First decide if the error is **retriable**: waiting could make the same request succeed. **429** (rate limit), **529** (overload), and temporary **5xx/timeouts** are generally retriable.
- **Fail fast** on errors that won’t change with time, such as **400** (bad request), **401** (authentication), and **403** (permissions). Fix the cause instead of wasting retries.
- Avoid stacking your own retry loop on top of the SDK’s retries. When retrying, honor `retry-after`; otherwise use capped exponential backoff. Repeated timeouts may mean the request itself needs fixing.
- If a tool fails, return a `tool_result` with **`is_error: true`** so Claude knows it failed. Don’t send an empty result that could be mistaken for valid data.
- A refusal may arrive as a successful HTTP response with `stop_reason: "refusal"`. Treat it as a refusal: don’t blindly retry it.

**Remember:** Retry temporary failures; fix or report permanent ones.

**Keeping production cost, latency, and reliability under control**

- **Measure every model call:** record input/output tokens, latency, and errors. Per-call metrics and traces show which step drives cost or delay.
- **Optimize the actual bottleneck:** common levers include model choice, prompt/context size, number of tool calls, and whether work should be streamed or batched.
- **Stream carefully:** don’t execute a tool call until its full input has arrived. If the stream is interrupted, discard partial output and retry.
- **Use prompt caching for repeated, stable content** such as system prompts and tool definitions. It helps only when the exact prefix is reused before the cache expires and is long enough to meet the model’s minimum. Cache writes cost more than ordinary input; savings come from repeated reads. Avoid caching content that changes or must always be fresh.
- **Use Message Batches for non-urgent, high-volume work.** It reduces cost in exchange for asynchronous results. Streaming suits user-facing responses; batching suits scheduled jobs. They can be combined with caching for repeated context.
- **Use multiple agents only when subtasks are independent and parallel work is valuable.** Parallel agents may reduce elapsed time but multiply token use—around **15×** in the example cited—and create more failure points. For tightly connected tasks, use one agent; consider a stronger lead with cheaper subagents.
- **Set a reliability floor before cost optimization.** Define acceptable latency, retry limits, and minimum eval score. Keep savings only if the system still meets those requirements.

**Takeaway:** Measure first, optimize the largest real cost or latency driver, and never save money by dropping below the reliability target.

# **The defense checklist you can keep open while you build**

| **Threat** | **Where it enters** | **The control that blocks it** | **What gets logged** |
| --- | --- | --- | --- |
| Prompt injection | Hidden instructions inside fetched pages, documents, or tool results. | Treat fetched content as data, plus a hook that refuses actions triggered by untrusted input. | The fetched source, the action attempted, and the block. |
| Jailbreak | A user prompt crafted to bypass the model's safety constraints. | Input validation plus a constraint on what the model is allowed to do. | The flagged prompt and the refusal. |
| Over-broad access | An identity scoped wider than the task needs. | Least-privilege identity, secrets in a manager, locked auth configuration. | Every privileged action, with the identity that performed it. |
| Sandbox escape | A steered agent attempting filesystem or network access outside its permitted boundary, including paths and endpoints no hook or permission rule explicitly covers. | OS-level sandboxing: filesystem isolation scoped to the working directory, network isolation scoped to permitted endpoints only. Configured via Claude Code settings; documented on code.claude.com. The control that holds when a hook or permission rule is missing. | Every attempted access outside the sandbox boundary, logged with the tool call that triggered it and the path or endpoint that was denied. |

## Permission modes: full summary

Claude Code permission modes control **which actions Claude can take without asking you**. The right mode depends on how much you trust the task, how sensitive the files are, and how easy it is to undo a mistake.

| Mode | What it allows or blocks | When it fits |
| --- | --- | --- |
| **`default`** | Allows reads; asks before edits and shell commands. | New projects or unfamiliar codebases. It offers more oversight but can slow trusted work. |
| **`acceptEdits`** | Automatically approves file edits and common filesystem commands; other shell commands still require approval. | Trusted work where faster editing is useful. |
| **`plan`** | Allows read-only exploration and planning; does not edit source files. | Reviewing the approach before implementation. |
| **`auto`** | Uses a classifier to review actions in the background and block actions it considers risky, reducing approval prompts. Availability depends on version and plan. | Work where you want fewer prompts but still want automated checks. |
| **`dontAsk`** | Rejects actions that have not already been allowed; it does not ask you. | Automated or headless runs with a deliberately limited set of permitted tools. |
| **`bypassPermissions`** | Runs tools without permission prompts. It removes the normal approval barrier, so Claude may have broad system access. | Only in a controlled, sandboxed environment; avoid it on machines or projects with sensitive access. |

### Where settings apply

- **User settings** (`~/.claude/settings.json`): preferences across your projects.
- **Project settings** (`.claude/settings.json`): shared team rules committed to the repository.
- **Local project settings** (`.claude/settings.local.json`): personal project overrides, usually git-ignored.
- **Enterprise settings** (`managed-settings.json`): organization-wide controls that individuals cannot override.

Allow and deny rules apply alongside the mode. **Deny rules override allow rules**; administrator-level deny rules provide the strongest organization-wide restriction.

### Where to put human review gates

Base the gate on the **worst-case cost of an unchecked action**:

- Let low-risk, reversible actions proceed with fewer prompts.
- Require approval or deny actions that are destructive, affect sensitive paths, or have consequences that are hard to undo.
- Require human review before sensitive code is merged. Claude’s confidence or self-review does not replace that review.

**Takeaway:** The mode sets the session’s default permissions; rules can enforce specific limits; human review should remain for high-impact decisions. Use the least permissive mode that still lets Claude complete the task efficiently.

## Skills, commands, and plugins

A **skill** is a reusable workflow stored in a `SKILL.md` file. Claude can load it when its description matches the task, or you can invoke it directly. Skills use the same general format across products, but **each runtime loads them differently**, and they don’t automatically sync across products.

### How skills work across runtimes

| Runtime | How it loads | Where it runs | Key detail |
| --- | --- | --- | --- |
| **Claude Code** | Discovers skills in `.claude/skills` or your personal skills directory; Claude can load one when relevant, or you can invoke it. | In your terminal, using the files, tools, and permissions available to that session. | It follows Claude Code’s active permission mode and rules. |
| **Messages API** | Pass the skill through `container.skills` and include the code-execution tool. | In Anthropic’s code-execution container, not your application or computer. | Don’t assume access to your local files or tools. Current docs say the Skills feature no longer requires the Skills beta header; check the current code-execution requirements. |
| **Agent SDK** | Filesystem settings are controlled by `settingSources` in TypeScript or `setting_sources` in Python. | In the environment where the SDK process runs. | Explicitly set the sources you need; a skill may not load if its filesystem source isn’t enabled. |
| **Claude Managed Agents** | Attach skills to the agent definition or load them from a mounted GitHub repository. | In Anthropic’s managed sandbox. | Skills are part of the agent configuration. Managed Agents are in beta, require `managed-agents-2026-04-01`, and currently aren’t eligible for ZDR or HIPAA BAA coverage. [platform.claude.com](https://platform.claude.com/docs/en/managed-agents/skills?utm_source=chatgpt.com) |

### Portability and packaging

- Write a clear skill description: it tells Claude **what the skill does and when to use it**.
- Don’t assume local files, commands, network access, or installed packages; these depend on the runtime.
- Subagents may not inherit the parent’s skills, so explicitly give them any skills they need.
- Use **`CLAUDE.md`** for instructions that should apply every session. Use a skill for a procedure that should load only when relevant.
- Avoid hard-coded machine-specific paths in shared skills or plugins.

### Skills vs. commands vs. plugins

| Layer | What it is | Use it when… |
| --- | --- | --- |
| **Skill** | Reusable, on-demand task procedure. | A workflow, such as PR review or a deployment checklist, should load when relevant. |
| **Command** | An explicit shortcut to start a procedure. | You want to trigger a known workflow directly. Skills are the recommended format; `.claude/commands/` remains a legacy format. |
| **Plugin** | A versioned bundle of skills, hooks, subagents, and MCP servers. | A team wants to install and maintain a shared setup. |

Plugin commands are namespaced. For example, a `run-tests` command in a plugin called `payments` becomes `/payments:run-tests`.

Plugins can be distributed through marketplaces. The official Anthropic marketplace is available in Claude Code; third-party marketplaces can be added by repository. Enterprise admins can restrict allowed marketplaces or deploy plugins for an organization.

**Guardrails don’t automatically transfer:** a plugin only carries the hooks, deny rules, and other protections that it explicitly includes. Review its source and permissions before installing.

### Quick review questions

1. **When should you use a skill?**
    
    For a reusable procedure that should load when relevant or when explicitly invoked.
    
2. **Why might a skill work in Claude Code but not through the Messages API?**
    
    The API runs it in a code-execution container, which may not have access to your computer’s files or local tools.
    
3. **What controls which filesystem settings the Agent SDK loads?**
    
    `settingSources` in TypeScript or `setting_sources` in Python.
    
4. **How do Managed Agents receive skills?**
    
    Skills are attached to the agent definition or loaded from a mounted GitHub repository.
    
5. **What’s the difference between a skill and a plugin?**
    
    A skill packages a workflow; a plugin bundles skills and other components for installation and sharing.
    
6. **Why avoid hard-coded paths in a shared plugin?**
    
    They may exist on the author’s machine but not on teammates’ machines.
    
7. **Do local guardrails automatically carry over with a plugin?**
    
    No. Include the hooks or rules in the plugin, or configure them separately.
    

## MCP: key notes

- **MCP servers** provide reusable capabilities to clients such as Claude Code:
    - **Tools** let Claude take actions.
    - **Resources** provide read-only information.
    - **Prompts** provide reusable instruction templates.
- **stdio** runs a local process on the developer’s machine. **HTTP** connects to a server over the network.
- Configuration scope determines who gets access: **local**, **user**, **project** (shared through `.mcp.json`), or **enterprise-managed**.
- Connected servers add tool definitions to Claude’s context. Connect only the servers you need; tools can be deferred until relevant.
- Permission rules control which tools may run; **deny overrides allow**. In the API MCP Connector, `enabled` controls whether a tool is exposed.
- Keep credentials out of committed files. Use environment variables or OAuth. If a secret is committed, rotate it because it remains in Git history.
- **Prompt caching** can reduce repeated processing of an unchanged prompt prefix. Changes before a cache breakpoint can invalidate it.
- **RAG** retrieves relevant document excerpts instead of loading a whole collection:
    - **Classical RAG** indexes documents ahead of time.
    - **Agentic search** searches and fetches information during the task.

### Choose the transport and scope

| Scenario | Best choice |
| --- | --- |
| Local SQLite query tool used only on your development machine | **stdio + Local** |
| Company-hosted code search for the whole engineering team | **HTTP + Project (`.mcp.json`)** if the team manages the setup in the repository; **HTTP + Enterprise** if IT should centrally deploy and control it |
| Experimental web-scraping server for one repository, not ready to share | **stdio or HTTP + Local** |
| Security-scanning server IT needs on every developer’s installation | **HTTP + Enterprise (managed settings)** |

**Remember:** use local stdio for personal tools, project HTTP for team-shared services, and enterprise-managed configuration for organization-wide tools. Keep secrets out of committed configuration.

# **The authentication and integration checklist**

The table below names the key decisions for each service type.

| **Service type** | **Auth method** | **Where secrets live** | **What gets logged** | **Who can lock the config** |
| --- | --- | --- | --- | --- |
| Remote with user identity (SaaS, cloud) | OAuth | Token issued by OAuth provider and stored by client. | PostToolUse hook to audit log. | Administrator via enterprise managed settings. |
| Remote with service identity (internal API) | API key in environment variable | Environment only. Never in committed config. | PostToolUse hook to audit log. | Administrator via enterprise managed settings. |
| Local (file system, local DB) | File-system permissions | No credential needed. Deny rules enforce path access. | PostToolUse hook to audit log. | Deny rules in enterprise managed settings. |

Production sessions turn out short and numerous, unlike the long dev sessions, and in-context memory now fails early. Which model most likely fits??? *external persistent storage that persists accross sessions*

Prompt instructions ask Claude to follow a format, but they can fail on unfamiliar inputs. **Structured outputs** make the format part of the API request, so the API constrains Claude to return data matching your JSON schema.

- Use a **JSON schema** to constrain the final response your app consumes.
- Use **strict tool use** to constrain the arguments Claude sends to your tools.
- This is more reliable than adding more formatting reminders, lowering temperature, or switching to a larger model.
- Your code should still handle refusals and responses cut off by the token limit, since those may not produce complete schema-matching output.

**Exam takeaway:** When prompt-only formatting keeps breaking parsers on untested inputs, choose API-enforced structured outputs.

**Prompt caching —** 

Prompt caching lets Claude reuse a **large, unchanged part of a prompt**—like a system prompt or tool definitions—instead of processing it from scratch on every call. This can lower the cost of repeated calls.

The cache only helps with the **identical prefix**. If that part changes, it may need to be cached again. Caches also expire, so they may need refreshing. Caching does **not** make every later call free or reduce output-token costs.

A step-by-step trace shows where the run diverged, isolating tool versus model versus orchestration. Re-reading, rerunning, and model swaps are guesses that do not localise the fault.

**Trust boundaries and least privilege**

A **trust boundary** is where data or instructions cross between components or environments. Naming the boundary makes it clear what needs protection.

Turn that decision into an **enforceable runtime control**, such as a hook that blocks unsafe access or actions. Documentation helps people understand the boundary, but it does not enforce it by itself. Don’t rely on the model being well-behaved or leave least-privilege controls entirely to someone else.

**Exam takeaway:** Identify the boundary, then enforce the least-privilege rule with a control such as a hook.

**Eval success criteria**

Good eval criteria are **specific and objectively checkable**.

- **Specific:** A two-sentence summary lists every action item and its owner.
- **Specific:** A refund decision is exactly **“approve”** or **“deny”**, with a one-line reason.
- **Too vague:** “A helpful, high-quality summary” or “a response that satisfies the user.” These are subjective and hard to score consistently.

**Exam takeaway:** Define success in observable terms—required content, format, or decision—not general qualities.

**Thinking blocks in multi-turn tool use**

When extended thinking is enabled, Claude may return **thinking blocks** alongside its response. In a multi-turn exchange, include those blocks **exactly as returned** in the next API request.

- Don’t summarize, edit, delete, or move them.
- They may contain signatures the API checks; changing them can make the next request fail.
- This applies to redacted thinking blocks too.

**Exam takeaway:** Preserve thinking blocks unchanged when continuing the conversation.

Images are billed as **input tokens**. The number of visual tokens depends on the image’s dimensions and the model’s image limits, so a high-resolution image can cost much more than a thumbnail.

**Exam takeaway:** Image cost is not a flat amount. Check the image size and the model’s limits when estimating input cost.

**Deploying an MCP server across an organization**

For a server every developer must use, choose **HTTP + Enterprise managed settings**.

- **HTTP** connects each developer’s Claude Code to a shared server over the network.
- **Enterprise scope** lets admins deploy and manage the configuration across the organization.
- **Local** applies to one developer; **Project (`.mcp.json`)** applies to a repository or team, not the whole organization.
- **stdio** runs a local process on each machine, so it isn’t a centrally hosted shared server.

**Exam takeaway:** Organization-wide requirement → **HTTP + Enterprise managed settings**.

**Saving streamed responses**

Add a streamed assistant turn to conversation history **only after `message_stop`** confirms the stream is complete.

Until then, treat the collected content as incomplete. If the stream is interrupted before `message_stop`, discard the partial turn instead of saving it—especially if it contains a partly formed tool call, which could break the next API request.

| **Service type** | **Auth method** | **Where secrets live** | **What gets logged** | **Who can lock the config** |
| --- | --- | --- | --- | --- |
| Remote with user identity (SaaS, cloud) | OAuth | Token issued by OAuth provider and stored by client. | PostToolUse hook to audit log. | Administrator via enterprise managed settings. |
| Remote with service identity (internal API) | API key in environment variable | Environment only. Never in committed config. | PostToolUse hook to audit log. | Administrator via enterprise managed settings. |
| Local (file system, local DB) | File-system permissions | No credential needed. Deny rules enforce path access. | PostToolUse hook to audit log. | Deny rules in enterprise managed settings. |

---

*Practice set of questions for the exam:* 

[CCDV-F Practice Quiz Game – 266 free questions for Claude Certified Developer – Foundations](https://pbhackzccdvfpractice.pages.dev/)

[CCDV-F Anthropic Exam - Free Actual Questions and Answers | ExamTopics](https://www.examtopics.com/exams/anthropic/ccdv-f/view/)

[Claude Certified Developer Questions: All 53 with Answers (CCDV-F) | Szymon Paluch](https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions)

[Claude Certified Developer Practice Exam | Your AI Department](https://youraidept.com/network/ccdv-f-practice-exam)

[Claude Artifact](https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8)

related certificates that are useful 

[Claude Certified Architect – Foundations Certification](https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification)

[Claude Certified Architect – Professional Certification](https://anthropic-partners.skilljar.com/claude-certified-architect-professional-certification)

claude code setup

[Claude Code Crash Course For Developers](https://www.youtube.com/watch?v=C2GpeepcmYs)

the full course 

[Claude Certified Developer Foundations (CCDV-F) Certification Course](https://www.youtube.com/watch?v=C_1QKZAcJjk)

the documentation - u need to login using your OP account -

[Claude Certified Developer - Foundations Prep Course](https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations)

---