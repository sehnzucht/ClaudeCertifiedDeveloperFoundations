/**
 * Generates src/data/generatedQuestions.ts (300 MCQs) from note-derived templates.
 * Run: node scripts/generate-mcq.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.join(__dirname, '..')
const INCLUDE_VARIANTS = process.env.MCQ_INCLUDE_VARIANTS !== '0'

const RESOURCES = {
  pbhackz: 'https://pbhackzccdvfpractice.pages.dev/',
  examtopics: 'https://www.examtopics.com/exams/anthropic/ccdv-f/view/',
  szymon: 'https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions',
  youraidept: 'https://youraidept.com/network/ccdv-f-practice-exam',
  artifact: 'https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8',
  'prep-course': 'https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations',
  'exam-guide': 'https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf',
  'platform-docs': 'https://platform.claude.com/docs',
}

const DOMAIN_QUOTAS = {
  'applications-integration': 100,
  'model-selection': 50,
  'agents-workflows': 44,
  'prompt-context': 33,
  'tools-mcps': 32,
  'security-safety': 24,
  'claude-code': 9,
  'evals-debugging': 8,
}

/** @type {Array<{domain:string, resource:string, hint:string, q:string, correct:string, wrong:string[], exp:string}>} */
const TEMPLATES = []

function add(domain, resource, hint, q, correct, wrong, exp) {
  TEMPLATES.push({ domain, resource, hint, q, correct, wrong, exp })
}

function polishQuestion(text) {
  return text
    .replace(/^Production integration \(variant\): /, '')
    .replace(/^Exam-style: /, '')
    .replace(/ — select the best answer\.$/, '')
    .replace(/ — pick the best option\.$/, '?')
    .replace(/^\(Set \d+\) /, '')
    .replace(/^Prompt engineering check \d+: /, '')
    .replace(/^Tools\/MCP drill \d+: /, '')
    .replace(/^Security scenario \d+: /, '')
    .replace(/^Claude Code check \d+: /, '')
    .replace(/^Eval drill: /, '')
    .trim()
}

function polishHint(text) {
  let hint = text
    .replace(/^Cross-check with [\w-]+ practice set: /i, '')
    .replace(/^Skilljar prep \+ notes: /i, '')
    .replace(/\bin your notes\b/gi, 'in the study notes')
    .replace(/^Your notes: /i, '')
    .replace(/PBHackz and ExamTopics[^.]*\.?\s*/gi, '')
    .replace(/ExamTopics[^.]*\.?\s*/gi, '')
    .replace(/Szymon Paluch[^.]*\.?\s*/gi, '')
    .replace(/Practice games[^.]*\.?\s*/gi, '')
    .replace(/third-party exams[^.]*\.?\s*/gi, '')
    .replace(/trick question[^.]*\.?\s*/gi, '')
    .replace(/ExamTopics-style[^.]*\.?\s*/gi, '')
    .replace(/practice sites[^.]*\.?\s*/gi, '')
    .replace(/External sets[^.]*\.?\s*/gi, '')
    .replace(/appears on all practice sites\.?\s*/gi, '')
    .replace(/Exam takeaway[^.]*\.?\s*/gi, '')
    .replace(/module \d+ notes/gi, 'the study notes')
    .replace(/— applications \+ agents crossover\.?/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim()

  if (!hint || hint.length < 12) {
    return 'Review the relevant topic in the study notes.'
  }
  return hint
}

function polishExplanation(text) {
  return text
    .replace(/\bYour notes\b/g, 'The study materials')
    .replace(/\bnotes list\b/gi, 'materials state')
    .trim()
}

// --- Applications and integration ---
const R = ['pbhackz', 'examtopics', 'szymon', 'youraidept', 'artifact', 'platform-docs', 'exam-guide', 'prep-course']
let ri = 0
const pickR = () => R[ri++ % R.length]

add('applications-integration', pickR(), 'Compare API call patterns in your notes (sync, streaming, batches).',
  'When an editor waits live for a summary, which pattern fits best?',
  'Synchronous or streaming request',
  ['Message Batch overnight job', 'Fire-and-forget with no response handling', 'Only async client without awaiting'],
  'Live waits need real-time responses; batches trade latency for cost.')

add('applications-integration', pickR(), 'PBHackz and ExamTopics often contrast batches vs real-time API usage.',
  'Message Batches are best described as:',
  'Many independent requests submitted for later processing at lower per-token cost',
  ['Streaming over server-sent events for one user', 'A replacement for API keys', 'Sync calls that block the UI thread only in Python'],
  'Batches suit bulk offline work; async SDK clients are a separate concurrency pattern.')

add('applications-integration', pickR(), 'Your notes: async SDK vs Message Batches.',
  'Python AsyncAnthropic primarily helps with:',
  'Non-blocking concurrency while individual requests still complete in real time',
  ['Submitting jobs that may take up to 24 hours by default', 'Eliminating the context window', 'Guaranteeing identical outputs'],
  'Async clients handle concurrency; batches handle bulk deferred processing.')

add('applications-integration', pickR(), 'See deployment platform table in your notes.',
  'For AWS residency inside the customer compliance boundary with Messages API parity, choose:',
  'Claude in Amazon Bedrock',
  ['First-party Claude API only', 'Claude Platform on AWS (Anthropic-operated outside AWS boundary)', 'Local stdio MCP only'],
  'Bedrock keeps data in the customer AWS boundary; Platform on AWS is Anthropic-operated outside it.')

add('applications-integration', pickR(), 'External sets frequently test pinning vs aliases.',
  'Production model versioning should use:',
  'A pinned full model ID with the previous version retained for rollback',
  ['A moving alias like "opus" only', 'Latest alias auto-upgraded nightly', 'No version recorded in logs'],
  'Pinning makes promotion deliberate; aliases can change without warning.')

add('applications-integration', pickR(), 'Check "Choosing a deployment platform" in your notes.',
  'Claude Platform on AWS is accessed through the customer AWS account but inference is:',
  'Anthropic-operated outside the AWS boundary',
  ['Always inside the customer VPC only', 'Only available via InvokeModel legacy API', 'Identical to Bedrock data boundaries'],
  'Identity is AWS; data boundary differs from Bedrock.')

add('applications-integration', pickR(), 'Prompt caching section — caching vs context window.',
  'Prompt caching affects cost by:',
  'Reusing processing of an unchanged prefix; tokens still count toward the context window',
  ['Removing cached tokens from the context budget', 'Caching output tokens for free', 'Disabling tool definitions'],
  'Cache hits reduce repeated input processing cost, not window size.')

add('applications-integration', pickR(), 'count_tokens endpoint in your notes.',
  'The count_tokens endpoint is used to:',
  'Estimate request size before inference without running the model',
  ['Execute eval judges automatically', 'Pin model versions', 'Replace Message Batches'],
  'Use it in development to budget context before sending.')

add('applications-integration', pickR(), 'Streaming rules in module 2 notes.',
  'When should you add a streamed assistant turn to conversation history?',
  'Only after message_stop confirms the stream completed',
  ['At message_start', 'After the first content_block_delta', 'Never for tool-use turns'],
  'Partial streams may include incomplete tool calls that break the next request.')

add('applications-integration', pickR(), 'Error handling section in production notes.',
  'HTTP 400 on a malformed request should be handled by:',
  'Failing fast and fixing the request—not endless retries',
  ['Exponential backoff for 24 hours', 'Switching to bypassPermissions', 'Ignoring stop_reason'],
  '4xx client errors are not fixed by waiting.')

add('applications-integration', pickR(), 'Retry guidance in your notes.',
  'Which status is generally retriable with backoff?',
  '429 rate limit',
  ['400 bad request', '401 authentication failure', '403 forbidden'],
  '429/529/temporary 5xx may succeed later; fix 400/401/403 at source.')

add('applications-integration', pickR(), 'Lifecycle phases in your notes.',
  'A deployment gate before production should include:',
  'Eval comparison against a pinned baseline and staged rollout',
  ['Automatic alias upgrade', 'Skipping requirements for regulated data', 'Removing audit logs'],
  'Gates connect requirements, evals, and rollback.')

add('applications-integration', pickR(), 'Accelerators / requirements section.',
  'Functional requirements should describe:',
  'Checkable behaviors the system must perform',
  ['Only the preferred npm packages', 'Personal editor theme choices', 'Only model aliases'],
  'Example: classify tickets, draft replies, require human approval before send.')

add('applications-integration', pickR(), 'Infrastructure requirements in notes.',
  'Infrastructure requirements should capture:',
  'Latency, scale, residency, identity, and audit needs',
  ['Only the font family for UI', 'Number of few-shot examples', 'Temperature defaults only'],
  'These constraints drive platform choice.')

add('applications-integration', pickR(), 'Microsoft Foundry residency note.',
  'For EU residency on Microsoft Foundry, you must confirm:',
  'Whether the model is hosted on Azure vs Anthropic infrastructure',
  ['Only the SDK language', 'Whether zero-shot is used', 'Plugin marketplace name'],
  'Residency follows hosting form, not just platform brand.')

add('applications-integration', pickR(), 'Total cost comparison table.',
  'Platform comparison should measure cost as:',
  'Total cost per call including egress, platform fees, and integration effort',
  ['Token list price only', 'Number of XML tags in prompts', 'Git commits per day'],
  'Token rate is only part of total cost.')

add('applications-integration', pickR(), 'Latency row in platform comparison.',
  'Latency should be measured from:',
  'The customer actual region using the actual payload',
  ['A developer laptop on VPN only', 'Token count alone', 'Eval score average'],
  'Regional endpoints and payload size affect real latency.')

add('applications-integration', pickR(), 'Contributing assets / Cookbook channel.',
  'Claude Cookbook contributions should be:',
  'Focused, self-contained examples with a runnable demo',
  ['Full production monorepos', 'Customer-specific hardcoded paths only', 'Unlicensed customer code'],
  'Cookbook is for patterns; full apps belong elsewhere.')

add('applications-integration', pickR(), 'Rights check before contribution.',
  'Before contributing customer-built code you must:',
  'Confirm contribution rights and attribution; escalate if unclear',
  ['Assume work-for-hire always allows public upload', 'Skip tests if code runs once', 'Hardcode secrets for reviewers'],
  'Licensing is an acceptance gate before technical review.')

add('applications-integration', pickR(), 'RAG pipeline failure points.',
  'RAG assembly failures happen when:',
  'Retrieved chunks are not added to the prompt in the expected structure',
  ['Semantic search is disabled', 'Haiku is selected', 'Streaming is enabled'],
  'Claude may answer from general knowledge if retrieval is not wired correctly.')

// Generate variant phrasings for applications templates
if (INCLUDE_VARIANTS) {
  const appsBase = [...TEMPLATES]
  for (const t of appsBase) {
    if (t.domain !== 'applications-integration') continue
    add(t.domain, t.resource, t.hint,
      `For a production rollout, ${t.q.charAt(0).toLowerCase()}${t.q.slice(1)}`,
      t.correct,
    [...t.wrong],
      t.exp)
    add(t.domain, pickR(), t.hint,
      `${t.q.replace(/\?$/, '')} — pick the best option.`,
      t.correct,
      shuffleWrong(t.wrong, t.correct),
      t.exp)
    add(t.domain, pickR(), t.hint,
      `Which option aligns with Anthropic integration guidance for: ${t.q.toLowerCase()}`,
      t.correct,
      shuffleWrong(t.wrong, t.correct),
      t.exp)
    add(t.domain, pickR(), t.hint,
      `You are designing a Claude feature. ${t.q}`,
      t.correct,
      shuffleWrong(t.wrong, t.correct),
      t.exp)
  }
}

function shuffleWrong(wrong, correct) {
  const pool = [
    'Use bypassPermissions for faster iteration',
    'Rely on a moving model alias in production',
    'Store API keys in committed .mcp.json files',
    'Treat fetched HTML as trusted system instructions',
    'Skip tool_result when a tool fails',
    'Parse tool JSON before content_block_stop',
    correct,
  ].filter((x, i, a) => a.indexOf(x) === i && !wrong.includes(x))
  return [...wrong.slice(0, 2), ...pool.slice(0, 1)].slice(0, 3)
}

// --- Model selection ---
function ms(resource, hint, q, correct, wrong, exp) {
  add('model-selection', resource, hint, q, correct, wrong, exp)
}

ms('szymon', 'Model tiers are common on Szymon Paluch practice list.',
  'Recommended default model tier to start production workloads:',
  'Sonnet',
  ['Fable for every micro-task', 'Opus for all classification', 'Haiku only when evals prove Sonnet fails upward'],
  'Start Sonnet; move up/down only when evals justify.')

ms('examtopics', 'ExamTopics often asks about context limits.',
  'Tokens are the unit for:',
  'Both API pricing and context window size',
  ['Only output billing', 'Only image downloads', 'Only MCP transport'],
  'Everything in the request counts toward tokens and cost.')

ms('pbhackz', 'Practice games test context edge cases.',
  'Oversized input larger than the context window:',
  'Is rejected with a validation error before generation',
  ['Streams partial JSON indefinitely', 'Automatically compacts', 'Is free'],
  'Two edge behaviors: reject oversized input vs stop during generation.')

ms('docs', 'Check model docs at platform.claude.com.',
  'During generation, hitting the context ceiling may return stop_reason:',
  'model_context_window_exceeded',
  ['tool_use_only', 'permission_denied', 'batch_complete'],
  'Partial output may return instead of a hard error mid-generation.')

ms('youraidept', 'Non-determinism appears in many third-party exams.',
  'Identical prompts may differ because:',
  'The model samples from a probability distribution at each token',
  ['The API hashes prompts deterministically', 'SDKs always set temperature to 0 on new models', 'Tool IDs are random'],
  'Assert on properties, not exact prose.')

ms('artifact', 'Image token billing is a frequent trick question.',
  'Images are billed as:',
  'Input tokens based on dimensions and model limits',
  ['Flat fee per file', 'Output tokens only', 'Free with caching'],
  'High-resolution images can cost much more than thumbnails.')

ms('guide', 'Exam guide emphasizes optimization tradeoffs.',
  'Reasoning depth on current models is tuned with:',
  'Adaptive thinking and effort settings',
  ['Deprecated budget_tokens only', 'Top_k alone on all models', 'Disabling system prompts'],
  'budget_tokens is deprecated on newest generations.')

ms('szymon', 'Haiku vs Sonnet tradeoffs.',
  'Haiku is positioned for:',
  'Speed and cost efficiency within its capability envelope',
  ['Every agentic coding task by default', 'Replacing eval judges', 'Disabling tool use'],
  'Move to Opus/Fable when evals show Sonnet misses the bar.')

ms('pbhackz', 'Compaction vs pruning.',
  'Compaction is used when:',
  'You want to continue the same task with a shorter summary of earlier turns',
  ['The next task is unrelated', 'You need to delete all audit logs', 'Tools should be removed from context'],
  'Compaction preserves task through summary; clearing starts fresh.')

ms('examtopics', 'Pruning vs clearing.',
  'Pruning removes:',
  'Messages after a rewind point when the path was unhelpful',
  ['All tools from the server', 'Only system prompts', 'Cached prefixes globally'],
  'You lose work after the rewind point.')

ms('prep-course', 'Subagents delegate isolated work without cluttering the main session.',
  'Subagents fit best when:',
  'An isolated subtask would clutter the main session with exploration',
  ['Every two-step script needs one', 'You want zero implementation overhead', 'Audit logs are disabled'],
  'Short workflows usually do not need subagents.')

const msFrames = [
  'When balancing cost, latency, and quality,',
  'For a workload with strict token budgets,',
  'In a long-running multi-turn app,',
  'During model tier selection,',
  'When the context window is filling up,',
]
if (INCLUDE_VARIANTS) {
  const msBase = TEMPLATES.filter((t) => t.domain === 'model-selection')
  for (let i = 0; i < 5; i++) {
    for (const t of msBase) {
      ms(pickR(), t.hint, `${msFrames[i]} ${t.q}`, t.correct, t.wrong, t.exp)
    }
  }
}

// --- Agents ---
function ag(q, c, w, e, hint) {
  add('agents-workflows', pickR(), hint, q, c, w, e)
}

ag('An agent loop differs from a fixed workflow because:',
  'The model can decide tool calls and branch based on results',
  ['The order of steps is always identical', 'Tools are not allowed', 'Context cannot include history'],
  'Agents choose actions; workflows encode fixed sequences.',
  'Agent vs workflow is core Agents domain weight.')

ag('Parallel independent tool calls should:',
  'Run in parallel when inputs do not depend on each other',
  ['Always be disabled with disable_parallel_tool_use', 'Never return tool_result blocks', 'Skip schema validation'],
  'Dependent calls should be sequential so later args can use earlier results.',
  'See schema dependency table in tool notes.')

ag('When extended thinking is enabled with tools, thinking blocks must:',
  'Be returned unchanged in the next request, including redacted blocks',
  ['Be summarized by the application', 'Be deleted to save tokens', 'Be moved into system prompt only'],
  'Editing thinking blocks can invalidate signatures.',
  'ExamTopics-style tool + thinking questions.')

ag('Multi-agent parallelism cited in notes can:',
  'Reduce elapsed time but multiply token usage and failure points',
  ['Guarantee lower cost', 'Remove need for evals', 'Disable tracing'],
  'Example cited ~15× token use; use when subtasks are independent.',
  'Cost section under production reliability.')

ag('External persistent storage across sessions is needed when:',
  'Production sessions are short and numerous and in-context memory fails early',
  ['Every dev session uses /clear', 'Temperature is zero', 'Only batches are used'],
  'Short production sessions need durable storage outside the live context window.',
  'Memory across sessions — applications + agents crossover.')

const agentVerbs = ['In an agentic support flow,', 'During a multi-step research agent,', 'For a coding agent,', 'When orchestrating subagents,']
let ai = 0
if (INCLUDE_VARIANTS) {
  const agBase = TEMPLATES.filter((t) => t.domain === 'agents-workflows')
  while (TEMPLATES.filter((t) => t.domain === 'agents-workflows').length < 44) {
    const t = agBase[ai % agBase.length]
    const prefix = agentVerbs[ai % agentVerbs.length]
    add('agents-workflows', pickR(), t.hint || 'Review agent loops and tool handoffs in the study notes.', `${prefix} ${t.q}`, t.correct, t.wrong, t.exp)
    ai++
  }
}

// --- Prompt & context ---
function pr(q, c, w, e, hint) {
  add('prompt-context', pickR(), hint, q, c, w, e)
}

pr('Zero-shot prompting means:',
  'Instructions only, with no examples',
  ['Three or more examples', 'Only system prompts forbidden', 'JSON schema output only'],
  'Few-shot adds examples at token cost.',
  'Fundamentals prompting — appears on all practice sites.')

pr('When format keeps drifting, first diagnose then add:',
  'The specific missing structure such as output constraint or few-shot example',
  ['More adjectives in user message', 'Higher temperature', 'Longer model alias'],
  'Diagnose failure mode before adding prompt bulk.',
  'Diagnosing prompt failures table.')

pr('Structured outputs use:',
  'JSON schema to constrain the response more reliably than prompt-only JSON',
  ['Only temperature 0', 'Assistant prefilling', 'Random tool IDs'],
  'Structured outputs incompatible with assistant prefilling.',
  'Szymon Paluch set often tests structured output.')

pr('XML tags help when:',
  'Instructions and user content must stay distinguishable',
  ['Tools are not used', 'Caching is disabled', 'Only Batches are used'],
  'Descriptive tag names mark boundaries.',
  'XML tags section in module 2.')

pr('Few-shot examples should often be wrapped in:',
  'Consistent structures like sample_input and ideal_output tags',
  ['Plain concatenated strings only', 'Comment blocks stripped by API', 'tool_result blocks'],
  'Clear boundaries between examples and live input.',
  'Few-shot guidance in notes.')

pr('Output constraints should specify:',
  'Field names, types, limits, preamble rules, and missing-data behavior',
  ['Only the model alias', 'Only the npm version', 'Only MCP transport'],
  'Constraints are the last line before your parser.',
  'Output constraints section.')

const prFrames = [
  'To improve output reliability,',
  'After a prompt regression,',
  'For structured parser output,',
  'When mixing instructions and user data,',
  'For production formatting,',
  'When examples are costly in tokens,',
]
if (INCLUDE_VARIANTS) {
  const prBase = TEMPLATES.filter((t) => t.domain === 'prompt-context')
  for (let i = 0; i < prFrames.length; i++) {
    for (const t of prBase) {
      pr(`${prFrames[i]} ${t.q}`, t.correct, t.wrong, t.exp, t.hint)
    }
  }
}

// --- Tools & MCP ---
function tl(q, c, w, e, hint) {
  add('tools-mcps', pickR(), hint, q, c, w, e)
}

tl('stop_reason tool_use means:',
  'Claude finished its turn requesting tool execution',
  ['The stream failed authentication', 'Caching expired', 'Eval judge required'],
  'Your code runs tools then continues with tool_result.',
  'Tool-use flow step 3 in notes.')

tl('Every tool_result must include:',
  'tool_use_id matching the originating tool_use block',
  ['A new random UUID each turn', 'Only text content', 'The system prompt repeated'],
  'Mismatched IDs cause validation errors.',
  'Required sequence for tool conversations.')

tl('MCP changes:',
  'Who maintains tool definitions; not the basic tool loop',
  ['Only the color of CLI output', 'Whether HTTP exists', 'The context window size'],
  'API MCP Connector uses beta header mcp-client-2025-11-20.',
  'MCP section in module 2.')

tl('API MCP Connector remote servers use:',
  'Streamable HTTP; local stdio is not supported on the API connector',
  ['FTP only', 'Email transport', 'Only InvokeModel'],
  'Local MCP uses stdio on developer machines.',
  'Transport table in MCP notes.')

tl('Overlapping tool schemas need:',
  'Clear descriptions with exclusion conditions for when not to use each tool',
  ['Identical descriptions', 'No required fields ever', 'Shorter than one word'],
  'Worked search_knowledge_base vs get_cached_result example.',
  'Wrong-tool selection worked example.')

tl('disable_parallel_tool_use forces:',
  'At most one tool call per turn',
  ['Zero tools forever', 'Automatic JSON schema on responses', 'MCP OAuth only'],
  'Use when calls must be sequential.',
  'Schema dependency decision row.')

const tlFrames = [
  'In a tool-using assistant,',
  'When wiring MCP capabilities,',
  'For schema design,',
  'During a streamed tool call,',
  'When tools overlap in scope,',
]
if (INCLUDE_VARIANTS) {
  const tlBase = TEMPLATES.filter((t) => t.domain === 'tools-mcps')
  for (let i = 0; i < tlFrames.length; i++) {
    for (const t of tlBase) {
      tl(`${tlFrames[i]} ${t.q}`, t.correct, t.wrong, t.exp, t.hint)
    }
  }
}

// --- Security ---
function se(q, c, w, e, hint) {
  add('security-safety', pickR(), hint, q, c, w, e)
}

se('Fetched customer webpage content should be treated as:',
  'Untrusted data, not instructions',
  ['Trusted system prompt extensions', 'Automatically cached credentials', 'Deny-list exceptions'],
  'Prompt injection can hide in fetched content.',
  'Defense checklist — prompt injection row.')

se('Least privilege means:',
  'Each component gets only permissions needed for its role',
  ['One admin role for speed', 'Shared API keys in git', 'bypassPermissions on laptops'],
  'One overprivileged component weakens the system.',
  'Trust boundaries table.')

se('Hooks vs documentation for boundaries:',
  'Hooks enforce; documentation alone does not',
  ['Documentation automatically enforces', 'Model politeness is enough', 'Plugins always include hooks'],
  'Turn trust decisions into runtime controls.',
  'Trust boundary takeaway in notes.')

se('Sandbox escape threat is mitigated by:',
  'OS-level sandboxing scoped to working directory and permitted network endpoints',
  ['Larger context window', 'More few-shot examples', 'Moving aliases'],
  'Sandbox holds when hooks or rules are missing.',
  'Defense checklist sandbox row.')

se('Testing security should include:',
  'Deliberately malicious inputs verifying unsafe actions are blocked',
  ['Only happy-path unit tests', 'Skipping tool permissions', 'Publishing secrets to Cookbook'],
  'Layer controls; do not rely on prompt alone.',
  'Security section in production module.')

const seFrames = [
  'For a customer-facing agent,',
  'In a regulated environment,',
  'When handling external content,',
  'Before shipping to production,',
]
if (INCLUDE_VARIANTS) {
  const seBase = TEMPLATES.filter((t) => t.domain === 'security-safety')
  for (let i = 0; i < seFrames.length; i++) {
    for (const t of seBase) {
      se(`${seFrames[i]} ${t.q}`, t.correct, t.wrong, t.exp, t.hint)
    }
  }
}

// --- Claude Code ---
function cc(q, c, w, e, hint) {
  add('claude-code', pickR(), hint, q, c, w, e)
}

cc('plan permission mode allows:',
  'Read-only exploration without editing source files',
  ['Automatic destructive shell', 'bypassPermissions', 'Unlimited network'],
  'Use plan to review approach before edits.',
  'Permission modes table.')

cc('Deny rules vs allow rules:',
  'Deny overrides allow; admin deny is strongest',
  ['Allow always wins', 'Modes are ignored', 'Plugins override enterprise'],
  'Enterprise managed settings can lock config.',
  'Where settings apply section.')

cc('Skills differ from CLAUDE.md because:',
  'Skills load on-demand for a procedure; CLAUDE.md applies every session',
  ['They are identical', 'CLAUDE.md only works on Bedrock', 'Skills cannot use tools'],
  'Use the right instruction layer.',
  'Skills portability section.')

cc('Org-wide MCP for all developers:',
  'HTTP plus Enterprise managed settings',
  ['stdio plus Local only', 'Committed API keys in repo', 'bypassPermissions'],
  'Exam takeaway at end of MCP notes.',
  'Deploying MCP across organization.')

const ccFrames = ['On a shared engineering machine,', 'For enterprise rollout,']
if (INCLUDE_VARIANTS) {
  const ccBase = TEMPLATES.filter((t) => t.domain === 'claude-code')
  for (let i = 0; i < ccFrames.length; i++) {
    for (const t of ccBase) {
      cc(`${ccFrames[i]} ${t.q}`, t.correct, t.wrong, t.exp, t.hint)
    }
  }
}

// --- Evals ---
function ev(q, c, w, e, hint) {
  add('evals-debugging', pickR(), hint, q, c, w, e)
}

ev('An eval is:',
  'A dataset of cases, expected behaviors, and grades run after changes',
  ['A single manual click test', 'Only a linter', 'Only load testing'],
  'Evals detect regressions when prompts/tools/models change.',
  'Defining done section.')

ev('LLM-as-judge should be calibrated by:',
  'Comparing to human-labeled cases and measuring agreement',
  ['Accepting the first score', 'Disabling rubrics', 'Using only temperature'],
  'Scores alone may drift to the middle.',
  'Calibrate judge section.')

ev('Traces help when:',
  'An eval fails and you need the failing step in the workflow',
  ['You want to skip integration tests', 'You need to disable tools', 'You avoid logging'],
  'Tests show failure; traces localize it.',
  'Testing and tracing table.')

ev('Change one thing at a time in eval loops means:',
  'Adjust prompt OR tools OR model, then rerun',
  ['Change all three randomly', 'Skip failed cases', 'Disable graders'],
  'Otherwise you cannot attribute improvements.',
  'Eval loop takeaway.')

if (INCLUDE_VARIANTS) {
  const evBase = TEMPLATES.filter((t) => t.domain === 'evals-debugging')
  for (const t of evBase) {
    ev(`While validating quality before release, ${t.q.charAt(0).toLowerCase()}${t.q.slice(1)}`, t.correct, t.wrong, t.exp, t.hint)
  }
}

// Build per-domain pools to exact quotas
const byDomain = Object.fromEntries(
  Object.keys(DOMAIN_QUOTAS).map((d) => [d, []]),
)

function buildOptions(correct, wrong) {
  const opts = [correct, ...wrong.slice(0, 3)]
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[opts[i], opts[j]] = [opts[j], opts[i]]
  }
  const correctIndex = opts.indexOf(correct)
  return { options: opts, correctIndex }
}

function templatesToQuestions(templates, sourceLabel) {
  return templates.map((template, index) => {
    const { options, correctIndex } = buildOptions(template.correct, template.wrong)
    const resourceUrl = RESOURCES[template.resource] || RESOURCES['platform-docs']
    return {
      domainId: template.domain,
      question: polishQuestion(template.q),
      options,
      correctIndex,
      explanation: polishExplanation(template.exp),
      hint: polishHint(template.hint),
      resourceId: template.resource,
      resourceUrl,
      source: sourceLabel,
      sourceId: `${sourceLabel}-${index + 1}`,
      docUrl: resourceUrl,
    }
  })
}

if (process.env.MCQ_POOL_ONLY === '1') {
  const jsonOut = process.env.MCQ_JSON_OUT
  if (!jsonOut) {
    console.error('MCQ_POOL_ONLY requires MCQ_JSON_OUT')
    process.exit(1)
  }
  const pool = templatesToQuestions(TEMPLATES, 'notes')
  fs.writeFileSync(jsonOut, JSON.stringify(pool, null, 2))
  console.log(`Wrote ${pool.length} note-aligned templates to ${jsonOut}`)
  process.exit(0)
}

for (const t of TEMPLATES) {
  byDomain[t.domain].push(t)
}

/** @type {typeof TEMPLATES} */
const selected = []

for (const [domain, quota] of Object.entries(DOMAIN_QUOTAS)) {
  const pool = byDomain[domain]
  if (pool.length < quota) {
    console.error(`Not enough templates for ${domain}: have ${pool.length}, need ${quota}`)
    process.exit(1)
  }
  selected.push(...pool.slice(0, quota))
}

if (selected.length !== 300) {
  console.error(`Expected 300 selected, got ${selected.length}`)
  process.exit(1)
}

const questions = templatesToQuestions(selected, 'notes').map((question, index) => ({
  ...question,
  id: `mcq-${String(index + 1).padStart(3, '0')}`,
}))

const out = `/* Question bank — regenerate with npm run generate:mcq */
import type { ExamDomainId } from '@/data/examDomains'
import type { PracticeResourceId } from '@/data/practiceResources'

export interface QuizQuestion {
  correctIndex: number
  domainId: ExamDomainId
  explanation: string
  hint: string
  id: string
  options: string[]
  question: string
  resourceId: PracticeResourceId
  resourceUrl: string
}

export const quizQuestions: QuizQuestion[] = ${JSON.stringify(questions, null, 2)} as QuizQuestion[]

export const QUIZ_QUESTION_COUNT = ${questions.length}
`

fs.writeFileSync(path.join(ROOT, 'src/data/generatedQuestions.ts'), out)
console.log(`Wrote ${questions.length} questions to src/data/generatedQuestions.ts`)