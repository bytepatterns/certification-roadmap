# Claude Certified Architect – Foundations

Facts checked against the official pages on 2026-11-20. Fees and passing scores change; confirm on the official pages before you book.

| Fact | Value |
| --- | --- |
| Exam code | CCAR-F |
| Level | Associate |
| Questions | — (not in this list yet) |
| Duration | 120 minutes |
| Passing score | 720 (scaled score, 100 to 1000) |
| Fee (USD) | 125 |
| Question types | Multiple choice and multiple response |
| Checked | 2026-11-20 |

"not in this list yet": the vendor publishes this fact, but it has not been added here.

## Official pages

- [Certification page](https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification)
- [Exam guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf)

## Suggested order

- Before this: [AWS Certified AI Practitioner](../aws/ai-practitioner.md)
- After this: [Claude Certified Architect – Professional](../anthropic/claude-certified-architect-professional.md)

This is a suggested order by the maintainers of this list, not the vendor's. See [ROADMAP.md](../../ROADMAP.md#anthropic).

## Exam domains

| Domain | Name | Weight |
| --- | --- | --- |
| 1 | Agentic Architecture &amp; Orchestration | 27% |
| 2 | Tool Design &amp; MCP Integration | 18% |
| 3 | Claude Code Configuration &amp; Workflows | 20% |
| 4 | Prompt Engineering &amp; Structured Output | 20% |
| 5 | Context Management &amp; Reliability | 15% |

### Task statements

- Domain 1: Agentic Architecture &amp; Orchestration
  - 1.1 Design and implement agentic loops for autonomous task execution
  - 1.2 Orchestrate multi-agent systems with coordinator-subagent patterns
  - 1.3 Configure subagent invocation, context passing, and spawning
  - 1.4 Implement multi-step workflows with enforcement and handoff patterns
  - 1.5 Apply Agent SDK hooks for tool call interception and data normalization
  - 1.6 Design task decomposition strategies for complex workflows
  - 1.7 Manage session state, resumption, and forking
- Domain 2: Tool Design &amp; MCP Integration
  - 2.1 Design effective tool interfaces with clear descriptions and boundaries
  - 2.2 Implement structured error responses for MCP tools
  - 2.3 Distribute tools appropriately across agents and configure tool choice
  - 2.4 Integrate MCP servers into Claude Code and agent workflows
  - 2.5 Select and apply built-in tools (Read, Write, Edit, Bash, Grep, Glob) effectively
- Domain 3: Claude Code Configuration &amp; Workflows
  - 3.1 Configure CLAUDE.md files with appropriate hierarchy, scoping, and modular organization
  - 3.2 Create and configure custom slash commands and skills
  - 3.3 Apply path-specific rules for conditional convention loading
  - 3.4 Determine when to use plan mode vs direct execution
  - 3.5 Apply iterative refinement techniques for progressive improvement
  - 3.6 Integrate Claude Code into CI/CD pipelines
- Domain 4: Prompt Engineering &amp; Structured Output
  - 4.1 Design prompts with explicit criteria to improve precision and reduce false positives
  - 4.2 Apply few-shot prompting to improve output consistency and quality
  - 4.3 Enforce structured output using tool use and JSON schemas
  - 4.4 Implement validation, retry, and feedback loops for extraction quality
  - 4.5 Design efficient batch processing strategies
  - 4.6 Design multi-instance and multi-pass review architectures
- Domain 5: Context Management &amp; Reliability
  - 5.1 Manage conversation context to preserve critical information across long interactions
  - 5.2 Design effective escalation and ambiguity resolution patterns
  - 5.3 Implement error propagation strategies across multi-agent systems
  - 5.4 Manage context effectively in large codebase exploration
  - 5.5 Design human review workflows and confidence calibration
  - 5.6 Preserve information provenance and handle uncertainty in multi-source synthesis

## Study resources

Links in this section were checked on 2026-11-29.

### Official learning

- [Claude Certified Architect - Foundations Prep Courses](https://anthropic-partners.skilljar.com/page/claude-certified-architect-foundations-prep-courses), Anthropic Partner Academy (free). Lists six free courses, including Building with the Claude API, Claude Code in Action and Introduction to Model Context Protocol.
- [Building with the Claude API](https://anthropic.skilljar.com/claude-with-the-anthropic-api), Anthropic Academy (free). Anthropic Academy course on working with Claude models through the API; listed as a prep course for this exam.
- [Claude Code in Action](https://anthropic.skilljar.com/claude-code-in-action), Anthropic Academy (free). Anthropic Academy course on using and configuring Claude Code; listed as a prep course for this exam.
- [Introduction to Model Context Protocol](https://anthropic.skilljar.com/introduction-to-model-context-protocol), Anthropic Academy (free). Anthropic Academy course on building MCP servers and clients in Python; listed as a prep course for this exam.

### Official information

- [Claude Certified Architect – Foundations Certification](https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification), Anthropic Partner Academy (paid). Official registration page for CCAR-F; exams are open to people at Claude Partner Network organizations.
- [Claude Certified Architect – Foundations Exam Guide](https://cc.sj-cdn.net/instructor/6nizmqk8tpzpfjvt6qmmav7rh/public/1794946250/Claude_Certified_Architect_-_Foundations_Exam_Guide.pdf), Anthropic (free). PDF exam guide with domains, task statements and sample questions; the FAQ calls it the authoritative source for exam scope.

### Notes

- [paullarionov/claude-certified-architect](https://github.com/paullarionov/claude-certified-architect), paullarionov (community) (free). Study guide in 15 languages, Markdown and PDF; 5,486 stars, last pushed 2026-10-02.
- [daronyondem/claude-architect-exam-guide](https://github.com/daronyondem/claude-architect-exam-guide), daronyondem (community) (free). Community study guide aimed at developers new to LLMs; 1,146 stars, last pushed 2026-11-19.

### Practice exams

- [Full-length practice exam](https://bytepatterns.com/certifications/claude-certified-architect-foundations/exam/practice-00?utm_source=github&utm_medium=exam-facts), BytePatterns (free) (by the maintainers of this list). 60 questions.
- [Sample questions with explanations](https://github.com/bytepatterns/practice-questions/blob/main/questions/anthropic/claude-certified-architect-foundations.md), BytePatterns (free) (by the maintainers of this list).
- [OlivierAlter/Claude-Certified-Architect-Foundations-Certification-Exam](https://github.com/OlivierAlter/Claude-Certified-Architect-Foundations-Certification-Exam), Olivier Legris (community) (free). 77 scenario questions with explanations, written from the public exam guide; 247 stars, last pushed 2026-03-15.

### For every Anthropic exam

Links checked on 2026-11-29.

Official learning:

- [Anthropic Courses](https://anthropic.skilljar.com/), Anthropic Academy (free). Public Anthropic Academy catalogue of Claude, Claude Code and API courses.

Official information:

- [Partner Certifications](https://anthropic-partners.skilljar.com/page/partner-certifications), Anthropic Partner Academy (free). Overview of the Claude certification programme with prices, exam guides and prep courses for each exam.
- [FAQ - Certifications](https://anthropic-partners.skilljar.com/page/faq-certifications), Anthropic Partner Academy (free). Registration, retakes, scoring and prep answers; says the earlier practice exam was retired and exam guides hold sample questions.
- [Policies - Certifications](https://anthropic-partners.skilljar.com/page/policies-certifications), Anthropic Partner Academy (free). Terms for all Claude certification exams: registration, rescheduling, retakes, validity, proctoring and appeals.
- [Who can take a Claude certification exam](https://anthropic-partners.skilljar.com/page/certification-eligibility), Anthropic Partner Academy (free). Exams are open to people at Claude Partner Network organizations; others cannot register.
- [Computer and Network Setup](https://anthropic-partners.skilljar.com/page/computer-and-network-setup), Anthropic Partner Academy (free). Steps to prepare for the Pearson OnVUE online proctored exam, including the system test and required domains.
