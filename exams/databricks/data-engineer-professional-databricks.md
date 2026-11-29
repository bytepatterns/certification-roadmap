# Databricks Certified Data Engineer Professional

Facts checked against the official pages on 2026-11-01. Fees and passing scores change; confirm on the official pages before you book.

| Fact | Value |
| --- | --- |
| Exam code | not published |
| Level | Professional |
| Questions | 60 scored |
| Duration | 120 minutes |
| Passing score | not published |
| Fee (USD) | 200 |
| Question types | Multiple choice and multiple response |
| Checked | 2026-11-01 |

"not published": the official pages do not state this fact.

## Official pages

- [Certification page](https://www.databricks.com/learn/certification/data-engineer-professional)
- [Exam guide](https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Engineer-Professional-Exam-Guide-9-Oct-2026.pdf)

## Suggested order

- Before this: [Databricks Certified Data Engineer Associate](../databricks/data-engineer-associate-databricks.md)
- After this: none

This is a suggested order by the maintainers of this list, not the vendor's. See [ROADMAP.md](../../ROADMAP.md#databricks).

## Exam domains

| Domain | Name | Weight |
| --- | --- | --- |
| 1 | Developing Code for Data Processing using Python and SQL | 23% |
| 2 | Data Ingestion &amp; Acquisition | 12% |
| 3 | Data Manipulation | 12% |
| 4 | Monitoring and Alerting | 10% |
| 5 | Cost &amp; Performance Optimization | 15% |
| 6 | Ensuring Data Security and Compliance | 8% |
| 7 | Data Governance | 5% |
| 8 | Debugging and Deploying | 10% |
| 9 | Data Modeling | 5% |

### Task statements

- Domain 1: Developing Code for Data Processing using Python and SQL
  - 1.1 Implement scalable Python project structures for Declarative Automation Bundles (formerly Databricks Asset Bundles / DABs) to support modular development and CI/CD integration.
  - 1.2 Apply troubleshooting techniques to dependency conflicts and installation failures for external libraries (PyPI, local wheels, source archives) across serverless, pipeline, and bundle-deployed environments.
  - 1.3 Develop User-Defined Functions (UDFs) using Pandas, Python, and SQL, including Unity Catalog functions for the given constraints.
  - 1.4 Create production-ready data pipelines for streaming data using Lakeflow Pipelines and Auto Loader.
  - 1.5 Create and automate ETL workloads using Lakeflow Jobs via the UI, API, and CLI.
  - 1.6 Choose between a streaming table and a materialized view for a given latency, cost, and refresh requirement.
  - 1.7 Implement CDC pipelines using AUTO CDC APIs (formerly APPLY CHANGES) in Lakeflow Pipelines, including SCD Type 1 and Type 2 via stored\_as\_scd\_type.
  - 1.8 Choose between Spark Structured Streaming and Apache Spark™ Declarative Pipelines for scalable ETL given operational constraints.
  - 1.9 Create Lakeflow Jobs that use control-flow operators such as If/Else conditions and For Each loops.
  - 1.10 Choose appropriate compute and configuration for environments and dependencies — including serverless compute (serverless environments, dependency management, performance mode), high-memory notebook tasks, and auto-optimization settings (e.g., disallowing retries).
  - 1.11 Develop unit and integration tests using assertDataFrameEqual, assertSchemaEqual, DataFrame.transform, and testing frameworks to ensure code correctness.
  - 1.12 Apply Structured Streaming stateful-processing semantics, including watermarks, output modes, foreachBatch, and checkpoints for fault-tolerant exactly-once state recovery.
- Domain 2: Data Ingestion &amp; Acquisition
  - 2.1 Develop data ingestion pipelines to ingest a variety of data formats, including Delta Lake, Parquet, JSON, Iceberg, CSV, and Binary from diverse sources such as message buses (Kafka, Kinesis, Pub/Sub) and cloud storage.
  - 2.2 Configure incremental CDC pipelines using Lakeflow Pipelines with Delta or Iceberg as the target table format.
  - 2.3 Configure CDC ingestion pipelines from relational database sources, including SQL Server, MySQL, and PostgreSQL, using Lakeflow Connect.
  - 2.4 Implement OpenSharing (D2D and Databricks-to-Open) and Clean Rooms for privacy-preserving collaboration.
  - 2.5 Configure Lakehouse Federation with governance across supported source systems, applying UC permissions and connection-level credentials.
- Domain 3: Data Manipulation
  - 3.1 Apply advanced data transformations, including window functions, joins, and aggregations, using Spark SQL and PySpark to process large datasets.
  - 3.2 Develop a model and query semi-structured data using the VARIANT data type and related functions (e.g., parse\_json, variant\_get).
  - 3.3 Apply AI functions, including ai\_query, to perform model inference within data pipelines for enrichment and classification tasks.
  - 3.4 Implement data quality expectations in Lakeflow Pipelines to quarantine, drop, or fail on bad records.
- Domain 4: Monitoring and Alerting
  - 4.1 Use Databricks system tables (billing, compute, access, lakeflow) for cost analysis, auditing, and workload monitoring.
  - 4.2 Use Databricks REST APIs / CLI and SDK for monitoring and analyzing jobs and pipelines.
  - 4.3 Use Pipeline event logs to monitor pipeline health and data quality.
  - 4.4 Use Databricks Lakehouse alerts to monitor governed business metrics, data quality and anomaly signals, usage and cost, SQL warehouse/query health, audit and security events, AI agent quality, and Lakeflow Job branching.
  - 4.5 Use Lakeflow Jobs UI and Jobs API to monitor job status and performance metrics.
- Domain 5: Cost &amp; Performance Optimization
  - 5.1 Explain how Unity Catalog managed tables, Predictive Optimization, and Liquid Clustering reduce operational and maintenance overhead for a given workload.
  - 5.2 Choose the appropriate Delta optimization technique (deletion vectors, Liquid Clustering, CLUSTER BY AUTO) for a given table access pattern.
  - 5.3 Understand how caching (Delta cache) improves query performance for repeated reads of the same data.
  - 5.4 Apply Change Data Feed (CDF) to expose row-level changes (updates/deletes) for efficient incremental downstream processing.
  - 5.5 Use the query profile to identify performance bottlenecks, such as data-skipping inefficiencies, join strategies, and shuffle operations.
  - 5.6 Compare Liquid Clustering vs partitioning/ZORDER for a given table size and query pattern.
- Domain 6: Ensuring Data Security and Compliance
  - 6.1 Apply least-privilege access control lists (ACLs) to secure Unity Catalog securable objects and workspace resources.
  - 6.2 Apply attribute-based access control (ABAC) policies with governed tags to enforce row filters and column masks at scale.
  - 6.3 Apply anonymization and pseudonymization methods — such as hashing, tokenization, suppression, and generalization — to confidential data (e.g., using column masks and related Unity Catalog features).
  - 6.4 Implement a compliant data pipeline that enforces PII detection and masking controls across batch and streaming workloads using Unity Catalog features.
  - 6.5 Implement a data purging strategy that satisfies data retention and deletion policies (e.g., GDPR right-to-erasure, GDPR right-to-be-forgotten deletion) using Delta Lake and Unity Catalog features.
- Domain 7: Data Governance
  - 7.1 Demonstrate understanding of Unity Catalog tags and comments as mechanisms for adding metadata to securable objects to improve data discoverability.
  - 7.2 Demonstrate understanding of the Unity Catalog permission inheritance model as a mechanism for managing access control across catalogs, schemas, and objects.
- Domain 8: Debugging and Deploying
  - 8.1 Identify pertinent diagnostic information using Spark UI, cluster logs, system tables, and query profiles to troubleshoot errors.
  - 8.2 Analyze the errors and remediate the failed job runs with job repairs and parameter overrides.
  - 8.3 Deploy Databricks resources using Declarative Automation Bundles (formerly Databricks Asset Bundles).
  - 8.4 Configure Git-based CI/CD workflows using Databricks Git folders (formerly Repos) to deploy notebooks and code.
- Domain 9: Data Modeling
  - 9.1 Design scalable Delta/Iceberg table layouts for large data assets by mapping partitioning to data grain, aligning clustering to relationship access patterns, and maintaining balanced file sizes through compaction.
  - 9.2 Design dimensional models for analytical workloads, leveraging Materialized Views for pre-computed aggregation and Unity Catalog Metric Views for governed, reusable metric definitions, to ensure efficient querying and aggregation.

## Study resources

### Practice exams

- [Full-length practice exam](https://bytepatterns.com/certifications/data-engineer-professional-databricks/exam/practice-00?utm_source=github&utm_medium=exam-facts), BytePatterns (free) (by the maintainers of this list). 60 questions.
- [Sample questions with explanations](https://github.com/bytepatterns/practice-questions/blob/main/questions/databricks/data-engineer-professional-databricks.md), BytePatterns (free) (by the maintainers of this list).

### Community lists

We link to these maintained lists instead of duplicating them: [Awesome Databricks](https://github.com/jrlasak/awesome-databricks).
