# Databricks Certified Generative AI Engineer Associate

Facts checked against the official pages on 2026-11-01. Fees and passing scores change; confirm on the official pages before you book.

| Fact | Value |
| --- | --- |
| Exam code | not published |
| Level | Associate |
| Questions | 45 scored |
| Duration | 90 minutes |
| Passing score | not published |
| Fee (USD) | 200 |
| Question types | Multiple choice and multiple response |
| Checked | 2026-11-01 |

"not published": the official pages do not state this fact.

## Official pages

- [Certification page](https://www.databricks.com/learn/certification/genai-engineer-associate)
- [Exam guide](https://www.databricks.com/sites/default/files/2026-10/databricks-certified-gen-ai-associate-exam-guide-august-2026.pdf)

## Suggested order

- Before this: [Databricks Certified Data Engineer Associate](../databricks/data-engineer-associate-databricks.md)
- After this: none

This is a suggested order by the maintainers of this list, not the vendor's. See [ROADMAP.md](../../ROADMAP.md#databricks).

## Exam domains

| Domain | Name | Weight |
| --- | --- | --- |
| 1 | Design Applications | 14% |
| 2 | Data Preparation | 14% |
| 3 | Application Development | 30% |
| 4 | Assembling and Deploying Applications | 22% |
| 5 | Governance | 8% |
| 6 | Evaluation and Monitoring | 12% |

### Task statements

- Domain 1: Design Applications
  - 1.1 Design a prompt that elicits a specifically formatted response; Select model tasks to accomplish a given business requirement
  - 1.2 Select chain components for a desired model input and output; Translate business use case goals into a description of the desired inputs and outputs for the AI pipeline
  - 1.3 Define and order tools that gather knowledge or take actions for multi-stage reasoning; Determine how and when to use Agent Bricks (Knowledge Assistant, Multiagent Supervisor, Information Extraction) to solve problems
- Domain 2: Data Preparation
  - 2.1 Apply a chunking strategy for a given document structure and model constraints; Design retrieval systems using advanced chunking strategies
  - 2.2 Filter extraneous content in source documents that degrades quality of a RAG application; Identify needed source documents that provide necessary knowledge and quality for a given RAG application
  - 2.3 Choose the appropriate Python package to extract document content from provided source data and format; Define operations and sequence to write given chunked text into Delta Lake tables in Unity Catalog
  - 2.4 Use tools and metrics to evaluate retrieval performance; Explain the role of re-ranking in the information retrieval process
- Domain 3: Application Development
  - 3.1 Select Langchain/similar tools for use in a Generative AI application; Utilize MLflow and Agent Framework for developing agentic systems; Enable multi-agent systems to leverage Genie Spaces or conversational API to retrieve data
  - 3.2 Augment a prompt with additional context from a user's input based on key fields, terms, and intents; Create a prompt that adjusts an LLM's response from a baseline to a desired output
  - 3.3 Qualitatively assess responses to identify common issues such as quality and safety; Implement LLM guardrails to prevent negative outcomes; Compare the evaluation and monitoring phases of the Gen AI application life cycle
  - 3.4 Select the best LLM based on the attributes of the application to be developed; Select a model from a model hub or marketplace for a task based on model metadata/model cards; Select the best model for a given task based on common metrics generated in experiments
  - 3.5 Select chunking strategy based on model &amp; retrieval evaluation; Select an embedding model context length based on source documents, expected queries, and optimization strategy
- Domain 4: Assembling and Deploying Applications
  - 4.1 Code a chain using a pyfunc model with pre- and post-processing; Code a simple chain according to requirements; Choose the basic elements needed to create a RAG application: model flavor, embedding model, retriever, dependencies, input examples, model signature; Register the model to Unity Catalog using MLflow
  - 4.2 Create and query a Vector Search index; Explain the key concepts and components of Mosaic AI Vector Search; Configure vector search for a particular solution based on number of embeddings, update frequency, latency, and cost requirements
  - 4.3 Control access to resources from model serving endpoints; Identify how to serve an LLM application that leverages Foundation Model APIs; Identify batch inference workloads and apply ai\_query() appropriately
  - 4.4 Configure a persistent datastore to store and retrieve intermediate memory or structured information; Integrate managed, external, and custom MCP servers based on a given application requirements; Develop an appropriate interactive user facing interface for an agent usage scenario (Apps, Slack, Teams, etc.)
  - 4.5 Apply CI/CD best practices such as updating a Vector Search index, promoting prompts across environments, and testing individual components of an agent; Apply prompt version control and manage prompt lifecycle
- Domain 5: Governance
  - 5.1 Use masking techniques as guard rails to meet a performance objective; Select guardrail techniques to protect against malicious user inputs to a Gen AI application
  - 5.2 Use legal/licensing requirements for data sources to avoid legal risk; Recommend an alternative for problematic text mitigation in a data source feeding a GenAI application
- Domain 6: Evaluation and Monitoring
  - 6.1 Select an LLM choice (size and architecture) based on a set of quantitative evaluation metrics; Select key metrics to monitor for a specific LLM deployment scenario; Use Databricks features to control LLM costs
  - 6.2 Evaluate agent performance using MLflow scoring and tracing; Identify evaluation judges that require ground truth; Use Databricks custom Scorers for evaluating agents and LLMs; Incorporate SME feedback to improve agent performance
  - 6.3 Use inference logging to assess deployed RAG application performance; Use inference tables and Agent Monitoring to track a live LLM endpoint; Use AI Gateway (Inference Tables, Usage Tables, and rate limiting) to track an LLM or agent deployed via Agent Framework

## Study resources

### Practice exams

- [Full-length practice exam](https://bytepatterns.com/certifications/generative-ai-engineer-associate-databricks/exam/practice-00?utm_source=github&utm_medium=exam-facts), BytePatterns (free) (by the maintainers of this list). 60 questions.
- [Sample questions with explanations](https://github.com/bytepatterns/practice-questions/blob/main/questions/databricks/generative-ai-engineer-associate-databricks.md), BytePatterns (free) (by the maintainers of this list).

### Community lists

We link to these maintained lists instead of duplicating them: [Awesome Databricks](https://github.com/jrlasak/awesome-databricks).
