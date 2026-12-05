/* Question bank — regenerate with npm run generate:mcq */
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

export const quizQuestions: QuizQuestion[] = [
  {
    "id": "mcq-001",
    "domainId": "applications-integration",
    "question": "When an editor waits live for a summary, which pattern fits best?",
    "options": [
      "Only async client without awaiting",
      "Message Batch overnight job",
      "Synchronous or streaming request",
      "Fire-and-forget with no response handling"
    ],
    "correctIndex": 2,
    "explanation": "Live waits need real-time responses; batches trade latency for cost.",
    "hint": "Compare API call patterns in the study notes (sync, streaming, batches).",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-002",
    "domainId": "applications-integration",
    "question": "Message Batches are best described as:",
    "options": [
      "Sync calls that block the UI thread only in Python",
      "Many independent requests submitted for later processing at lower per-token cost",
      "A replacement for API keys",
      "Streaming over server-sent events for one user"
    ],
    "correctIndex": 1,
    "explanation": "Batches suit bulk offline work; async SDK clients are a separate concurrency pattern.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-003",
    "domainId": "applications-integration",
    "question": "Python AsyncAnthropic primarily helps with:",
    "options": [
      "Non-blocking concurrency while individual requests still complete in real time",
      "Eliminating the context window",
      "Guaranteeing identical outputs",
      "Submitting jobs that may take up to 24 hours by default"
    ],
    "correctIndex": 0,
    "explanation": "Async clients handle concurrency; batches handle bulk deferred processing.",
    "hint": "async SDK vs Message Batches.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-004",
    "domainId": "applications-integration",
    "question": "For AWS residency inside the customer compliance boundary with Messages API parity, choose:",
    "options": [
      "Claude in Amazon Bedrock",
      "Local stdio MCP only",
      "Claude Platform on AWS (Anthropic-operated outside AWS boundary)",
      "First-party Claude API only"
    ],
    "correctIndex": 0,
    "explanation": "Bedrock keeps data in the customer AWS boundary; Platform on AWS is Anthropic-operated outside it.",
    "hint": "See deployment platform table in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-005",
    "domainId": "applications-integration",
    "question": "Production model versioning should use:",
    "options": [
      "Latest alias auto-upgraded nightly",
      "A pinned full model ID with the previous version retained for rollback",
      "No version recorded in logs",
      "A moving alias like \"opus\" only"
    ],
    "correctIndex": 1,
    "explanation": "Pinning makes promotion deliberate; aliases can change without warning.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-006",
    "domainId": "applications-integration",
    "question": "Claude Platform on AWS is accessed through the customer AWS account but inference is:",
    "options": [
      "Only available via InvokeModel legacy API",
      "Anthropic-operated outside the AWS boundary",
      "Identical to Bedrock data boundaries",
      "Always inside the customer VPC only"
    ],
    "correctIndex": 1,
    "explanation": "Identity is AWS; data boundary differs from Bedrock.",
    "hint": "Check \"Choosing a deployment platform\" in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-007",
    "domainId": "applications-integration",
    "question": "Prompt caching affects cost by:",
    "options": [
      "Caching output tokens for free",
      "Removing cached tokens from the context budget",
      "Reusing processing of an unchanged prefix; tokens still count toward the context window",
      "Disabling tool definitions"
    ],
    "correctIndex": 2,
    "explanation": "Cache hits reduce repeated input processing cost, not window size.",
    "hint": "Prompt caching section — caching vs context window.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-008",
    "domainId": "applications-integration",
    "question": "The count_tokens endpoint is used to:",
    "options": [
      "Execute eval judges automatically",
      "Replace Message Batches",
      "Estimate request size before inference without running the model",
      "Pin model versions"
    ],
    "correctIndex": 2,
    "explanation": "Use it in development to budget context before sending.",
    "hint": "count_tokens endpoint in the study notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-009",
    "domainId": "applications-integration",
    "question": "When should you add a streamed assistant turn to conversation history?",
    "options": [
      "Only after message_stop confirms the stream completed",
      "After the first content_block_delta",
      "At message_start",
      "Never for tool-use turns"
    ],
    "correctIndex": 0,
    "explanation": "Partial streams may include incomplete tool calls that break the next request.",
    "hint": "Streaming rules in the study notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-010",
    "domainId": "applications-integration",
    "question": "HTTP 400 on a malformed request should be handled by:",
    "options": [
      "Switching to bypassPermissions",
      "Ignoring stop_reason",
      "Failing fast and fixing the request—not endless retries",
      "Exponential backoff for 24 hours"
    ],
    "correctIndex": 2,
    "explanation": "4xx client errors are not fixed by waiting.",
    "hint": "Error handling section in production notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-011",
    "domainId": "applications-integration",
    "question": "Which status is generally retriable with backoff?",
    "options": [
      "400 bad request",
      "403 forbidden",
      "429 rate limit",
      "401 authentication failure"
    ],
    "correctIndex": 2,
    "explanation": "429/529/temporary 5xx may succeed later; fix 400/401/403 at source.",
    "hint": "Retry guidance in the study notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-012",
    "domainId": "applications-integration",
    "question": "A deployment gate before production should include:",
    "options": [
      "Skipping requirements for regulated data",
      "Automatic alias upgrade",
      "Eval comparison against a pinned baseline and staged rollout",
      "Removing audit logs"
    ],
    "correctIndex": 2,
    "explanation": "Gates connect requirements, evals, and rollback.",
    "hint": "Lifecycle phases in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-013",
    "domainId": "applications-integration",
    "question": "Functional requirements should describe:",
    "options": [
      "Only model aliases",
      "Checkable behaviors the system must perform",
      "Personal editor theme choices",
      "Only the preferred npm packages"
    ],
    "correctIndex": 1,
    "explanation": "Example: classify tickets, draft replies, require human approval before send.",
    "hint": "Accelerators / requirements section.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-014",
    "domainId": "applications-integration",
    "question": "Infrastructure requirements should capture:",
    "options": [
      "Latency, scale, residency, identity, and audit needs",
      "Number of few-shot examples",
      "Temperature defaults only",
      "Only the font family for UI"
    ],
    "correctIndex": 0,
    "explanation": "These constraints drive platform choice.",
    "hint": "Infrastructure requirements in notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-015",
    "domainId": "applications-integration",
    "question": "For EU residency on Microsoft Foundry, you must confirm:",
    "options": [
      "Plugin marketplace name",
      "Only the SDK language",
      "Whether zero-shot is used",
      "Whether the model is hosted on Azure vs Anthropic infrastructure"
    ],
    "correctIndex": 3,
    "explanation": "Residency follows hosting form, not just platform brand.",
    "hint": "Microsoft Foundry residency note.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-016",
    "domainId": "applications-integration",
    "question": "Platform comparison should measure cost as:",
    "options": [
      "Number of XML tags in prompts",
      "Token list price only",
      "Total cost per call including egress, platform fees, and integration effort",
      "Git commits per day"
    ],
    "correctIndex": 2,
    "explanation": "Token rate is only part of total cost.",
    "hint": "Total cost comparison table.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-017",
    "domainId": "applications-integration",
    "question": "Latency should be measured from:",
    "options": [
      "The customer actual region using the actual payload",
      "A developer laptop on VPN only",
      "Token count alone",
      "Eval score average"
    ],
    "correctIndex": 0,
    "explanation": "Regional endpoints and payload size affect real latency.",
    "hint": "Latency row in platform comparison.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-018",
    "domainId": "applications-integration",
    "question": "Claude Cookbook contributions should be:",
    "options": [
      "Customer-specific hardcoded paths only",
      "Unlicensed customer code",
      "Full production monorepos",
      "Focused, self-contained examples with a runnable demo"
    ],
    "correctIndex": 3,
    "explanation": "Cookbook is for patterns; full apps belong elsewhere.",
    "hint": "Contributing assets / Cookbook channel.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-019",
    "domainId": "applications-integration",
    "question": "Before contributing customer-built code you must:",
    "options": [
      "Confirm contribution rights and attribution; escalate if unclear",
      "Skip tests if code runs once",
      "Hardcode secrets for reviewers",
      "Assume work-for-hire always allows public upload"
    ],
    "correctIndex": 0,
    "explanation": "Licensing is an acceptance gate before technical review.",
    "hint": "Rights check before contribution.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-020",
    "domainId": "applications-integration",
    "question": "RAG assembly failures happen when:",
    "options": [
      "Semantic search is disabled",
      "Haiku is selected",
      "Streaming is enabled",
      "Retrieved chunks are not added to the prompt in the expected structure"
    ],
    "correctIndex": 3,
    "explanation": "Claude may answer from general knowledge if retrieval is not wired correctly.",
    "hint": "RAG pipeline failure points.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-021",
    "domainId": "applications-integration",
    "question": "For a production rollout, when an editor waits live for a summary, which pattern fits best?",
    "options": [
      "Synchronous or streaming request",
      "Message Batch overnight job",
      "Fire-and-forget with no response handling",
      "Only async client without awaiting"
    ],
    "correctIndex": 0,
    "explanation": "Live waits need real-time responses; batches trade latency for cost.",
    "hint": "Compare API call patterns in the study notes (sync, streaming, batches).",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-022",
    "domainId": "applications-integration",
    "question": "When an editor waits live for a summary, which pattern fits best?",
    "options": [
      "Synchronous or streaming request",
      "Use bypassPermissions for faster iteration",
      "Message Batch overnight job",
      "Fire-and-forget with no response handling"
    ],
    "correctIndex": 0,
    "explanation": "Live waits need real-time responses; batches trade latency for cost.",
    "hint": "Compare API call patterns in the study notes (sync, streaming, batches).",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-023",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: when an editor waits live for a summary, which pattern fits best?",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Fire-and-forget with no response handling",
      "Synchronous or streaming request",
      "Message Batch overnight job"
    ],
    "correctIndex": 2,
    "explanation": "Live waits need real-time responses; batches trade latency for cost.",
    "hint": "Compare API call patterns in the study notes (sync, streaming, batches).",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-024",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. When an editor waits live for a summary, which pattern fits best?",
    "options": [
      "Message Batch overnight job",
      "Use bypassPermissions for faster iteration",
      "Fire-and-forget with no response handling",
      "Synchronous or streaming request"
    ],
    "correctIndex": 3,
    "explanation": "Live waits need real-time responses; batches trade latency for cost.",
    "hint": "Compare API call patterns in the study notes (sync, streaming, batches).",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-025",
    "domainId": "applications-integration",
    "question": "For a production rollout, message Batches are best described as:",
    "options": [
      "Streaming over server-sent events for one user",
      "A replacement for API keys",
      "Many independent requests submitted for later processing at lower per-token cost",
      "Sync calls that block the UI thread only in Python"
    ],
    "correctIndex": 2,
    "explanation": "Batches suit bulk offline work; async SDK clients are a separate concurrency pattern.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-026",
    "domainId": "applications-integration",
    "question": "Message Batches are best described as:?",
    "options": [
      "A replacement for API keys",
      "Use bypassPermissions for faster iteration",
      "Many independent requests submitted for later processing at lower per-token cost",
      "Streaming over server-sent events for one user"
    ],
    "correctIndex": 2,
    "explanation": "Batches suit bulk offline work; async SDK clients are a separate concurrency pattern.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-027",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: message batches are best described as:",
    "options": [
      "A replacement for API keys",
      "Streaming over server-sent events for one user",
      "Use bypassPermissions for faster iteration",
      "Many independent requests submitted for later processing at lower per-token cost"
    ],
    "correctIndex": 3,
    "explanation": "Batches suit bulk offline work; async SDK clients are a separate concurrency pattern.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-028",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Message Batches are best described as:",
    "options": [
      "Streaming over server-sent events for one user",
      "Use bypassPermissions for faster iteration",
      "A replacement for API keys",
      "Many independent requests submitted for later processing at lower per-token cost"
    ],
    "correctIndex": 3,
    "explanation": "Batches suit bulk offline work; async SDK clients are a separate concurrency pattern.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-029",
    "domainId": "applications-integration",
    "question": "For a production rollout, python AsyncAnthropic primarily helps with:",
    "options": [
      "Guaranteeing identical outputs",
      "Eliminating the context window",
      "Non-blocking concurrency while individual requests still complete in real time",
      "Submitting jobs that may take up to 24 hours by default"
    ],
    "correctIndex": 2,
    "explanation": "Async clients handle concurrency; batches handle bulk deferred processing.",
    "hint": "async SDK vs Message Batches.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-030",
    "domainId": "applications-integration",
    "question": "Python AsyncAnthropic primarily helps with:?",
    "options": [
      "Eliminating the context window",
      "Submitting jobs that may take up to 24 hours by default",
      "Use bypassPermissions for faster iteration",
      "Non-blocking concurrency while individual requests still complete in real time"
    ],
    "correctIndex": 3,
    "explanation": "Async clients handle concurrency; batches handle bulk deferred processing.",
    "hint": "async SDK vs Message Batches.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-031",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: python asyncanthropic primarily helps with:",
    "options": [
      "Eliminating the context window",
      "Use bypassPermissions for faster iteration",
      "Submitting jobs that may take up to 24 hours by default",
      "Non-blocking concurrency while individual requests still complete in real time"
    ],
    "correctIndex": 3,
    "explanation": "Async clients handle concurrency; batches handle bulk deferred processing.",
    "hint": "async SDK vs Message Batches.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-032",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Python AsyncAnthropic primarily helps with:",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Eliminating the context window",
      "Submitting jobs that may take up to 24 hours by default",
      "Non-blocking concurrency while individual requests still complete in real time"
    ],
    "correctIndex": 3,
    "explanation": "Async clients handle concurrency; batches handle bulk deferred processing.",
    "hint": "async SDK vs Message Batches.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-033",
    "domainId": "applications-integration",
    "question": "For a production rollout, for AWS residency inside the customer compliance boundary with Messages API parity, choose:",
    "options": [
      "Claude in Amazon Bedrock",
      "First-party Claude API only",
      "Local stdio MCP only",
      "Claude Platform on AWS (Anthropic-operated outside AWS boundary)"
    ],
    "correctIndex": 0,
    "explanation": "Bedrock keeps data in the customer AWS boundary; Platform on AWS is Anthropic-operated outside it.",
    "hint": "See deployment platform table in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-034",
    "domainId": "applications-integration",
    "question": "For AWS residency inside the customer compliance boundary with Messages API parity, choose:?",
    "options": [
      "Claude in Amazon Bedrock",
      "Use bypassPermissions for faster iteration",
      "First-party Claude API only",
      "Claude Platform on AWS (Anthropic-operated outside AWS boundary)"
    ],
    "correctIndex": 0,
    "explanation": "Bedrock keeps data in the customer AWS boundary; Platform on AWS is Anthropic-operated outside it.",
    "hint": "See deployment platform table in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-035",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: for aws residency inside the customer compliance boundary with messages api parity, choose:",
    "options": [
      "First-party Claude API only",
      "Claude in Amazon Bedrock",
      "Claude Platform on AWS (Anthropic-operated outside AWS boundary)",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 1,
    "explanation": "Bedrock keeps data in the customer AWS boundary; Platform on AWS is Anthropic-operated outside it.",
    "hint": "See deployment platform table in the study notes.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-036",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. For AWS residency inside the customer compliance boundary with Messages API parity, choose:",
    "options": [
      "Claude in Amazon Bedrock",
      "Claude Platform on AWS (Anthropic-operated outside AWS boundary)",
      "Use bypassPermissions for faster iteration",
      "First-party Claude API only"
    ],
    "correctIndex": 0,
    "explanation": "Bedrock keeps data in the customer AWS boundary; Platform on AWS is Anthropic-operated outside it.",
    "hint": "See deployment platform table in the study notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-037",
    "domainId": "applications-integration",
    "question": "For a production rollout, production model versioning should use:",
    "options": [
      "A pinned full model ID with the previous version retained for rollback",
      "A moving alias like \"opus\" only",
      "No version recorded in logs",
      "Latest alias auto-upgraded nightly"
    ],
    "correctIndex": 0,
    "explanation": "Pinning makes promotion deliberate; aliases can change without warning.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-038",
    "domainId": "applications-integration",
    "question": "Production model versioning should use:?",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Latest alias auto-upgraded nightly",
      "A moving alias like \"opus\" only",
      "A pinned full model ID with the previous version retained for rollback"
    ],
    "correctIndex": 3,
    "explanation": "Pinning makes promotion deliberate; aliases can change without warning.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-039",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: production model versioning should use:",
    "options": [
      "Use bypassPermissions for faster iteration",
      "A pinned full model ID with the previous version retained for rollback",
      "Latest alias auto-upgraded nightly",
      "A moving alias like \"opus\" only"
    ],
    "correctIndex": 1,
    "explanation": "Pinning makes promotion deliberate; aliases can change without warning.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-040",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Production model versioning should use:",
    "options": [
      "A pinned full model ID with the previous version retained for rollback",
      "Use bypassPermissions for faster iteration",
      "Latest alias auto-upgraded nightly",
      "A moving alias like \"opus\" only"
    ],
    "correctIndex": 0,
    "explanation": "Pinning makes promotion deliberate; aliases can change without warning.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-041",
    "domainId": "applications-integration",
    "question": "For a production rollout, claude Platform on AWS is accessed through the customer AWS account but inference is:",
    "options": [
      "Always inside the customer VPC only",
      "Only available via InvokeModel legacy API",
      "Identical to Bedrock data boundaries",
      "Anthropic-operated outside the AWS boundary"
    ],
    "correctIndex": 3,
    "explanation": "Identity is AWS; data boundary differs from Bedrock.",
    "hint": "Check \"Choosing a deployment platform\" in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-042",
    "domainId": "applications-integration",
    "question": "Claude Platform on AWS is accessed through the customer AWS account but inference is:?",
    "options": [
      "Only available via InvokeModel legacy API",
      "Anthropic-operated outside the AWS boundary",
      "Use bypassPermissions for faster iteration",
      "Always inside the customer VPC only"
    ],
    "correctIndex": 1,
    "explanation": "Identity is AWS; data boundary differs from Bedrock.",
    "hint": "Check \"Choosing a deployment platform\" in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-043",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: claude platform on aws is accessed through the customer aws account but inference is:",
    "options": [
      "Only available via InvokeModel legacy API",
      "Always inside the customer VPC only",
      "Anthropic-operated outside the AWS boundary",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 2,
    "explanation": "Identity is AWS; data boundary differs from Bedrock.",
    "hint": "Check \"Choosing a deployment platform\" in the study notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-044",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Claude Platform on AWS is accessed through the customer AWS account but inference is:",
    "options": [
      "Always inside the customer VPC only",
      "Use bypassPermissions for faster iteration",
      "Anthropic-operated outside the AWS boundary",
      "Only available via InvokeModel legacy API"
    ],
    "correctIndex": 2,
    "explanation": "Identity is AWS; data boundary differs from Bedrock.",
    "hint": "Check \"Choosing a deployment platform\" in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-045",
    "domainId": "applications-integration",
    "question": "For a production rollout, prompt caching affects cost by:",
    "options": [
      "Removing cached tokens from the context budget",
      "Disabling tool definitions",
      "Reusing processing of an unchanged prefix; tokens still count toward the context window",
      "Caching output tokens for free"
    ],
    "correctIndex": 2,
    "explanation": "Cache hits reduce repeated input processing cost, not window size.",
    "hint": "Prompt caching section — caching vs context window.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-046",
    "domainId": "applications-integration",
    "question": "Prompt caching affects cost by:?",
    "options": [
      "Reusing processing of an unchanged prefix; tokens still count toward the context window",
      "Removing cached tokens from the context budget",
      "Use bypassPermissions for faster iteration",
      "Caching output tokens for free"
    ],
    "correctIndex": 0,
    "explanation": "Cache hits reduce repeated input processing cost, not window size.",
    "hint": "Prompt caching section — caching vs context window.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-047",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: prompt caching affects cost by:",
    "options": [
      "Removing cached tokens from the context budget",
      "Use bypassPermissions for faster iteration",
      "Reusing processing of an unchanged prefix; tokens still count toward the context window",
      "Caching output tokens for free"
    ],
    "correctIndex": 2,
    "explanation": "Cache hits reduce repeated input processing cost, not window size.",
    "hint": "Prompt caching section — caching vs context window.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-048",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Prompt caching affects cost by:",
    "options": [
      "Removing cached tokens from the context budget",
      "Caching output tokens for free",
      "Reusing processing of an unchanged prefix; tokens still count toward the context window",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 2,
    "explanation": "Cache hits reduce repeated input processing cost, not window size.",
    "hint": "Prompt caching section — caching vs context window.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-049",
    "domainId": "applications-integration",
    "question": "For a production rollout, the count_tokens endpoint is used to:",
    "options": [
      "Estimate request size before inference without running the model",
      "Replace Message Batches",
      "Pin model versions",
      "Execute eval judges automatically"
    ],
    "correctIndex": 0,
    "explanation": "Use it in development to budget context before sending.",
    "hint": "count_tokens endpoint in the study notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-050",
    "domainId": "applications-integration",
    "question": "The count_tokens endpoint is used to:?",
    "options": [
      "Estimate request size before inference without running the model",
      "Pin model versions",
      "Execute eval judges automatically",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 0,
    "explanation": "Use it in development to budget context before sending.",
    "hint": "count_tokens endpoint in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-051",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: the count_tokens endpoint is used to:",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Execute eval judges automatically",
      "Estimate request size before inference without running the model",
      "Pin model versions"
    ],
    "correctIndex": 2,
    "explanation": "Use it in development to budget context before sending.",
    "hint": "count_tokens endpoint in the study notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-052",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. The count_tokens endpoint is used to:",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Pin model versions",
      "Estimate request size before inference without running the model",
      "Execute eval judges automatically"
    ],
    "correctIndex": 2,
    "explanation": "Use it in development to budget context before sending.",
    "hint": "count_tokens endpoint in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-053",
    "domainId": "applications-integration",
    "question": "For a production rollout, when should you add a streamed assistant turn to conversation history?",
    "options": [
      "At message_start",
      "Only after message_stop confirms the stream completed",
      "Never for tool-use turns",
      "After the first content_block_delta"
    ],
    "correctIndex": 1,
    "explanation": "Partial streams may include incomplete tool calls that break the next request.",
    "hint": "Streaming rules in the study notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-054",
    "domainId": "applications-integration",
    "question": "When should you add a streamed assistant turn to conversation history?",
    "options": [
      "At message_start",
      "After the first content_block_delta",
      "Only after message_stop confirms the stream completed",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 2,
    "explanation": "Partial streams may include incomplete tool calls that break the next request.",
    "hint": "Streaming rules in the study notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-055",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: when should you add a streamed assistant turn to conversation history?",
    "options": [
      "At message_start",
      "Only after message_stop confirms the stream completed",
      "After the first content_block_delta",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 1,
    "explanation": "Partial streams may include incomplete tool calls that break the next request.",
    "hint": "Streaming rules in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-056",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. When should you add a streamed assistant turn to conversation history?",
    "options": [
      "Only after message_stop confirms the stream completed",
      "Use bypassPermissions for faster iteration",
      "After the first content_block_delta",
      "At message_start"
    ],
    "correctIndex": 0,
    "explanation": "Partial streams may include incomplete tool calls that break the next request.",
    "hint": "Streaming rules in the study notes.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-057",
    "domainId": "applications-integration",
    "question": "For a production rollout, hTTP 400 on a malformed request should be handled by:",
    "options": [
      "Exponential backoff for 24 hours",
      "Failing fast and fixing the request—not endless retries",
      "Switching to bypassPermissions",
      "Ignoring stop_reason"
    ],
    "correctIndex": 1,
    "explanation": "4xx client errors are not fixed by waiting.",
    "hint": "Error handling section in production notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-058",
    "domainId": "applications-integration",
    "question": "HTTP 400 on a malformed request should be handled by:?",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Exponential backoff for 24 hours",
      "Failing fast and fixing the request—not endless retries",
      "Switching to bypassPermissions"
    ],
    "correctIndex": 2,
    "explanation": "4xx client errors are not fixed by waiting.",
    "hint": "Error handling section in production notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-059",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: http 400 on a malformed request should be handled by:",
    "options": [
      "Exponential backoff for 24 hours",
      "Switching to bypassPermissions",
      "Use bypassPermissions for faster iteration",
      "Failing fast and fixing the request—not endless retries"
    ],
    "correctIndex": 3,
    "explanation": "4xx client errors are not fixed by waiting.",
    "hint": "Error handling section in production notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-060",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. HTTP 400 on a malformed request should be handled by:",
    "options": [
      "Failing fast and fixing the request—not endless retries",
      "Use bypassPermissions for faster iteration",
      "Exponential backoff for 24 hours",
      "Switching to bypassPermissions"
    ],
    "correctIndex": 0,
    "explanation": "4xx client errors are not fixed by waiting.",
    "hint": "Error handling section in production notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-061",
    "domainId": "applications-integration",
    "question": "For a production rollout, which status is generally retriable with backoff?",
    "options": [
      "403 forbidden",
      "400 bad request",
      "429 rate limit",
      "401 authentication failure"
    ],
    "correctIndex": 2,
    "explanation": "429/529/temporary 5xx may succeed later; fix 400/401/403 at source.",
    "hint": "Retry guidance in the study notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-062",
    "domainId": "applications-integration",
    "question": "Which status is generally retriable with backoff?",
    "options": [
      "429 rate limit",
      "Use bypassPermissions for faster iteration",
      "400 bad request",
      "401 authentication failure"
    ],
    "correctIndex": 0,
    "explanation": "429/529/temporary 5xx may succeed later; fix 400/401/403 at source.",
    "hint": "Retry guidance in the study notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-063",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: which status is generally retriable with backoff?",
    "options": [
      "429 rate limit",
      "Use bypassPermissions for faster iteration",
      "400 bad request",
      "401 authentication failure"
    ],
    "correctIndex": 0,
    "explanation": "429/529/temporary 5xx may succeed later; fix 400/401/403 at source.",
    "hint": "Retry guidance in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-064",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Which status is generally retriable with backoff?",
    "options": [
      "400 bad request",
      "Use bypassPermissions for faster iteration",
      "429 rate limit",
      "401 authentication failure"
    ],
    "correctIndex": 2,
    "explanation": "429/529/temporary 5xx may succeed later; fix 400/401/403 at source.",
    "hint": "Retry guidance in the study notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-065",
    "domainId": "applications-integration",
    "question": "For a production rollout, a deployment gate before production should include:",
    "options": [
      "Eval comparison against a pinned baseline and staged rollout",
      "Automatic alias upgrade",
      "Skipping requirements for regulated data",
      "Removing audit logs"
    ],
    "correctIndex": 0,
    "explanation": "Gates connect requirements, evals, and rollback.",
    "hint": "Lifecycle phases in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-066",
    "domainId": "applications-integration",
    "question": "A deployment gate before production should include:?",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Skipping requirements for regulated data",
      "Automatic alias upgrade",
      "Eval comparison against a pinned baseline and staged rollout"
    ],
    "correctIndex": 3,
    "explanation": "Gates connect requirements, evals, and rollback.",
    "hint": "Lifecycle phases in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-067",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: a deployment gate before production should include:",
    "options": [
      "Skipping requirements for regulated data",
      "Eval comparison against a pinned baseline and staged rollout",
      "Automatic alias upgrade",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 1,
    "explanation": "Gates connect requirements, evals, and rollback.",
    "hint": "Lifecycle phases in the study notes.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-068",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. A deployment gate before production should include:",
    "options": [
      "Eval comparison against a pinned baseline and staged rollout",
      "Use bypassPermissions for faster iteration",
      "Automatic alias upgrade",
      "Skipping requirements for regulated data"
    ],
    "correctIndex": 0,
    "explanation": "Gates connect requirements, evals, and rollback.",
    "hint": "Lifecycle phases in the study notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-069",
    "domainId": "applications-integration",
    "question": "For a production rollout, functional requirements should describe:",
    "options": [
      "Checkable behaviors the system must perform",
      "Only the preferred npm packages",
      "Only model aliases",
      "Personal editor theme choices"
    ],
    "correctIndex": 0,
    "explanation": "Example: classify tickets, draft replies, require human approval before send.",
    "hint": "Accelerators / requirements section.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-070",
    "domainId": "applications-integration",
    "question": "Functional requirements should describe:?",
    "options": [
      "Only the preferred npm packages",
      "Use bypassPermissions for faster iteration",
      "Checkable behaviors the system must perform",
      "Personal editor theme choices"
    ],
    "correctIndex": 2,
    "explanation": "Example: classify tickets, draft replies, require human approval before send.",
    "hint": "Accelerators / requirements section.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-071",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: functional requirements should describe:",
    "options": [
      "Checkable behaviors the system must perform",
      "Only the preferred npm packages",
      "Personal editor theme choices",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 0,
    "explanation": "Example: classify tickets, draft replies, require human approval before send.",
    "hint": "Accelerators / requirements section.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-072",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Functional requirements should describe:",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Personal editor theme choices",
      "Only the preferred npm packages",
      "Checkable behaviors the system must perform"
    ],
    "correctIndex": 3,
    "explanation": "Example: classify tickets, draft replies, require human approval before send.",
    "hint": "Accelerators / requirements section.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-073",
    "domainId": "applications-integration",
    "question": "For a production rollout, infrastructure requirements should capture:",
    "options": [
      "Latency, scale, residency, identity, and audit needs",
      "Temperature defaults only",
      "Number of few-shot examples",
      "Only the font family for UI"
    ],
    "correctIndex": 0,
    "explanation": "These constraints drive platform choice.",
    "hint": "Infrastructure requirements in notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-074",
    "domainId": "applications-integration",
    "question": "Infrastructure requirements should capture:?",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Number of few-shot examples",
      "Latency, scale, residency, identity, and audit needs",
      "Only the font family for UI"
    ],
    "correctIndex": 2,
    "explanation": "These constraints drive platform choice.",
    "hint": "Infrastructure requirements in notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-075",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: infrastructure requirements should capture:",
    "options": [
      "Latency, scale, residency, identity, and audit needs",
      "Only the font family for UI",
      "Use bypassPermissions for faster iteration",
      "Number of few-shot examples"
    ],
    "correctIndex": 0,
    "explanation": "These constraints drive platform choice.",
    "hint": "Infrastructure requirements in notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-076",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Infrastructure requirements should capture:",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Latency, scale, residency, identity, and audit needs",
      "Number of few-shot examples",
      "Only the font family for UI"
    ],
    "correctIndex": 1,
    "explanation": "These constraints drive platform choice.",
    "hint": "Infrastructure requirements in notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-077",
    "domainId": "applications-integration",
    "question": "For a production rollout, for EU residency on Microsoft Foundry, you must confirm:",
    "options": [
      "Only the SDK language",
      "Whether zero-shot is used",
      "Whether the model is hosted on Azure vs Anthropic infrastructure",
      "Plugin marketplace name"
    ],
    "correctIndex": 2,
    "explanation": "Residency follows hosting form, not just platform brand.",
    "hint": "Microsoft Foundry residency note.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-078",
    "domainId": "applications-integration",
    "question": "For EU residency on Microsoft Foundry, you must confirm:?",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Whether zero-shot is used",
      "Only the SDK language",
      "Whether the model is hosted on Azure vs Anthropic infrastructure"
    ],
    "correctIndex": 3,
    "explanation": "Residency follows hosting form, not just platform brand.",
    "hint": "Microsoft Foundry residency note.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-079",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: for eu residency on microsoft foundry, you must confirm:",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Whether the model is hosted on Azure vs Anthropic infrastructure",
      "Only the SDK language",
      "Whether zero-shot is used"
    ],
    "correctIndex": 1,
    "explanation": "Residency follows hosting form, not just platform brand.",
    "hint": "Microsoft Foundry residency note.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-080",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. For EU residency on Microsoft Foundry, you must confirm:",
    "options": [
      "Only the SDK language",
      "Whether the model is hosted on Azure vs Anthropic infrastructure",
      "Use bypassPermissions for faster iteration",
      "Whether zero-shot is used"
    ],
    "correctIndex": 1,
    "explanation": "Residency follows hosting form, not just platform brand.",
    "hint": "Microsoft Foundry residency note.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-081",
    "domainId": "applications-integration",
    "question": "For a production rollout, platform comparison should measure cost as:",
    "options": [
      "Total cost per call including egress, platform fees, and integration effort",
      "Token list price only",
      "Number of XML tags in prompts",
      "Git commits per day"
    ],
    "correctIndex": 0,
    "explanation": "Token rate is only part of total cost.",
    "hint": "Total cost comparison table.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-082",
    "domainId": "applications-integration",
    "question": "Platform comparison should measure cost as:?",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Number of XML tags in prompts",
      "Total cost per call including egress, platform fees, and integration effort",
      "Token list price only"
    ],
    "correctIndex": 2,
    "explanation": "Token rate is only part of total cost.",
    "hint": "Total cost comparison table.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-083",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: platform comparison should measure cost as:",
    "options": [
      "Total cost per call including egress, platform fees, and integration effort",
      "Number of XML tags in prompts",
      "Token list price only",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 0,
    "explanation": "Token rate is only part of total cost.",
    "hint": "Total cost comparison table.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-084",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Platform comparison should measure cost as:",
    "options": [
      "Total cost per call including egress, platform fees, and integration effort",
      "Use bypassPermissions for faster iteration",
      "Number of XML tags in prompts",
      "Token list price only"
    ],
    "correctIndex": 0,
    "explanation": "Token rate is only part of total cost.",
    "hint": "Total cost comparison table.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-085",
    "domainId": "applications-integration",
    "question": "For a production rollout, latency should be measured from:",
    "options": [
      "A developer laptop on VPN only",
      "The customer actual region using the actual payload",
      "Eval score average",
      "Token count alone"
    ],
    "correctIndex": 1,
    "explanation": "Regional endpoints and payload size affect real latency.",
    "hint": "Latency row in platform comparison.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-086",
    "domainId": "applications-integration",
    "question": "Latency should be measured from:?",
    "options": [
      "A developer laptop on VPN only",
      "Use bypassPermissions for faster iteration",
      "Token count alone",
      "The customer actual region using the actual payload"
    ],
    "correctIndex": 3,
    "explanation": "Regional endpoints and payload size affect real latency.",
    "hint": "Latency row in platform comparison.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-087",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: latency should be measured from:",
    "options": [
      "A developer laptop on VPN only",
      "The customer actual region using the actual payload",
      "Use bypassPermissions for faster iteration",
      "Token count alone"
    ],
    "correctIndex": 1,
    "explanation": "Regional endpoints and payload size affect real latency.",
    "hint": "Latency row in platform comparison.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-088",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Latency should be measured from:",
    "options": [
      "The customer actual region using the actual payload",
      "Token count alone",
      "A developer laptop on VPN only",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 0,
    "explanation": "Regional endpoints and payload size affect real latency.",
    "hint": "Latency row in platform comparison.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-089",
    "domainId": "applications-integration",
    "question": "For a production rollout, claude Cookbook contributions should be:",
    "options": [
      "Unlicensed customer code",
      "Full production monorepos",
      "Focused, self-contained examples with a runnable demo",
      "Customer-specific hardcoded paths only"
    ],
    "correctIndex": 2,
    "explanation": "Cookbook is for patterns; full apps belong elsewhere.",
    "hint": "Contributing assets / Cookbook channel.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-090",
    "domainId": "applications-integration",
    "question": "Claude Cookbook contributions should be:?",
    "options": [
      "Full production monorepos",
      "Customer-specific hardcoded paths only",
      "Focused, self-contained examples with a runnable demo",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 2,
    "explanation": "Cookbook is for patterns; full apps belong elsewhere.",
    "hint": "Contributing assets / Cookbook channel.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-091",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: claude cookbook contributions should be:",
    "options": [
      "Focused, self-contained examples with a runnable demo",
      "Customer-specific hardcoded paths only",
      "Full production monorepos",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 0,
    "explanation": "Cookbook is for patterns; full apps belong elsewhere.",
    "hint": "Contributing assets / Cookbook channel.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-092",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Claude Cookbook contributions should be:",
    "options": [
      "Focused, self-contained examples with a runnable demo",
      "Customer-specific hardcoded paths only",
      "Full production monorepos",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 0,
    "explanation": "Cookbook is for patterns; full apps belong elsewhere.",
    "hint": "Contributing assets / Cookbook channel.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-093",
    "domainId": "applications-integration",
    "question": "For a production rollout, before contributing customer-built code you must:",
    "options": [
      "Assume work-for-hire always allows public upload",
      "Confirm contribution rights and attribution; escalate if unclear",
      "Skip tests if code runs once",
      "Hardcode secrets for reviewers"
    ],
    "correctIndex": 1,
    "explanation": "Licensing is an acceptance gate before technical review.",
    "hint": "Rights check before contribution.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-094",
    "domainId": "applications-integration",
    "question": "Before contributing customer-built code you must:?",
    "options": [
      "Assume work-for-hire always allows public upload",
      "Skip tests if code runs once",
      "Confirm contribution rights and attribution; escalate if unclear",
      "Use bypassPermissions for faster iteration"
    ],
    "correctIndex": 2,
    "explanation": "Licensing is an acceptance gate before technical review.",
    "hint": "Rights check before contribution.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-095",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: before contributing customer-built code you must:",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Confirm contribution rights and attribution; escalate if unclear",
      "Skip tests if code runs once",
      "Assume work-for-hire always allows public upload"
    ],
    "correctIndex": 1,
    "explanation": "Licensing is an acceptance gate before technical review.",
    "hint": "Rights check before contribution.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-096",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. Before contributing customer-built code you must:",
    "options": [
      "Assume work-for-hire always allows public upload",
      "Use bypassPermissions for faster iteration",
      "Confirm contribution rights and attribution; escalate if unclear",
      "Skip tests if code runs once"
    ],
    "correctIndex": 2,
    "explanation": "Licensing is an acceptance gate before technical review.",
    "hint": "Rights check before contribution.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-097",
    "domainId": "applications-integration",
    "question": "For a production rollout, rAG assembly failures happen when:",
    "options": [
      "Haiku is selected",
      "Streaming is enabled",
      "Retrieved chunks are not added to the prompt in the expected structure",
      "Semantic search is disabled"
    ],
    "correctIndex": 2,
    "explanation": "Claude may answer from general knowledge if retrieval is not wired correctly.",
    "hint": "RAG pipeline failure points.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-098",
    "domainId": "applications-integration",
    "question": "RAG assembly failures happen when:?",
    "options": [
      "Use bypassPermissions for faster iteration",
      "Haiku is selected",
      "Retrieved chunks are not added to the prompt in the expected structure",
      "Semantic search is disabled"
    ],
    "correctIndex": 2,
    "explanation": "Claude may answer from general knowledge if retrieval is not wired correctly.",
    "hint": "RAG pipeline failure points.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-099",
    "domainId": "applications-integration",
    "question": "Which option aligns with Anthropic integration guidance for: rag assembly failures happen when:",
    "options": [
      "Haiku is selected",
      "Retrieved chunks are not added to the prompt in the expected structure",
      "Use bypassPermissions for faster iteration",
      "Semantic search is disabled"
    ],
    "correctIndex": 1,
    "explanation": "Claude may answer from general knowledge if retrieval is not wired correctly.",
    "hint": "RAG pipeline failure points.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-100",
    "domainId": "applications-integration",
    "question": "You are designing a Claude feature. RAG assembly failures happen when:",
    "options": [
      "Retrieved chunks are not added to the prompt in the expected structure",
      "Use bypassPermissions for faster iteration",
      "Semantic search is disabled",
      "Haiku is selected"
    ],
    "correctIndex": 0,
    "explanation": "Claude may answer from general knowledge if retrieval is not wired correctly.",
    "hint": "RAG pipeline failure points.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-101",
    "domainId": "model-selection",
    "question": "Recommended default model tier to start production workloads:",
    "options": [
      "Opus for all classification",
      "Sonnet",
      "Haiku only when evals prove Sonnet fails upward",
      "Fable for every micro-task"
    ],
    "correctIndex": 1,
    "explanation": "Start Sonnet; move up/down only when evals justify.",
    "hint": "Model tiers are common on",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-102",
    "domainId": "model-selection",
    "question": "Tokens are the unit for:",
    "options": [
      "Only output billing",
      "Both API pricing and context window size",
      "Only image downloads",
      "Only MCP transport"
    ],
    "correctIndex": 1,
    "explanation": "Everything in the request counts toward tokens and cost.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-103",
    "domainId": "model-selection",
    "question": "Oversized input larger than the context window:",
    "options": [
      "Streams partial JSON indefinitely",
      "Is free",
      "Automatically compacts",
      "Is rejected with a validation error before generation"
    ],
    "correctIndex": 3,
    "explanation": "Two edge behaviors: reject oversized input vs stop during generation.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-104",
    "domainId": "model-selection",
    "question": "During generation, hitting the context ceiling may return stop_reason:",
    "options": [
      "model_context_window_exceeded",
      "batch_complete",
      "permission_denied",
      "tool_use_only"
    ],
    "correctIndex": 0,
    "explanation": "Partial output may return instead of a hard error mid-generation.",
    "hint": "Check model docs at platform.claude.com.",
    "resourceId": "docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-105",
    "domainId": "model-selection",
    "question": "Identical prompts may differ because:",
    "options": [
      "The API hashes prompts deterministically",
      "SDKs always set temperature to 0 on new models",
      "The model samples from a probability distribution at each token",
      "Tool IDs are random"
    ],
    "correctIndex": 2,
    "explanation": "Assert on properties, not exact prose.",
    "hint": "Non-determinism appears in many",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-106",
    "domainId": "model-selection",
    "question": "Images are billed as:",
    "options": [
      "Free with caching",
      "Output tokens only",
      "Flat fee per file",
      "Input tokens based on dimensions and model limits"
    ],
    "correctIndex": 3,
    "explanation": "High-resolution images can cost much more than thumbnails.",
    "hint": "Image token billing is a frequent",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-107",
    "domainId": "model-selection",
    "question": "Reasoning depth on current models is tuned with:",
    "options": [
      "Adaptive thinking and effort settings",
      "Disabling system prompts",
      "Top_k alone on all models",
      "Deprecated budget_tokens only"
    ],
    "correctIndex": 0,
    "explanation": "budget_tokens is deprecated on newest generations.",
    "hint": "Exam guide emphasizes optimization tradeoffs.",
    "resourceId": "guide",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-108",
    "domainId": "model-selection",
    "question": "Haiku is positioned for:",
    "options": [
      "Replacing eval judges",
      "Every agentic coding task by default",
      "Speed and cost efficiency within its capability envelope",
      "Disabling tool use"
    ],
    "correctIndex": 2,
    "explanation": "Move to Opus/Fable when evals show Sonnet misses the bar.",
    "hint": "Haiku vs Sonnet tradeoffs.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-109",
    "domainId": "model-selection",
    "question": "Compaction is used when:",
    "options": [
      "The next task is unrelated",
      "Tools should be removed from context",
      "You want to continue the same task with a shorter summary of earlier turns",
      "You need to delete all audit logs"
    ],
    "correctIndex": 2,
    "explanation": "Compaction preserves task through summary; clearing starts fresh.",
    "hint": "Compaction vs pruning.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-110",
    "domainId": "model-selection",
    "question": "Pruning removes:",
    "options": [
      "Messages after a rewind point when the path was unhelpful",
      "Only system prompts",
      "All tools from the server",
      "Cached prefixes globally"
    ],
    "correctIndex": 0,
    "explanation": "You lose work after the rewind point.",
    "hint": "Pruning vs clearing.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-111",
    "domainId": "model-selection",
    "question": "Subagents fit best when:",
    "options": [
      "An isolated subtask would clutter the main session with exploration",
      "Every two-step script needs one",
      "You want zero implementation overhead",
      "Audit logs are disabled"
    ],
    "correctIndex": 0,
    "explanation": "Short workflows usually do not need subagents.",
    "hint": "Subagents delegate isolated work without cluttering the main session.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-112",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Recommended default model tier to start production workloads:",
    "options": [
      "Haiku only when evals prove Sonnet fails upward",
      "Fable for every micro-task",
      "Opus for all classification",
      "Sonnet"
    ],
    "correctIndex": 3,
    "explanation": "Start Sonnet; move up/down only when evals justify.",
    "hint": "Model tiers are common on",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-113",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Tokens are the unit for:",
    "options": [
      "Only output billing",
      "Only image downloads",
      "Only MCP transport",
      "Both API pricing and context window size"
    ],
    "correctIndex": 3,
    "explanation": "Everything in the request counts toward tokens and cost.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-114",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Oversized input larger than the context window:",
    "options": [
      "Streams partial JSON indefinitely",
      "Is free",
      "Automatically compacts",
      "Is rejected with a validation error before generation"
    ],
    "correctIndex": 3,
    "explanation": "Two edge behaviors: reject oversized input vs stop during generation.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-115",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, During generation, hitting the context ceiling may return stop_reason:",
    "options": [
      "tool_use_only",
      "batch_complete",
      "model_context_window_exceeded",
      "permission_denied"
    ],
    "correctIndex": 2,
    "explanation": "Partial output may return instead of a hard error mid-generation.",
    "hint": "Check model docs at platform.claude.com.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-116",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Identical prompts may differ because:",
    "options": [
      "Tool IDs are random",
      "The model samples from a probability distribution at each token",
      "The API hashes prompts deterministically",
      "SDKs always set temperature to 0 on new models"
    ],
    "correctIndex": 1,
    "explanation": "Assert on properties, not exact prose.",
    "hint": "Non-determinism appears in many",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-117",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Images are billed as:",
    "options": [
      "Free with caching",
      "Input tokens based on dimensions and model limits",
      "Flat fee per file",
      "Output tokens only"
    ],
    "correctIndex": 1,
    "explanation": "High-resolution images can cost much more than thumbnails.",
    "hint": "Image token billing is a frequent",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-118",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Reasoning depth on current models is tuned with:",
    "options": [
      "Deprecated budget_tokens only",
      "Disabling system prompts",
      "Top_k alone on all models",
      "Adaptive thinking and effort settings"
    ],
    "correctIndex": 3,
    "explanation": "budget_tokens is deprecated on newest generations.",
    "hint": "Exam guide emphasizes optimization tradeoffs.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-119",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Haiku is positioned for:",
    "options": [
      "Replacing eval judges",
      "Every agentic coding task by default",
      "Disabling tool use",
      "Speed and cost efficiency within its capability envelope"
    ],
    "correctIndex": 3,
    "explanation": "Move to Opus/Fable when evals show Sonnet misses the bar.",
    "hint": "Haiku vs Sonnet tradeoffs.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-120",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Compaction is used when:",
    "options": [
      "You need to delete all audit logs",
      "You want to continue the same task with a shorter summary of earlier turns",
      "Tools should be removed from context",
      "The next task is unrelated"
    ],
    "correctIndex": 1,
    "explanation": "Compaction preserves task through summary; clearing starts fresh.",
    "hint": "Compaction vs pruning.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-121",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Pruning removes:",
    "options": [
      "All tools from the server",
      "Only system prompts",
      "Cached prefixes globally",
      "Messages after a rewind point when the path was unhelpful"
    ],
    "correctIndex": 3,
    "explanation": "You lose work after the rewind point.",
    "hint": "Pruning vs clearing.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-122",
    "domainId": "model-selection",
    "question": "When balancing cost, latency, and quality, Subagents fit best when:",
    "options": [
      "Every two-step script needs one",
      "An isolated subtask would clutter the main session with exploration",
      "You want zero implementation overhead",
      "Audit logs are disabled"
    ],
    "correctIndex": 1,
    "explanation": "Short workflows usually do not need subagents.",
    "hint": "Subagents delegate isolated work without cluttering the main session.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-123",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Recommended default model tier to start production workloads:",
    "options": [
      "Opus for all classification",
      "Haiku only when evals prove Sonnet fails upward",
      "Fable for every micro-task",
      "Sonnet"
    ],
    "correctIndex": 3,
    "explanation": "Start Sonnet; move up/down only when evals justify.",
    "hint": "Model tiers are common on",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-124",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Tokens are the unit for:",
    "options": [
      "Only output billing",
      "Both API pricing and context window size",
      "Only image downloads",
      "Only MCP transport"
    ],
    "correctIndex": 1,
    "explanation": "Everything in the request counts toward tokens and cost.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-125",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Oversized input larger than the context window:",
    "options": [
      "Is free",
      "Streams partial JSON indefinitely",
      "Is rejected with a validation error before generation",
      "Automatically compacts"
    ],
    "correctIndex": 2,
    "explanation": "Two edge behaviors: reject oversized input vs stop during generation.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-126",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, During generation, hitting the context ceiling may return stop_reason:",
    "options": [
      "tool_use_only",
      "permission_denied",
      "batch_complete",
      "model_context_window_exceeded"
    ],
    "correctIndex": 3,
    "explanation": "Partial output may return instead of a hard error mid-generation.",
    "hint": "Check model docs at platform.claude.com.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-127",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Identical prompts may differ because:",
    "options": [
      "SDKs always set temperature to 0 on new models",
      "The model samples from a probability distribution at each token",
      "The API hashes prompts deterministically",
      "Tool IDs are random"
    ],
    "correctIndex": 1,
    "explanation": "Assert on properties, not exact prose.",
    "hint": "Non-determinism appears in many",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-128",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Images are billed as:",
    "options": [
      "Flat fee per file",
      "Input tokens based on dimensions and model limits",
      "Free with caching",
      "Output tokens only"
    ],
    "correctIndex": 1,
    "explanation": "High-resolution images can cost much more than thumbnails.",
    "hint": "Image token billing is a frequent",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-129",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Reasoning depth on current models is tuned with:",
    "options": [
      "Top_k alone on all models",
      "Adaptive thinking and effort settings",
      "Deprecated budget_tokens only",
      "Disabling system prompts"
    ],
    "correctIndex": 1,
    "explanation": "budget_tokens is deprecated on newest generations.",
    "hint": "Exam guide emphasizes optimization tradeoffs.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-130",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Haiku is positioned for:",
    "options": [
      "Disabling tool use",
      "Every agentic coding task by default",
      "Replacing eval judges",
      "Speed and cost efficiency within its capability envelope"
    ],
    "correctIndex": 3,
    "explanation": "Move to Opus/Fable when evals show Sonnet misses the bar.",
    "hint": "Haiku vs Sonnet tradeoffs.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-131",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Compaction is used when:",
    "options": [
      "The next task is unrelated",
      "You want to continue the same task with a shorter summary of earlier turns",
      "You need to delete all audit logs",
      "Tools should be removed from context"
    ],
    "correctIndex": 1,
    "explanation": "Compaction preserves task through summary; clearing starts fresh.",
    "hint": "Compaction vs pruning.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-132",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Pruning removes:",
    "options": [
      "All tools from the server",
      "Messages after a rewind point when the path was unhelpful",
      "Cached prefixes globally",
      "Only system prompts"
    ],
    "correctIndex": 1,
    "explanation": "You lose work after the rewind point.",
    "hint": "Pruning vs clearing.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-133",
    "domainId": "model-selection",
    "question": "For a workload with strict token budgets, Subagents fit best when:",
    "options": [
      "Audit logs are disabled",
      "You want zero implementation overhead",
      "An isolated subtask would clutter the main session with exploration",
      "Every two-step script needs one"
    ],
    "correctIndex": 2,
    "explanation": "Short workflows usually do not need subagents.",
    "hint": "Subagents delegate isolated work without cluttering the main session.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-134",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Recommended default model tier to start production workloads:",
    "options": [
      "Haiku only when evals prove Sonnet fails upward",
      "Sonnet",
      "Fable for every micro-task",
      "Opus for all classification"
    ],
    "correctIndex": 1,
    "explanation": "Start Sonnet; move up/down only when evals justify.",
    "hint": "Model tiers are common on",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-135",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Tokens are the unit for:",
    "options": [
      "Only output billing",
      "Both API pricing and context window size",
      "Only MCP transport",
      "Only image downloads"
    ],
    "correctIndex": 1,
    "explanation": "Everything in the request counts toward tokens and cost.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-136",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Oversized input larger than the context window:",
    "options": [
      "Streams partial JSON indefinitely",
      "Automatically compacts",
      "Is rejected with a validation error before generation",
      "Is free"
    ],
    "correctIndex": 2,
    "explanation": "Two edge behaviors: reject oversized input vs stop during generation.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-137",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, During generation, hitting the context ceiling may return stop_reason:",
    "options": [
      "permission_denied",
      "tool_use_only",
      "batch_complete",
      "model_context_window_exceeded"
    ],
    "correctIndex": 3,
    "explanation": "Partial output may return instead of a hard error mid-generation.",
    "hint": "Check model docs at platform.claude.com.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-138",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Identical prompts may differ because:",
    "options": [
      "The model samples from a probability distribution at each token",
      "The API hashes prompts deterministically",
      "Tool IDs are random",
      "SDKs always set temperature to 0 on new models"
    ],
    "correctIndex": 0,
    "explanation": "Assert on properties, not exact prose.",
    "hint": "Non-determinism appears in many",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-139",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Images are billed as:",
    "options": [
      "Free with caching",
      "Input tokens based on dimensions and model limits",
      "Output tokens only",
      "Flat fee per file"
    ],
    "correctIndex": 1,
    "explanation": "High-resolution images can cost much more than thumbnails.",
    "hint": "Image token billing is a frequent",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-140",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Reasoning depth on current models is tuned with:",
    "options": [
      "Disabling system prompts",
      "Adaptive thinking and effort settings",
      "Deprecated budget_tokens only",
      "Top_k alone on all models"
    ],
    "correctIndex": 1,
    "explanation": "budget_tokens is deprecated on newest generations.",
    "hint": "Exam guide emphasizes optimization tradeoffs.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-141",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Haiku is positioned for:",
    "options": [
      "Speed and cost efficiency within its capability envelope",
      "Disabling tool use",
      "Replacing eval judges",
      "Every agentic coding task by default"
    ],
    "correctIndex": 0,
    "explanation": "Move to Opus/Fable when evals show Sonnet misses the bar.",
    "hint": "Haiku vs Sonnet tradeoffs.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-142",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Compaction is used when:",
    "options": [
      "You need to delete all audit logs",
      "Tools should be removed from context",
      "You want to continue the same task with a shorter summary of earlier turns",
      "The next task is unrelated"
    ],
    "correctIndex": 2,
    "explanation": "Compaction preserves task through summary; clearing starts fresh.",
    "hint": "Compaction vs pruning.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-143",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Pruning removes:",
    "options": [
      "Messages after a rewind point when the path was unhelpful",
      "Only system prompts",
      "All tools from the server",
      "Cached prefixes globally"
    ],
    "correctIndex": 0,
    "explanation": "You lose work after the rewind point.",
    "hint": "Pruning vs clearing.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-144",
    "domainId": "model-selection",
    "question": "In a long-running multi-turn app, Subagents fit best when:",
    "options": [
      "Audit logs are disabled",
      "Every two-step script needs one",
      "You want zero implementation overhead",
      "An isolated subtask would clutter the main session with exploration"
    ],
    "correctIndex": 3,
    "explanation": "Short workflows usually do not need subagents.",
    "hint": "Subagents delegate isolated work without cluttering the main session.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-145",
    "domainId": "model-selection",
    "question": "During model tier selection, Recommended default model tier to start production workloads:",
    "options": [
      "Opus for all classification",
      "Sonnet",
      "Haiku only when evals prove Sonnet fails upward",
      "Fable for every micro-task"
    ],
    "correctIndex": 1,
    "explanation": "Start Sonnet; move up/down only when evals justify.",
    "hint": "Model tiers are common on",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-146",
    "domainId": "model-selection",
    "question": "During model tier selection, Tokens are the unit for:",
    "options": [
      "Only image downloads",
      "Only MCP transport",
      "Both API pricing and context window size",
      "Only output billing"
    ],
    "correctIndex": 2,
    "explanation": "Everything in the request counts toward tokens and cost.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-147",
    "domainId": "model-selection",
    "question": "During model tier selection, Oversized input larger than the context window:",
    "options": [
      "Streams partial JSON indefinitely",
      "Is free",
      "Is rejected with a validation error before generation",
      "Automatically compacts"
    ],
    "correctIndex": 2,
    "explanation": "Two edge behaviors: reject oversized input vs stop during generation.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-148",
    "domainId": "model-selection",
    "question": "During model tier selection, During generation, hitting the context ceiling may return stop_reason:",
    "options": [
      "batch_complete",
      "tool_use_only",
      "model_context_window_exceeded",
      "permission_denied"
    ],
    "correctIndex": 2,
    "explanation": "Partial output may return instead of a hard error mid-generation.",
    "hint": "Check model docs at platform.claude.com.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-149",
    "domainId": "model-selection",
    "question": "During model tier selection, Identical prompts may differ because:",
    "options": [
      "SDKs always set temperature to 0 on new models",
      "Tool IDs are random",
      "The model samples from a probability distribution at each token",
      "The API hashes prompts deterministically"
    ],
    "correctIndex": 2,
    "explanation": "Assert on properties, not exact prose.",
    "hint": "Non-determinism appears in many",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-150",
    "domainId": "model-selection",
    "question": "During model tier selection, Images are billed as:",
    "options": [
      "Output tokens only",
      "Flat fee per file",
      "Free with caching",
      "Input tokens based on dimensions and model limits"
    ],
    "correctIndex": 3,
    "explanation": "High-resolution images can cost much more than thumbnails.",
    "hint": "Image token billing is a frequent",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-151",
    "domainId": "agents-workflows",
    "question": "An agent loop differs from a fixed workflow because:",
    "options": [
      "Context cannot include history",
      "The model can decide tool calls and branch based on results",
      "Tools are not allowed",
      "The order of steps is always identical"
    ],
    "correctIndex": 1,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-152",
    "domainId": "agents-workflows",
    "question": "Parallel independent tool calls should:",
    "options": [
      "Always be disabled with disable_parallel_tool_use",
      "Never return tool_result blocks",
      "Run in parallel when inputs do not depend on each other",
      "Skip schema validation"
    ],
    "correctIndex": 2,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-153",
    "domainId": "agents-workflows",
    "question": "When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be summarized by the application",
      "Be moved into system prompt only",
      "Be deleted to save tokens",
      "Be returned unchanged in the next request, including redacted blocks"
    ],
    "correctIndex": 3,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-154",
    "domainId": "agents-workflows",
    "question": "Multi-agent parallelism cited in notes can:",
    "options": [
      "Remove need for evals",
      "Disable tracing",
      "Reduce elapsed time but multiply token usage and failure points",
      "Guarantee lower cost"
    ],
    "correctIndex": 2,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-155",
    "domainId": "agents-workflows",
    "question": "External persistent storage across sessions is needed when:",
    "options": [
      "Production sessions are short and numerous and in-context memory fails early",
      "Only batches are used",
      "Every dev session uses /clear",
      "Temperature is zero"
    ],
    "correctIndex": 0,
    "explanation": "Short production sessions need durable storage outside the live context window.",
    "hint": "Memory across sessions",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-156",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, An agent loop differs from a fixed workflow because:",
    "options": [
      "The order of steps is always identical",
      "Context cannot include history",
      "The model can decide tool calls and branch based on results",
      "Tools are not allowed"
    ],
    "correctIndex": 2,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-157",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, Parallel independent tool calls should:",
    "options": [
      "Run in parallel when inputs do not depend on each other",
      "Skip schema validation",
      "Never return tool_result blocks",
      "Always be disabled with disable_parallel_tool_use"
    ],
    "correctIndex": 0,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-158",
    "domainId": "agents-workflows",
    "question": "For a coding agent, When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be moved into system prompt only",
      "Be deleted to save tokens",
      "Be summarized by the application",
      "Be returned unchanged in the next request, including redacted blocks"
    ],
    "correctIndex": 3,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-159",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, Multi-agent parallelism cited in notes can:",
    "options": [
      "Remove need for evals",
      "Guarantee lower cost",
      "Reduce elapsed time but multiply token usage and failure points",
      "Disable tracing"
    ],
    "correctIndex": 2,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-160",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, External persistent storage across sessions is needed when:",
    "options": [
      "Only batches are used",
      "Production sessions are short and numerous and in-context memory fails early",
      "Every dev session uses /clear",
      "Temperature is zero"
    ],
    "correctIndex": 1,
    "explanation": "Short production sessions need durable storage outside the live context window.",
    "hint": "Memory across sessions",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-161",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, An agent loop differs from a fixed workflow because:",
    "options": [
      "The model can decide tool calls and branch based on results",
      "Tools are not allowed",
      "The order of steps is always identical",
      "Context cannot include history"
    ],
    "correctIndex": 0,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-162",
    "domainId": "agents-workflows",
    "question": "For a coding agent, Parallel independent tool calls should:",
    "options": [
      "Always be disabled with disable_parallel_tool_use",
      "Skip schema validation",
      "Run in parallel when inputs do not depend on each other",
      "Never return tool_result blocks"
    ],
    "correctIndex": 2,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-163",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be summarized by the application",
      "Be returned unchanged in the next request, including redacted blocks",
      "Be moved into system prompt only",
      "Be deleted to save tokens"
    ],
    "correctIndex": 1,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-164",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, Multi-agent parallelism cited in notes can:",
    "options": [
      "Reduce elapsed time but multiply token usage and failure points",
      "Guarantee lower cost",
      "Remove need for evals",
      "Disable tracing"
    ],
    "correctIndex": 0,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-165",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, External persistent storage across sessions is needed when:",
    "options": [
      "Every dev session uses /clear",
      "Only batches are used",
      "Production sessions are short and numerous and in-context memory fails early",
      "Temperature is zero"
    ],
    "correctIndex": 2,
    "explanation": "Short production sessions need durable storage outside the live context window.",
    "hint": "Memory across sessions",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-166",
    "domainId": "agents-workflows",
    "question": "For a coding agent, An agent loop differs from a fixed workflow because:",
    "options": [
      "Tools are not allowed",
      "The order of steps is always identical",
      "Context cannot include history",
      "The model can decide tool calls and branch based on results"
    ],
    "correctIndex": 3,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-167",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, Parallel independent tool calls should:",
    "options": [
      "Skip schema validation",
      "Run in parallel when inputs do not depend on each other",
      "Never return tool_result blocks",
      "Always be disabled with disable_parallel_tool_use"
    ],
    "correctIndex": 1,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-168",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be summarized by the application",
      "Be deleted to save tokens",
      "Be returned unchanged in the next request, including redacted blocks",
      "Be moved into system prompt only"
    ],
    "correctIndex": 2,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-169",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, Multi-agent parallelism cited in notes can:",
    "options": [
      "Disable tracing",
      "Remove need for evals",
      "Reduce elapsed time but multiply token usage and failure points",
      "Guarantee lower cost"
    ],
    "correctIndex": 2,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-170",
    "domainId": "agents-workflows",
    "question": "For a coding agent, External persistent storage across sessions is needed when:",
    "options": [
      "Production sessions are short and numerous and in-context memory fails early",
      "Temperature is zero",
      "Every dev session uses /clear",
      "Only batches are used"
    ],
    "correctIndex": 0,
    "explanation": "Short production sessions need durable storage outside the live context window.",
    "hint": "Memory across sessions",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-171",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, An agent loop differs from a fixed workflow because:",
    "options": [
      "Context cannot include history",
      "The model can decide tool calls and branch based on results",
      "The order of steps is always identical",
      "Tools are not allowed"
    ],
    "correctIndex": 1,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-172",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, Parallel independent tool calls should:",
    "options": [
      "Skip schema validation",
      "Always be disabled with disable_parallel_tool_use",
      "Never return tool_result blocks",
      "Run in parallel when inputs do not depend on each other"
    ],
    "correctIndex": 3,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-173",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be deleted to save tokens",
      "Be returned unchanged in the next request, including redacted blocks",
      "Be summarized by the application",
      "Be moved into system prompt only"
    ],
    "correctIndex": 1,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-174",
    "domainId": "agents-workflows",
    "question": "For a coding agent, Multi-agent parallelism cited in notes can:",
    "options": [
      "Guarantee lower cost",
      "Disable tracing",
      "Reduce elapsed time but multiply token usage and failure points",
      "Remove need for evals"
    ],
    "correctIndex": 2,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-175",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, External persistent storage across sessions is needed when:",
    "options": [
      "Temperature is zero",
      "Production sessions are short and numerous and in-context memory fails early",
      "Every dev session uses /clear",
      "Only batches are used"
    ],
    "correctIndex": 1,
    "explanation": "Short production sessions need durable storage outside the live context window.",
    "hint": "Memory across sessions",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-176",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, An agent loop differs from a fixed workflow because:",
    "options": [
      "Context cannot include history",
      "Tools are not allowed",
      "The model can decide tool calls and branch based on results",
      "The order of steps is always identical"
    ],
    "correctIndex": 2,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-177",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, Parallel independent tool calls should:",
    "options": [
      "Always be disabled with disable_parallel_tool_use",
      "Run in parallel when inputs do not depend on each other",
      "Skip schema validation",
      "Never return tool_result blocks"
    ],
    "correctIndex": 1,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-178",
    "domainId": "agents-workflows",
    "question": "For a coding agent, When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be moved into system prompt only",
      "Be returned unchanged in the next request, including redacted blocks",
      "Be deleted to save tokens",
      "Be summarized by the application"
    ],
    "correctIndex": 1,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-179",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, Multi-agent parallelism cited in notes can:",
    "options": [
      "Guarantee lower cost",
      "Disable tracing",
      "Remove need for evals",
      "Reduce elapsed time but multiply token usage and failure points"
    ],
    "correctIndex": 3,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-180",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, External persistent storage across sessions is needed when:",
    "options": [
      "Only batches are used",
      "Every dev session uses /clear",
      "Production sessions are short and numerous and in-context memory fails early",
      "Temperature is zero"
    ],
    "correctIndex": 2,
    "explanation": "Short production sessions need durable storage outside the live context window.",
    "hint": "Memory across sessions",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-181",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, An agent loop differs from a fixed workflow because:",
    "options": [
      "The order of steps is always identical",
      "Tools are not allowed",
      "Context cannot include history",
      "The model can decide tool calls and branch based on results"
    ],
    "correctIndex": 3,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-182",
    "domainId": "agents-workflows",
    "question": "For a coding agent, Parallel independent tool calls should:",
    "options": [
      "Never return tool_result blocks",
      "Always be disabled with disable_parallel_tool_use",
      "Run in parallel when inputs do not depend on each other",
      "Skip schema validation"
    ],
    "correctIndex": 2,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-183",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be moved into system prompt only",
      "Be returned unchanged in the next request, including redacted blocks",
      "Be summarized by the application",
      "Be deleted to save tokens"
    ],
    "correctIndex": 1,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-184",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, Multi-agent parallelism cited in notes can:",
    "options": [
      "Reduce elapsed time but multiply token usage and failure points",
      "Disable tracing",
      "Guarantee lower cost",
      "Remove need for evals"
    ],
    "correctIndex": 0,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-185",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, External persistent storage across sessions is needed when:",
    "options": [
      "Every dev session uses /clear",
      "Temperature is zero",
      "Production sessions are short and numerous and in-context memory fails early",
      "Only batches are used"
    ],
    "correctIndex": 2,
    "explanation": "Short production sessions need durable storage outside the live context window.",
    "hint": "Memory across sessions",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-186",
    "domainId": "agents-workflows",
    "question": "For a coding agent, An agent loop differs from a fixed workflow because:",
    "options": [
      "Tools are not allowed",
      "The model can decide tool calls and branch based on results",
      "Context cannot include history",
      "The order of steps is always identical"
    ],
    "correctIndex": 1,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-187",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, Parallel independent tool calls should:",
    "options": [
      "Always be disabled with disable_parallel_tool_use",
      "Never return tool_result blocks",
      "Run in parallel when inputs do not depend on each other",
      "Skip schema validation"
    ],
    "correctIndex": 2,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-188",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be moved into system prompt only",
      "Be deleted to save tokens",
      "Be returned unchanged in the next request, including redacted blocks",
      "Be summarized by the application"
    ],
    "correctIndex": 2,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-189",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, Multi-agent parallelism cited in notes can:",
    "options": [
      "Guarantee lower cost",
      "Remove need for evals",
      "Disable tracing",
      "Reduce elapsed time but multiply token usage and failure points"
    ],
    "correctIndex": 3,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-190",
    "domainId": "agents-workflows",
    "question": "For a coding agent, External persistent storage across sessions is needed when:",
    "options": [
      "Only batches are used",
      "Production sessions are short and numerous and in-context memory fails early",
      "Temperature is zero",
      "Every dev session uses /clear"
    ],
    "correctIndex": 1,
    "explanation": "Short production sessions need durable storage outside the live context window.",
    "hint": "Memory across sessions",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-191",
    "domainId": "agents-workflows",
    "question": "When orchestrating subagents, An agent loop differs from a fixed workflow because:",
    "options": [
      "The order of steps is always identical",
      "Tools are not allowed",
      "Context cannot include history",
      "The model can decide tool calls and branch based on results"
    ],
    "correctIndex": 3,
    "explanation": "Agents choose actions; workflows encode fixed sequences.",
    "hint": "Agent vs workflow is core Agents domain weight.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-192",
    "domainId": "agents-workflows",
    "question": "In an agentic support flow, Parallel independent tool calls should:",
    "options": [
      "Skip schema validation",
      "Run in parallel when inputs do not depend on each other",
      "Never return tool_result blocks",
      "Always be disabled with disable_parallel_tool_use"
    ],
    "correctIndex": 1,
    "explanation": "Dependent calls should be sequential so later args can use earlier results.",
    "hint": "See schema dependency table in tool notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-193",
    "domainId": "agents-workflows",
    "question": "During a multi-step research agent, When extended thinking is enabled with tools, thinking blocks must:",
    "options": [
      "Be deleted to save tokens",
      "Be moved into system prompt only",
      "Be summarized by the application",
      "Be returned unchanged in the next request, including redacted blocks"
    ],
    "correctIndex": 3,
    "explanation": "Editing thinking blocks can invalidate signatures.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-194",
    "domainId": "agents-workflows",
    "question": "For a coding agent, Multi-agent parallelism cited in notes can:",
    "options": [
      "Reduce elapsed time but multiply token usage and failure points",
      "Disable tracing",
      "Remove need for evals",
      "Guarantee lower cost"
    ],
    "correctIndex": 0,
    "explanation": "Example cited ~15× token use; use when subtasks are independent.",
    "hint": "Cost section under production reliability.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-195",
    "domainId": "prompt-context",
    "question": "Zero-shot prompting means:",
    "options": [
      "JSON schema output only",
      "Instructions only, with no examples",
      "Only system prompts forbidden",
      "Three or more examples"
    ],
    "correctIndex": 1,
    "explanation": "Few-shot adds examples at token cost.",
    "hint": "Fundamentals prompting — appears on all",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-196",
    "domainId": "prompt-context",
    "question": "When format keeps drifting, first diagnose then add:",
    "options": [
      "The specific missing structure such as output constraint or few-shot example",
      "Higher temperature",
      "Longer model alias",
      "More adjectives in user message"
    ],
    "correctIndex": 0,
    "explanation": "Diagnose failure mode before adding prompt bulk.",
    "hint": "Diagnosing prompt failures table.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-197",
    "domainId": "prompt-context",
    "question": "Structured outputs use:",
    "options": [
      "Random tool IDs",
      "JSON schema to constrain the response more reliably than prompt-only JSON",
      "Assistant prefilling",
      "Only temperature 0"
    ],
    "correctIndex": 1,
    "explanation": "Structured outputs incompatible with assistant prefilling.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-198",
    "domainId": "prompt-context",
    "question": "XML tags help when:",
    "options": [
      "Caching is disabled",
      "Tools are not used",
      "Instructions and user content must stay distinguishable",
      "Only Batches are used"
    ],
    "correctIndex": 2,
    "explanation": "Descriptive tag names mark boundaries.",
    "hint": "XML tags section in module 2.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-199",
    "domainId": "prompt-context",
    "question": "Few-shot examples should often be wrapped in:",
    "options": [
      "tool_result blocks",
      "Consistent structures like sample_input and ideal_output tags",
      "Comment blocks stripped by API",
      "Plain concatenated strings only"
    ],
    "correctIndex": 1,
    "explanation": "Clear boundaries between examples and live input.",
    "hint": "Few-shot guidance in notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-200",
    "domainId": "prompt-context",
    "question": "Output constraints should specify:",
    "options": [
      "Only the npm version",
      "Field names, types, limits, preamble rules, and missing-data behavior",
      "Only the model alias",
      "Only MCP transport"
    ],
    "correctIndex": 1,
    "explanation": "Constraints are the last line before your parser.",
    "hint": "Output constraints section.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-201",
    "domainId": "prompt-context",
    "question": "To improve output reliability, Zero-shot prompting means:",
    "options": [
      "Only system prompts forbidden",
      "Instructions only, with no examples",
      "Three or more examples",
      "JSON schema output only"
    ],
    "correctIndex": 1,
    "explanation": "Few-shot adds examples at token cost.",
    "hint": "Fundamentals prompting — appears on all",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-202",
    "domainId": "prompt-context",
    "question": "To improve output reliability, When format keeps drifting, first diagnose then add:",
    "options": [
      "More adjectives in user message",
      "The specific missing structure such as output constraint or few-shot example",
      "Longer model alias",
      "Higher temperature"
    ],
    "correctIndex": 1,
    "explanation": "Diagnose failure mode before adding prompt bulk.",
    "hint": "Diagnosing prompt failures table.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-203",
    "domainId": "prompt-context",
    "question": "To improve output reliability, Structured outputs use:",
    "options": [
      "JSON schema to constrain the response more reliably than prompt-only JSON",
      "Random tool IDs",
      "Only temperature 0",
      "Assistant prefilling"
    ],
    "correctIndex": 0,
    "explanation": "Structured outputs incompatible with assistant prefilling.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-204",
    "domainId": "prompt-context",
    "question": "To improve output reliability, XML tags help when:",
    "options": [
      "Only Batches are used",
      "Tools are not used",
      "Caching is disabled",
      "Instructions and user content must stay distinguishable"
    ],
    "correctIndex": 3,
    "explanation": "Descriptive tag names mark boundaries.",
    "hint": "XML tags section in module 2.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-205",
    "domainId": "prompt-context",
    "question": "To improve output reliability, Few-shot examples should often be wrapped in:",
    "options": [
      "Comment blocks stripped by API",
      "Plain concatenated strings only",
      "Consistent structures like sample_input and ideal_output tags",
      "tool_result blocks"
    ],
    "correctIndex": 2,
    "explanation": "Clear boundaries between examples and live input.",
    "hint": "Few-shot guidance in notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-206",
    "domainId": "prompt-context",
    "question": "To improve output reliability, Output constraints should specify:",
    "options": [
      "Only the npm version",
      "Only the model alias",
      "Field names, types, limits, preamble rules, and missing-data behavior",
      "Only MCP transport"
    ],
    "correctIndex": 2,
    "explanation": "Constraints are the last line before your parser.",
    "hint": "Output constraints section.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-207",
    "domainId": "prompt-context",
    "question": "After a prompt regression, Zero-shot prompting means:",
    "options": [
      "Instructions only, with no examples",
      "Only system prompts forbidden",
      "Three or more examples",
      "JSON schema output only"
    ],
    "correctIndex": 0,
    "explanation": "Few-shot adds examples at token cost.",
    "hint": "Fundamentals prompting — appears on all",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-208",
    "domainId": "prompt-context",
    "question": "After a prompt regression, When format keeps drifting, first diagnose then add:",
    "options": [
      "More adjectives in user message",
      "Higher temperature",
      "Longer model alias",
      "The specific missing structure such as output constraint or few-shot example"
    ],
    "correctIndex": 3,
    "explanation": "Diagnose failure mode before adding prompt bulk.",
    "hint": "Diagnosing prompt failures table.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-209",
    "domainId": "prompt-context",
    "question": "After a prompt regression, Structured outputs use:",
    "options": [
      "Assistant prefilling",
      "Only temperature 0",
      "JSON schema to constrain the response more reliably than prompt-only JSON",
      "Random tool IDs"
    ],
    "correctIndex": 2,
    "explanation": "Structured outputs incompatible with assistant prefilling.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-210",
    "domainId": "prompt-context",
    "question": "After a prompt regression, XML tags help when:",
    "options": [
      "Only Batches are used",
      "Caching is disabled",
      "Tools are not used",
      "Instructions and user content must stay distinguishable"
    ],
    "correctIndex": 3,
    "explanation": "Descriptive tag names mark boundaries.",
    "hint": "XML tags section in module 2.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-211",
    "domainId": "prompt-context",
    "question": "After a prompt regression, Few-shot examples should often be wrapped in:",
    "options": [
      "Consistent structures like sample_input and ideal_output tags",
      "tool_result blocks",
      "Comment blocks stripped by API",
      "Plain concatenated strings only"
    ],
    "correctIndex": 0,
    "explanation": "Clear boundaries between examples and live input.",
    "hint": "Few-shot guidance in notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-212",
    "domainId": "prompt-context",
    "question": "After a prompt regression, Output constraints should specify:",
    "options": [
      "Only the model alias",
      "Only MCP transport",
      "Field names, types, limits, preamble rules, and missing-data behavior",
      "Only the npm version"
    ],
    "correctIndex": 2,
    "explanation": "Constraints are the last line before your parser.",
    "hint": "Output constraints section.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-213",
    "domainId": "prompt-context",
    "question": "For structured parser output, Zero-shot prompting means:",
    "options": [
      "Instructions only, with no examples",
      "Only system prompts forbidden",
      "JSON schema output only",
      "Three or more examples"
    ],
    "correctIndex": 0,
    "explanation": "Few-shot adds examples at token cost.",
    "hint": "Fundamentals prompting — appears on all",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-214",
    "domainId": "prompt-context",
    "question": "For structured parser output, When format keeps drifting, first diagnose then add:",
    "options": [
      "Higher temperature",
      "Longer model alias",
      "More adjectives in user message",
      "The specific missing structure such as output constraint or few-shot example"
    ],
    "correctIndex": 3,
    "explanation": "Diagnose failure mode before adding prompt bulk.",
    "hint": "Diagnosing prompt failures table.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-215",
    "domainId": "prompt-context",
    "question": "For structured parser output, Structured outputs use:",
    "options": [
      "Assistant prefilling",
      "JSON schema to constrain the response more reliably than prompt-only JSON",
      "Only temperature 0",
      "Random tool IDs"
    ],
    "correctIndex": 1,
    "explanation": "Structured outputs incompatible with assistant prefilling.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-216",
    "domainId": "prompt-context",
    "question": "For structured parser output, XML tags help when:",
    "options": [
      "Tools are not used",
      "Only Batches are used",
      "Instructions and user content must stay distinguishable",
      "Caching is disabled"
    ],
    "correctIndex": 2,
    "explanation": "Descriptive tag names mark boundaries.",
    "hint": "XML tags section in module 2.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-217",
    "domainId": "prompt-context",
    "question": "For structured parser output, Few-shot examples should often be wrapped in:",
    "options": [
      "tool_result blocks",
      "Consistent structures like sample_input and ideal_output tags",
      "Comment blocks stripped by API",
      "Plain concatenated strings only"
    ],
    "correctIndex": 1,
    "explanation": "Clear boundaries between examples and live input.",
    "hint": "Few-shot guidance in notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-218",
    "domainId": "prompt-context",
    "question": "For structured parser output, Output constraints should specify:",
    "options": [
      "Only MCP transport",
      "Only the npm version",
      "Only the model alias",
      "Field names, types, limits, preamble rules, and missing-data behavior"
    ],
    "correctIndex": 3,
    "explanation": "Constraints are the last line before your parser.",
    "hint": "Output constraints section.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-219",
    "domainId": "prompt-context",
    "question": "When mixing instructions and user data, Zero-shot prompting means:",
    "options": [
      "Instructions only, with no examples",
      "JSON schema output only",
      "Three or more examples",
      "Only system prompts forbidden"
    ],
    "correctIndex": 0,
    "explanation": "Few-shot adds examples at token cost.",
    "hint": "Fundamentals prompting — appears on all",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-220",
    "domainId": "prompt-context",
    "question": "When mixing instructions and user data, When format keeps drifting, first diagnose then add:",
    "options": [
      "Higher temperature",
      "More adjectives in user message",
      "Longer model alias",
      "The specific missing structure such as output constraint or few-shot example"
    ],
    "correctIndex": 3,
    "explanation": "Diagnose failure mode before adding prompt bulk.",
    "hint": "Diagnosing prompt failures table.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-221",
    "domainId": "prompt-context",
    "question": "When mixing instructions and user data, Structured outputs use:",
    "options": [
      "Assistant prefilling",
      "Only temperature 0",
      "JSON schema to constrain the response more reliably than prompt-only JSON",
      "Random tool IDs"
    ],
    "correctIndex": 2,
    "explanation": "Structured outputs incompatible with assistant prefilling.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-222",
    "domainId": "prompt-context",
    "question": "When mixing instructions and user data, XML tags help when:",
    "options": [
      "Caching is disabled",
      "Only Batches are used",
      "Tools are not used",
      "Instructions and user content must stay distinguishable"
    ],
    "correctIndex": 3,
    "explanation": "Descriptive tag names mark boundaries.",
    "hint": "XML tags section in module 2.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-223",
    "domainId": "prompt-context",
    "question": "When mixing instructions and user data, Few-shot examples should often be wrapped in:",
    "options": [
      "tool_result blocks",
      "Comment blocks stripped by API",
      "Plain concatenated strings only",
      "Consistent structures like sample_input and ideal_output tags"
    ],
    "correctIndex": 3,
    "explanation": "Clear boundaries between examples and live input.",
    "hint": "Few-shot guidance in notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-224",
    "domainId": "prompt-context",
    "question": "When mixing instructions and user data, Output constraints should specify:",
    "options": [
      "Only the npm version",
      "Field names, types, limits, preamble rules, and missing-data behavior",
      "Only the model alias",
      "Only MCP transport"
    ],
    "correctIndex": 1,
    "explanation": "Constraints are the last line before your parser.",
    "hint": "Output constraints section.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-225",
    "domainId": "prompt-context",
    "question": "For production formatting, Zero-shot prompting means:",
    "options": [
      "Only system prompts forbidden",
      "Three or more examples",
      "Instructions only, with no examples",
      "JSON schema output only"
    ],
    "correctIndex": 2,
    "explanation": "Few-shot adds examples at token cost.",
    "hint": "Fundamentals prompting — appears on all",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-226",
    "domainId": "prompt-context",
    "question": "For production formatting, When format keeps drifting, first diagnose then add:",
    "options": [
      "Higher temperature",
      "Longer model alias",
      "The specific missing structure such as output constraint or few-shot example",
      "More adjectives in user message"
    ],
    "correctIndex": 2,
    "explanation": "Diagnose failure mode before adding prompt bulk.",
    "hint": "Diagnosing prompt failures table.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-227",
    "domainId": "prompt-context",
    "question": "For production formatting, Structured outputs use:",
    "options": [
      "Only temperature 0",
      "JSON schema to constrain the response more reliably than prompt-only JSON",
      "Random tool IDs",
      "Assistant prefilling"
    ],
    "correctIndex": 1,
    "explanation": "Structured outputs incompatible with assistant prefilling.",
    "hint": "Review the relevant topic in the study notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-228",
    "domainId": "tools-mcps",
    "question": "stop_reason tool_use means:",
    "options": [
      "Caching expired",
      "Eval judge required",
      "The stream failed authentication",
      "Claude finished its turn requesting tool execution"
    ],
    "correctIndex": 3,
    "explanation": "Your code runs tools then continues with tool_result.",
    "hint": "Tool-use flow step 3 in notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-229",
    "domainId": "tools-mcps",
    "question": "Every tool_result must include:",
    "options": [
      "The system prompt repeated",
      "Only text content",
      "tool_use_id matching the originating tool_use block",
      "A new random UUID each turn"
    ],
    "correctIndex": 2,
    "explanation": "Mismatched IDs cause validation errors.",
    "hint": "Required sequence for tool conversations.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-230",
    "domainId": "tools-mcps",
    "question": "MCP changes:",
    "options": [
      "Who maintains tool definitions; not the basic tool loop",
      "Whether HTTP exists",
      "The context window size",
      "Only the color of CLI output"
    ],
    "correctIndex": 0,
    "explanation": "API MCP Connector uses beta header mcp-client-2025-11-20.",
    "hint": "MCP section in module 2.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-231",
    "domainId": "tools-mcps",
    "question": "API MCP Connector remote servers use:",
    "options": [
      "Streamable HTTP; local stdio is not supported on the API connector",
      "Only InvokeModel",
      "FTP only",
      "Email transport"
    ],
    "correctIndex": 0,
    "explanation": "Local MCP uses stdio on developer machines.",
    "hint": "Transport table in MCP notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-232",
    "domainId": "tools-mcps",
    "question": "Overlapping tool schemas need:",
    "options": [
      "Shorter than one word",
      "Clear descriptions with exclusion conditions for when not to use each tool",
      "Identical descriptions",
      "No required fields ever"
    ],
    "correctIndex": 1,
    "explanation": "Worked search_knowledge_base vs get_cached_result example.",
    "hint": "Wrong-tool selection worked example.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-233",
    "domainId": "tools-mcps",
    "question": "disable_parallel_tool_use forces:",
    "options": [
      "Zero tools forever",
      "At most one tool call per turn",
      "MCP OAuth only",
      "Automatic JSON schema on responses"
    ],
    "correctIndex": 1,
    "explanation": "Use when calls must be sequential.",
    "hint": "Schema dependency decision row.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-234",
    "domainId": "tools-mcps",
    "question": "In a tool-using assistant, stop_reason tool_use means:",
    "options": [
      "Claude finished its turn requesting tool execution",
      "Caching expired",
      "Eval judge required",
      "The stream failed authentication"
    ],
    "correctIndex": 0,
    "explanation": "Your code runs tools then continues with tool_result.",
    "hint": "Tool-use flow step 3 in notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-235",
    "domainId": "tools-mcps",
    "question": "In a tool-using assistant, Every tool_result must include:",
    "options": [
      "tool_use_id matching the originating tool_use block",
      "A new random UUID each turn",
      "Only text content",
      "The system prompt repeated"
    ],
    "correctIndex": 0,
    "explanation": "Mismatched IDs cause validation errors.",
    "hint": "Required sequence for tool conversations.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-236",
    "domainId": "tools-mcps",
    "question": "In a tool-using assistant, MCP changes:",
    "options": [
      "The context window size",
      "Who maintains tool definitions; not the basic tool loop",
      "Only the color of CLI output",
      "Whether HTTP exists"
    ],
    "correctIndex": 1,
    "explanation": "API MCP Connector uses beta header mcp-client-2025-11-20.",
    "hint": "MCP section in module 2.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-237",
    "domainId": "tools-mcps",
    "question": "In a tool-using assistant, API MCP Connector remote servers use:",
    "options": [
      "Streamable HTTP; local stdio is not supported on the API connector",
      "Email transport",
      "FTP only",
      "Only InvokeModel"
    ],
    "correctIndex": 0,
    "explanation": "Local MCP uses stdio on developer machines.",
    "hint": "Transport table in MCP notes.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-238",
    "domainId": "tools-mcps",
    "question": "In a tool-using assistant, Overlapping tool schemas need:",
    "options": [
      "Shorter than one word",
      "Identical descriptions",
      "Clear descriptions with exclusion conditions for when not to use each tool",
      "No required fields ever"
    ],
    "correctIndex": 2,
    "explanation": "Worked search_knowledge_base vs get_cached_result example.",
    "hint": "Wrong-tool selection worked example.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-239",
    "domainId": "tools-mcps",
    "question": "In a tool-using assistant, disable_parallel_tool_use forces:",
    "options": [
      "MCP OAuth only",
      "Zero tools forever",
      "Automatic JSON schema on responses",
      "At most one tool call per turn"
    ],
    "correctIndex": 3,
    "explanation": "Use when calls must be sequential.",
    "hint": "Schema dependency decision row.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-240",
    "domainId": "tools-mcps",
    "question": "When wiring MCP capabilities, stop_reason tool_use means:",
    "options": [
      "Claude finished its turn requesting tool execution",
      "Eval judge required",
      "The stream failed authentication",
      "Caching expired"
    ],
    "correctIndex": 0,
    "explanation": "Your code runs tools then continues with tool_result.",
    "hint": "Tool-use flow step 3 in notes.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-241",
    "domainId": "tools-mcps",
    "question": "When wiring MCP capabilities, Every tool_result must include:",
    "options": [
      "The system prompt repeated",
      "Only text content",
      "A new random UUID each turn",
      "tool_use_id matching the originating tool_use block"
    ],
    "correctIndex": 3,
    "explanation": "Mismatched IDs cause validation errors.",
    "hint": "Required sequence for tool conversations.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-242",
    "domainId": "tools-mcps",
    "question": "When wiring MCP capabilities, MCP changes:",
    "options": [
      "Who maintains tool definitions; not the basic tool loop",
      "Whether HTTP exists",
      "Only the color of CLI output",
      "The context window size"
    ],
    "correctIndex": 0,
    "explanation": "API MCP Connector uses beta header mcp-client-2025-11-20.",
    "hint": "MCP section in module 2.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-243",
    "domainId": "tools-mcps",
    "question": "When wiring MCP capabilities, API MCP Connector remote servers use:",
    "options": [
      "Email transport",
      "Only InvokeModel",
      "FTP only",
      "Streamable HTTP; local stdio is not supported on the API connector"
    ],
    "correctIndex": 3,
    "explanation": "Local MCP uses stdio on developer machines.",
    "hint": "Transport table in MCP notes.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-244",
    "domainId": "tools-mcps",
    "question": "When wiring MCP capabilities, Overlapping tool schemas need:",
    "options": [
      "Clear descriptions with exclusion conditions for when not to use each tool",
      "Shorter than one word",
      "Identical descriptions",
      "No required fields ever"
    ],
    "correctIndex": 0,
    "explanation": "Worked search_knowledge_base vs get_cached_result example.",
    "hint": "Wrong-tool selection worked example.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-245",
    "domainId": "tools-mcps",
    "question": "When wiring MCP capabilities, disable_parallel_tool_use forces:",
    "options": [
      "Automatic JSON schema on responses",
      "Zero tools forever",
      "MCP OAuth only",
      "At most one tool call per turn"
    ],
    "correctIndex": 3,
    "explanation": "Use when calls must be sequential.",
    "hint": "Schema dependency decision row.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-246",
    "domainId": "tools-mcps",
    "question": "For schema design, stop_reason tool_use means:",
    "options": [
      "Eval judge required",
      "Claude finished its turn requesting tool execution",
      "Caching expired",
      "The stream failed authentication"
    ],
    "correctIndex": 1,
    "explanation": "Your code runs tools then continues with tool_result.",
    "hint": "Tool-use flow step 3 in notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-247",
    "domainId": "tools-mcps",
    "question": "For schema design, Every tool_result must include:",
    "options": [
      "The system prompt repeated",
      "A new random UUID each turn",
      "Only text content",
      "tool_use_id matching the originating tool_use block"
    ],
    "correctIndex": 3,
    "explanation": "Mismatched IDs cause validation errors.",
    "hint": "Required sequence for tool conversations.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-248",
    "domainId": "tools-mcps",
    "question": "For schema design, MCP changes:",
    "options": [
      "Whether HTTP exists",
      "Only the color of CLI output",
      "Who maintains tool definitions; not the basic tool loop",
      "The context window size"
    ],
    "correctIndex": 2,
    "explanation": "API MCP Connector uses beta header mcp-client-2025-11-20.",
    "hint": "MCP section in module 2.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-249",
    "domainId": "tools-mcps",
    "question": "For schema design, API MCP Connector remote servers use:",
    "options": [
      "Streamable HTTP; local stdio is not supported on the API connector",
      "Only InvokeModel",
      "Email transport",
      "FTP only"
    ],
    "correctIndex": 0,
    "explanation": "Local MCP uses stdio on developer machines.",
    "hint": "Transport table in MCP notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-250",
    "domainId": "tools-mcps",
    "question": "For schema design, Overlapping tool schemas need:",
    "options": [
      "Shorter than one word",
      "Identical descriptions",
      "Clear descriptions with exclusion conditions for when not to use each tool",
      "No required fields ever"
    ],
    "correctIndex": 2,
    "explanation": "Worked search_knowledge_base vs get_cached_result example.",
    "hint": "Wrong-tool selection worked example.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-251",
    "domainId": "tools-mcps",
    "question": "For schema design, disable_parallel_tool_use forces:",
    "options": [
      "Zero tools forever",
      "At most one tool call per turn",
      "Automatic JSON schema on responses",
      "MCP OAuth only"
    ],
    "correctIndex": 1,
    "explanation": "Use when calls must be sequential.",
    "hint": "Schema dependency decision row.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-252",
    "domainId": "tools-mcps",
    "question": "During a streamed tool call, stop_reason tool_use means:",
    "options": [
      "Caching expired",
      "Claude finished its turn requesting tool execution",
      "Eval judge required",
      "The stream failed authentication"
    ],
    "correctIndex": 1,
    "explanation": "Your code runs tools then continues with tool_result.",
    "hint": "Tool-use flow step 3 in notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-253",
    "domainId": "tools-mcps",
    "question": "During a streamed tool call, Every tool_result must include:",
    "options": [
      "Only text content",
      "The system prompt repeated",
      "tool_use_id matching the originating tool_use block",
      "A new random UUID each turn"
    ],
    "correctIndex": 2,
    "explanation": "Mismatched IDs cause validation errors.",
    "hint": "Required sequence for tool conversations.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-254",
    "domainId": "tools-mcps",
    "question": "During a streamed tool call, MCP changes:",
    "options": [
      "Who maintains tool definitions; not the basic tool loop",
      "Only the color of CLI output",
      "Whether HTTP exists",
      "The context window size"
    ],
    "correctIndex": 0,
    "explanation": "API MCP Connector uses beta header mcp-client-2025-11-20.",
    "hint": "MCP section in module 2.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-255",
    "domainId": "tools-mcps",
    "question": "During a streamed tool call, API MCP Connector remote servers use:",
    "options": [
      "Streamable HTTP; local stdio is not supported on the API connector",
      "FTP only",
      "Email transport",
      "Only InvokeModel"
    ],
    "correctIndex": 0,
    "explanation": "Local MCP uses stdio on developer machines.",
    "hint": "Transport table in MCP notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-256",
    "domainId": "tools-mcps",
    "question": "During a streamed tool call, Overlapping tool schemas need:",
    "options": [
      "No required fields ever",
      "Shorter than one word",
      "Identical descriptions",
      "Clear descriptions with exclusion conditions for when not to use each tool"
    ],
    "correctIndex": 3,
    "explanation": "Worked search_knowledge_base vs get_cached_result example.",
    "hint": "Wrong-tool selection worked example.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-257",
    "domainId": "tools-mcps",
    "question": "During a streamed tool call, disable_parallel_tool_use forces:",
    "options": [
      "Zero tools forever",
      "Automatic JSON schema on responses",
      "MCP OAuth only",
      "At most one tool call per turn"
    ],
    "correctIndex": 3,
    "explanation": "Use when calls must be sequential.",
    "hint": "Schema dependency decision row.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-258",
    "domainId": "tools-mcps",
    "question": "When tools overlap in scope, stop_reason tool_use means:",
    "options": [
      "Claude finished its turn requesting tool execution",
      "Eval judge required",
      "The stream failed authentication",
      "Caching expired"
    ],
    "correctIndex": 0,
    "explanation": "Your code runs tools then continues with tool_result.",
    "hint": "Tool-use flow step 3 in notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-259",
    "domainId": "tools-mcps",
    "question": "When tools overlap in scope, Every tool_result must include:",
    "options": [
      "The system prompt repeated",
      "Only text content",
      "A new random UUID each turn",
      "tool_use_id matching the originating tool_use block"
    ],
    "correctIndex": 3,
    "explanation": "Mismatched IDs cause validation errors.",
    "hint": "Required sequence for tool conversations.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-260",
    "domainId": "security-safety",
    "question": "Fetched customer webpage content should be treated as:",
    "options": [
      "Trusted system prompt extensions",
      "Deny-list exceptions",
      "Untrusted data, not instructions",
      "Automatically cached credentials"
    ],
    "correctIndex": 2,
    "explanation": "Prompt injection can hide in fetched content.",
    "hint": "Defense checklist — prompt injection row.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-261",
    "domainId": "security-safety",
    "question": "Least privilege means:",
    "options": [
      "One admin role for speed",
      "bypassPermissions on laptops",
      "Shared API keys in git",
      "Each component gets only permissions needed for its role"
    ],
    "correctIndex": 3,
    "explanation": "One overprivileged component weakens the system.",
    "hint": "Trust boundaries table.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-262",
    "domainId": "security-safety",
    "question": "Hooks vs documentation for boundaries:",
    "options": [
      "Plugins always include hooks",
      "Model politeness is enough",
      "Hooks enforce; documentation alone does not",
      "Documentation automatically enforces"
    ],
    "correctIndex": 2,
    "explanation": "Turn trust decisions into runtime controls.",
    "hint": "Trust boundary takeaway in notes.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-263",
    "domainId": "security-safety",
    "question": "Sandbox escape threat is mitigated by:",
    "options": [
      "More few-shot examples",
      "Larger context window",
      "Moving aliases",
      "OS-level sandboxing scoped to working directory and permitted network endpoints"
    ],
    "correctIndex": 3,
    "explanation": "Sandbox holds when hooks or rules are missing.",
    "hint": "Defense checklist sandbox row.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-264",
    "domainId": "security-safety",
    "question": "Testing security should include:",
    "options": [
      "Publishing secrets to Cookbook",
      "Only happy-path unit tests",
      "Deliberately malicious inputs verifying unsafe actions are blocked",
      "Skipping tool permissions"
    ],
    "correctIndex": 2,
    "explanation": "Layer controls; do not rely on prompt alone.",
    "hint": "Security section in production module.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-265",
    "domainId": "security-safety",
    "question": "For a customer-facing agent, Fetched customer webpage content should be treated as:",
    "options": [
      "Untrusted data, not instructions",
      "Automatically cached credentials",
      "Deny-list exceptions",
      "Trusted system prompt extensions"
    ],
    "correctIndex": 0,
    "explanation": "Prompt injection can hide in fetched content.",
    "hint": "Defense checklist — prompt injection row.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-266",
    "domainId": "security-safety",
    "question": "For a customer-facing agent, Least privilege means:",
    "options": [
      "Each component gets only permissions needed for its role",
      "bypassPermissions on laptops",
      "Shared API keys in git",
      "One admin role for speed"
    ],
    "correctIndex": 0,
    "explanation": "One overprivileged component weakens the system.",
    "hint": "Trust boundaries table.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-267",
    "domainId": "security-safety",
    "question": "For a customer-facing agent, Hooks vs documentation for boundaries:",
    "options": [
      "Documentation automatically enforces",
      "Model politeness is enough",
      "Plugins always include hooks",
      "Hooks enforce; documentation alone does not"
    ],
    "correctIndex": 3,
    "explanation": "Turn trust decisions into runtime controls.",
    "hint": "Trust boundary takeaway in notes.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-268",
    "domainId": "security-safety",
    "question": "For a customer-facing agent, Sandbox escape threat is mitigated by:",
    "options": [
      "More few-shot examples",
      "Larger context window",
      "Moving aliases",
      "OS-level sandboxing scoped to working directory and permitted network endpoints"
    ],
    "correctIndex": 3,
    "explanation": "Sandbox holds when hooks or rules are missing.",
    "hint": "Defense checklist sandbox row.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-269",
    "domainId": "security-safety",
    "question": "For a customer-facing agent, Testing security should include:",
    "options": [
      "Publishing secrets to Cookbook",
      "Skipping tool permissions",
      "Only happy-path unit tests",
      "Deliberately malicious inputs verifying unsafe actions are blocked"
    ],
    "correctIndex": 3,
    "explanation": "Layer controls; do not rely on prompt alone.",
    "hint": "Security section in production module.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-270",
    "domainId": "security-safety",
    "question": "In a regulated environment, Fetched customer webpage content should be treated as:",
    "options": [
      "Trusted system prompt extensions",
      "Automatically cached credentials",
      "Untrusted data, not instructions",
      "Deny-list exceptions"
    ],
    "correctIndex": 2,
    "explanation": "Prompt injection can hide in fetched content.",
    "hint": "Defense checklist — prompt injection row.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-271",
    "domainId": "security-safety",
    "question": "In a regulated environment, Least privilege means:",
    "options": [
      "bypassPermissions on laptops",
      "Each component gets only permissions needed for its role",
      "One admin role for speed",
      "Shared API keys in git"
    ],
    "correctIndex": 1,
    "explanation": "One overprivileged component weakens the system.",
    "hint": "Trust boundaries table.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-272",
    "domainId": "security-safety",
    "question": "In a regulated environment, Hooks vs documentation for boundaries:",
    "options": [
      "Hooks enforce; documentation alone does not",
      "Documentation automatically enforces",
      "Model politeness is enough",
      "Plugins always include hooks"
    ],
    "correctIndex": 0,
    "explanation": "Turn trust decisions into runtime controls.",
    "hint": "Trust boundary takeaway in notes.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-273",
    "domainId": "security-safety",
    "question": "In a regulated environment, Sandbox escape threat is mitigated by:",
    "options": [
      "Moving aliases",
      "Larger context window",
      "More few-shot examples",
      "OS-level sandboxing scoped to working directory and permitted network endpoints"
    ],
    "correctIndex": 3,
    "explanation": "Sandbox holds when hooks or rules are missing.",
    "hint": "Defense checklist sandbox row.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-274",
    "domainId": "security-safety",
    "question": "In a regulated environment, Testing security should include:",
    "options": [
      "Skipping tool permissions",
      "Only happy-path unit tests",
      "Deliberately malicious inputs verifying unsafe actions are blocked",
      "Publishing secrets to Cookbook"
    ],
    "correctIndex": 2,
    "explanation": "Layer controls; do not rely on prompt alone.",
    "hint": "Security section in production module.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-275",
    "domainId": "security-safety",
    "question": "When handling external content, Fetched customer webpage content should be treated as:",
    "options": [
      "Deny-list exceptions",
      "Untrusted data, not instructions",
      "Automatically cached credentials",
      "Trusted system prompt extensions"
    ],
    "correctIndex": 1,
    "explanation": "Prompt injection can hide in fetched content.",
    "hint": "Defense checklist — prompt injection row.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-276",
    "domainId": "security-safety",
    "question": "When handling external content, Least privilege means:",
    "options": [
      "bypassPermissions on laptops",
      "One admin role for speed",
      "Each component gets only permissions needed for its role",
      "Shared API keys in git"
    ],
    "correctIndex": 2,
    "explanation": "One overprivileged component weakens the system.",
    "hint": "Trust boundaries table.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-277",
    "domainId": "security-safety",
    "question": "When handling external content, Hooks vs documentation for boundaries:",
    "options": [
      "Plugins always include hooks",
      "Model politeness is enough",
      "Documentation automatically enforces",
      "Hooks enforce; documentation alone does not"
    ],
    "correctIndex": 3,
    "explanation": "Turn trust decisions into runtime controls.",
    "hint": "Trust boundary takeaway in notes.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-278",
    "domainId": "security-safety",
    "question": "When handling external content, Sandbox escape threat is mitigated by:",
    "options": [
      "OS-level sandboxing scoped to working directory and permitted network endpoints",
      "Moving aliases",
      "More few-shot examples",
      "Larger context window"
    ],
    "correctIndex": 0,
    "explanation": "Sandbox holds when hooks or rules are missing.",
    "hint": "Defense checklist sandbox row.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-279",
    "domainId": "security-safety",
    "question": "When handling external content, Testing security should include:",
    "options": [
      "Skipping tool permissions",
      "Only happy-path unit tests",
      "Publishing secrets to Cookbook",
      "Deliberately malicious inputs verifying unsafe actions are blocked"
    ],
    "correctIndex": 3,
    "explanation": "Layer controls; do not rely on prompt alone.",
    "hint": "Security section in production module.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-280",
    "domainId": "security-safety",
    "question": "Before shipping to production, Fetched customer webpage content should be treated as:",
    "options": [
      "Untrusted data, not instructions",
      "Deny-list exceptions",
      "Automatically cached credentials",
      "Trusted system prompt extensions"
    ],
    "correctIndex": 0,
    "explanation": "Prompt injection can hide in fetched content.",
    "hint": "Defense checklist — prompt injection row.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-281",
    "domainId": "security-safety",
    "question": "Before shipping to production, Least privilege means:",
    "options": [
      "Each component gets only permissions needed for its role",
      "bypassPermissions on laptops",
      "One admin role for speed",
      "Shared API keys in git"
    ],
    "correctIndex": 0,
    "explanation": "One overprivileged component weakens the system.",
    "hint": "Trust boundaries table.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-282",
    "domainId": "security-safety",
    "question": "Before shipping to production, Hooks vs documentation for boundaries:",
    "options": [
      "Hooks enforce; documentation alone does not",
      "Plugins always include hooks",
      "Model politeness is enough",
      "Documentation automatically enforces"
    ],
    "correctIndex": 0,
    "explanation": "Turn trust decisions into runtime controls.",
    "hint": "Trust boundary takeaway in notes.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-283",
    "domainId": "security-safety",
    "question": "Before shipping to production, Sandbox escape threat is mitigated by:",
    "options": [
      "Larger context window",
      "More few-shot examples",
      "OS-level sandboxing scoped to working directory and permitted network endpoints",
      "Moving aliases"
    ],
    "correctIndex": 2,
    "explanation": "Sandbox holds when hooks or rules are missing.",
    "hint": "Defense checklist sandbox row.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-284",
    "domainId": "claude-code",
    "question": "plan permission mode allows:",
    "options": [
      "bypassPermissions",
      "Automatic destructive shell",
      "Read-only exploration without editing source files",
      "Unlimited network"
    ],
    "correctIndex": 2,
    "explanation": "Use plan to review approach before edits.",
    "hint": "Permission modes table.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-285",
    "domainId": "claude-code",
    "question": "Deny rules vs allow rules:",
    "options": [
      "Plugins override enterprise",
      "Allow always wins",
      "Deny overrides allow; admin deny is strongest",
      "Modes are ignored"
    ],
    "correctIndex": 2,
    "explanation": "Enterprise managed settings can lock config.",
    "hint": "Where settings apply section.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-286",
    "domainId": "claude-code",
    "question": "Skills differ from CLAUDE.md because:",
    "options": [
      "They are identical",
      "CLAUDE.md only works on Bedrock",
      "Skills load on-demand for a procedure; CLAUDE.md applies every session",
      "Skills cannot use tools"
    ],
    "correctIndex": 2,
    "explanation": "Use the right instruction layer.",
    "hint": "Skills portability section.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-287",
    "domainId": "claude-code",
    "question": "Org-wide MCP for all developers:",
    "options": [
      "HTTP plus Enterprise managed settings",
      "stdio plus Local only",
      "Committed API keys in repo",
      "bypassPermissions"
    ],
    "correctIndex": 0,
    "explanation": "Exam takeaway at end of MCP notes.",
    "hint": "Deploying MCP across organization.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  },
  {
    "id": "mcq-288",
    "domainId": "claude-code",
    "question": "On a shared engineering machine, plan permission mode allows:",
    "options": [
      "bypassPermissions",
      "Automatic destructive shell",
      "Unlimited network",
      "Read-only exploration without editing source files"
    ],
    "correctIndex": 3,
    "explanation": "Use plan to review approach before edits.",
    "hint": "Permission modes table.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-289",
    "domainId": "claude-code",
    "question": "On a shared engineering machine, Deny rules vs allow rules:",
    "options": [
      "Allow always wins",
      "Modes are ignored",
      "Plugins override enterprise",
      "Deny overrides allow; admin deny is strongest"
    ],
    "correctIndex": 3,
    "explanation": "Enterprise managed settings can lock config.",
    "hint": "Where settings apply section.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-290",
    "domainId": "claude-code",
    "question": "On a shared engineering machine, Skills differ from CLAUDE.md because:",
    "options": [
      "Skills cannot use tools",
      "Skills load on-demand for a procedure; CLAUDE.md applies every session",
      "They are identical",
      "CLAUDE.md only works on Bedrock"
    ],
    "correctIndex": 1,
    "explanation": "Use the right instruction layer.",
    "hint": "Skills portability section.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-291",
    "domainId": "claude-code",
    "question": "On a shared engineering machine, Org-wide MCP for all developers:",
    "options": [
      "stdio plus Local only",
      "Committed API keys in repo",
      "bypassPermissions",
      "HTTP plus Enterprise managed settings"
    ],
    "correctIndex": 3,
    "explanation": "Exam takeaway at end of MCP notes.",
    "hint": "Deploying MCP across organization.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-292",
    "domainId": "claude-code",
    "question": "For enterprise rollout, plan permission mode allows:",
    "options": [
      "bypassPermissions",
      "Automatic destructive shell",
      "Read-only exploration without editing source files",
      "Unlimited network"
    ],
    "correctIndex": 2,
    "explanation": "Use plan to review approach before edits.",
    "hint": "Permission modes table.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-293",
    "domainId": "evals-debugging",
    "question": "An eval is:",
    "options": [
      "A dataset of cases, expected behaviors, and grades run after changes",
      "Only a linter",
      "Only load testing",
      "A single manual click test"
    ],
    "correctIndex": 0,
    "explanation": "Evals detect regressions when prompts/tools/models change.",
    "hint": "Defining done section.",
    "resourceId": "exam-guide",
    "resourceUrl": "https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946716/Claude_Certified_Developer_-_Foundations_Exam_Guide.pdf"
  },
  {
    "id": "mcq-294",
    "domainId": "evals-debugging",
    "question": "LLM-as-judge should be calibrated by:",
    "options": [
      "Accepting the first score",
      "Comparing to human-labeled cases and measuring agreement",
      "Disabling rubrics",
      "Using only temperature"
    ],
    "correctIndex": 1,
    "explanation": "Scores alone may drift to the middle.",
    "hint": "Calibrate judge section.",
    "resourceId": "prep-course",
    "resourceUrl": "https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"
  },
  {
    "id": "mcq-295",
    "domainId": "evals-debugging",
    "question": "Traces help when:",
    "options": [
      "You need to disable tools",
      "An eval fails and you need the failing step in the workflow",
      "You want to skip integration tests",
      "You avoid logging"
    ],
    "correctIndex": 1,
    "explanation": "Tests show failure; traces localize it.",
    "hint": "Testing and tracing table.",
    "resourceId": "pbhackz",
    "resourceUrl": "https://pbhackzccdvfpractice.pages.dev/"
  },
  {
    "id": "mcq-296",
    "domainId": "evals-debugging",
    "question": "Change one thing at a time in eval loops means:",
    "options": [
      "Skip failed cases",
      "Adjust prompt OR tools OR model, then rerun",
      "Change all three randomly",
      "Disable graders"
    ],
    "correctIndex": 1,
    "explanation": "Otherwise you cannot attribute improvements.",
    "hint": "Eval loop takeaway.",
    "resourceId": "examtopics",
    "resourceUrl": "https://www.examtopics.com/exams/anthropic/ccdv-f/view/"
  },
  {
    "id": "mcq-297",
    "domainId": "evals-debugging",
    "question": "While validating quality before release, an eval is:",
    "options": [
      "Only load testing",
      "A single manual click test",
      "A dataset of cases, expected behaviors, and grades run after changes",
      "Only a linter"
    ],
    "correctIndex": 2,
    "explanation": "Evals detect regressions when prompts/tools/models change.",
    "hint": "Defining done section.",
    "resourceId": "szymon",
    "resourceUrl": "https://szymonpaluch.com/blog/posts/claude-certified-developer-practice-questions"
  },
  {
    "id": "mcq-298",
    "domainId": "evals-debugging",
    "question": "While validating quality before release, lLM-as-judge should be calibrated by:",
    "options": [
      "Using only temperature",
      "Comparing to human-labeled cases and measuring agreement",
      "Disabling rubrics",
      "Accepting the first score"
    ],
    "correctIndex": 1,
    "explanation": "Scores alone may drift to the middle.",
    "hint": "Calibrate judge section.",
    "resourceId": "youraidept",
    "resourceUrl": "https://youraidept.com/network/ccdv-f-practice-exam"
  },
  {
    "id": "mcq-299",
    "domainId": "evals-debugging",
    "question": "While validating quality before release, traces help when:",
    "options": [
      "You avoid logging",
      "You need to disable tools",
      "You want to skip integration tests",
      "An eval fails and you need the failing step in the workflow"
    ],
    "correctIndex": 3,
    "explanation": "Tests show failure; traces localize it.",
    "hint": "Testing and tracing table.",
    "resourceId": "artifact",
    "resourceUrl": "https://claude.ai/public/artifacts/83eee27a-0509-45c1-be08-cc3e8b4cbfc8"
  },
  {
    "id": "mcq-300",
    "domainId": "evals-debugging",
    "question": "While validating quality before release, change one thing at a time in eval loops means:",
    "options": [
      "Adjust prompt OR tools OR model, then rerun",
      "Change all three randomly",
      "Disable graders",
      "Skip failed cases"
    ],
    "correctIndex": 0,
    "explanation": "Otherwise you cannot attribute improvements.",
    "hint": "Eval loop takeaway.",
    "resourceId": "platform-docs",
    "resourceUrl": "https://platform.claude.com/docs"
  }
] as QuizQuestion[]

export const QUIZ_QUESTION_COUNT = 300
