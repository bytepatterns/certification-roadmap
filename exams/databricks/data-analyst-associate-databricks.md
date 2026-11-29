# Databricks Certified Data Analyst Associate

Facts checked against the official pages on 2026-11-12. Fees and passing scores change; confirm on the official pages before you book.

| Fact | Value |
| --- | --- |
| Exam code | not published |
| Level | Associate |
| Questions | 45 scored |
| Duration | 90 minutes |
| Passing score | not published |
| Fee (USD) | 200 |
| Question types | Multiple choice |
| Checked | 2026-11-12 |

"not published": the official pages do not state this fact.

## Official pages

- [Certification page](https://www.databricks.com/learn/certification/data-analyst-associate)
- [Exam guide](https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Data-Analyst-Associate-Exam-Guide-August-2026.pdf)

## Suggested order

- Before this: none
- After this: none

This is a suggested order by the maintainers of this list, not the vendor's. See [ROADMAP.md](../../ROADMAP.md#databricks).

## Exam domains

| Domain | Name | Weight |
| --- | --- | --- |
| 1 | Understanding of Databricks Data Intelligence Platform (Lakehouse Platform) | 11% |
| 2 | Managing Data | 8% |
| 3 | Importing Data | 5% |
| 4 | Executing queries using Databricks SQL and Databricks SQL Warehouses | 20% |
| 5 | Analyzing Queries | 15% |
| 6 | Working with Dashboards and Visualizations in Databricks | 16% |
| 7 | Developing, Sharing, and Maintaining AI/BI Genie Agents (Genie Spaces) | 12% |
| 8 | Data Modeling with Databricks SQL | 5% |
| 9 | Securing Data | 8% |

### Task statements

- Domain 1: Understanding of Databricks Data Intelligence Platform (Lakehouse Platform)
  - 1.1 Describe the core components of the Databricks Data Intelligence Platform (Lakehouse Platform), including Mosaic AI, Lakeflow Declarative Pipelines (DeltaLive tables), Lakeflow Jobs, Data Intelligence Engine, Delta Lake, Lakebase, Unity Catalog, and Databricks SQL; Describe the role and features of Databricks Marketplace
  - 1.2 Understand catalogs, schemas, managed and external tables, access controls, views, certified tables, metric views, and lineage within the Catalog Explorer interface
- Domain 2: Managing Data
  - 2.1 Use Unity Catalog to discover, query, and manage certified datasets; Use the Catalog Explorer to tag a data asset with governed tags and view its lineage, including external lineage
  - 2.2 Perform data cleaning on Unity Catalog Tables in SQL, including removing invalid data or handling missing values
- Domain 3: Importing Data
  - 3.1 Explain the approaches for bringing data into Databricks, covering ingestion from S3, data sharing with external systems via Delta Sharing, API-driven data intake, Auto Loader, Lakeflow Connect managed connectors, and Marketplace; Use the Databricks Workspace UI to upload a data file to the platform
- Domain 4: Executing queries using Databricks SQL and Databricks SQL Warehouses
  - 4.1 Utilize Genie Code (Databricks Assistant) within a Notebook or SQL Editor to facilitate query writing and debugging; Explain the role a SQL Warehouse plays in query execution
  - 4.2 Querying cross-system analytics by joining data from a Delta table and a federated data source; Create a materialized view, including knowing when to use Streaming Tables and Materialized Views, and differentiate between dynamic and materialized views
  - 4.3 Perform aggregate operations such as count, approximate count distinct, mean, and summary statistics; Write queries to combine tables using various join operations (inner, left, right, and so on) with single or multiple keys, as well as set operations like union and union all, including the differences between the joins (inner, left, right, and so on); Perform sorting and filtering operations on a table
  - 4.4 Create managed tables and external tables, including creating tables by joining data from multiple sources (e.g., CSV, Parquet, Delta tables) to create unified datasets, including Unity Catalog; Use Delta Lake's time travel to access and query historical data versions
- Domain 5: Analyzing Queries
  - 5.1 Understand the Features, Benefits, and Supported Workloads of Photon; Identify poorly performing queries in the Databricks Intelligence platform, such as Query Insights, Query Profiler log, etc
  - 5.2 Utilize Delta Lake to audit and view history, validate results, and compare historical results or trends; Utilize query history and caching to reduce development time and query latency
  - 5.3 Analyze table access patterns and query workloads to determine when to leverage Predictive Optimization and Automatic Liquid Clustering to optimize table performance; Fix a query to achieve the desired results
- Domain 6: Working with Dashboards and Visualizations in Databricks
  - 6.1 Build dashboards using AI/BI Dashboards, including multi-tabs/page layouts, multiple data sources/datasets, and widgets (visualizations, text, images); Create visualizations in notebooks and the SQL editor; Identify the effective visualization type to communicate insights clearly
  - 6.2 Work with parameters in SQL queries and dashboards, including defining, configuring, and testing parameters; Configure permissions through the UI to share dashboards with workspace users/groups, external users through shareable links, and embed dashboards in external apps
  - 6.3 Schedule an automatic dashboard refresh; Configure an alert with a desired threshold and destination
- Domain 7: Developing, Sharing, and Maintaining AI/BI Genie Agents (Genie Spaces)
  - 7.1 Describe the purpose, key features, and components of AI/BI Genie Agents (Genie spaces); Create Genie Agents (Genie spaces) by defining reasonable sample questions and domain-specific instructions, choosing SQL warehouses, curating Unity Catalog datasets (tables, views...), and vetting queries as Trusted Assets
  - 7.2 Assign permissions via the UI and distribute Genie Agents (Genie spaces) using embedded links, external app integrations, and channel apps; Optimize AI/BI Genie Agents (Genie spaces) by tracking user questions, response accuracy, and feedback; updating instructions and trusted assets based on stakeholder input; validating accuracy with benchmarks; refreshing Unity Catalog metadata
- Domain 8: Data Modeling with Databricks SQL
  - 8.1 Apply industry-standard data modeling techniques, such as star, snowflake, and data vault schemas, to analytical workloads; Understand how industry-standard models align with the Medallion Architecture
- Domain 9: Securing Data
  - 9.1 Use Unity Catalog roles and sharing settings to ensure workspace objects are secure; Understand how the 3-level namespace (Catalog / Schema / Tables or Volumes) works in the Unity Catalog
  - 9.2 Apply best practices for storage and management to ensure data security, including table ownership and PII protection

## Study resources

### Practice exams

- [Full-length practice exam](https://bytepatterns.com/certifications/data-analyst-associate-databricks/exam/practice-00?utm_source=github&utm_medium=exam-facts), BytePatterns (free) (by the maintainers of this list). 45 questions.
- [Sample questions with explanations](https://github.com/bytepatterns/practice-questions/blob/main/questions/databricks/data-analyst-associate-databricks.md), BytePatterns (free) (by the maintainers of this list).

### Community lists

We link to these maintained lists instead of duplicating them: [Awesome Databricks](https://github.com/jrlasak/awesome-databricks).
