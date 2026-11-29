# Databricks Certified Associate Developer for Apache Spark

Facts checked against the official pages on 2026-11-15. Fees and passing scores change; confirm on the official pages before you book.

| Fact | Value |
| --- | --- |
| Exam code | not published |
| Level | Associate |
| Questions | 45 scored |
| Duration | 90 minutes |
| Passing score | not published |
| Fee (USD) | 200 |
| Question types | Multiple choice |
| Checked | 2026-11-15 |

"not published": the official pages do not state this fact.

## Official pages

- [Certification page](https://www.databricks.com/learn/certification/apache-spark-developer-associate)
- [Exam guide](https://www.databricks.com/sites/default/files/2026-10/databricks-certified-associate-developer-apache-spark-exam-guide-august-2026.pdf)

## Suggested order

- Before this: none
- After this: none

This is a suggested order by the maintainers of this list, not the vendor's. See [ROADMAP.md](../../ROADMAP.md#databricks).

## Exam domains

| Domain | Name | Weight |
| --- | --- | --- |
| 1 | Apache Spark Architecture and Components | 20% |
| 2 | Using Spark SQL | 20% |
| 3 | Developing Apache Spark DataFrame/DataSet API Applications | 30% |
| 4 | Troubleshooting and Tuning Apache Spark DataFrame API Applications | 10% |
| 5 | Structured Streaming | 10% |
| 6 | Using Spark Connect to Deploy Applications | 5% |
| 7 | Using Pandas API on Spark | 5% |

### Task statements

- Domain 1: Apache Spark Architecture and Components
  - 1.1 Identify the advantages and challenges of implementing Spark; Identify the role of core components of Apache Spark™'s Architecture, including cluster, driver node, worker nodes/executors, CPU cores, and memory; Identify the features of the Apache Spark Modules, including Core, Spark SQL, DataFrames, Pandas API on Spark, Structured Streaming, and MLib
  - 1.2 Describe the architecture of Apache Spark™, including DataFrame and Dataset concepts, SparkSession lifecycle, caching, storage levels, and garbage collection
  - 1.3 Explain the Apache Spark™ Architecture execution hierarchy; Configure Spark partitioning in distributed data processing, including shuffles and partitions
  - 1.4 Describe the execution patterns of the Apache Spark™ engine, including actions, transformations, and lazy evaluation
- Domain 2: Using Spark SQL
  - 2.1 Utilize common data sources such as JDBC, files, etc., to efficiently read from and write to Spark DataFrames using Spark SQL, including overwriting and partitioning by column
  - 2.2 Execute SQL queries directly on files, including ORC Files, JSON Files, CSV Files, Text Files, and Delta Files, and understand the different save modes for outputting data in Spark SQL
  - 2.3 Save data to persistent tables while applying sorting and partitioning to optimize data retrieval; Register DataFrames as temporary views in Spark SQL, allowing them to be queried with SQL syntax
- Domain 3: Developing Apache Spark DataFrame/DataSet API Applications
  - 3.1 Manipulate columns, rows, and table structures by adding, dropping, splitting, renaming column names, applying filters, and exploding arrays
  - 3.2 Perform data deduplication and validation operations on DataFrames; Perform aggregate operations on DataFrames such as count, approximate count distinct, and mean, summary
  - 3.3 Manipulate and utilize Date data type, such as Unix epoch to date string, and extract date component
  - 3.4 Combine DataFrames with operations such as Inner join, left join, broadcast join, multiple keys, cross join, union, and union all; Describe the purpose and implementation of broadcast joins
  - 3.5 Manage input and output operations by writing, overwriting, and reading DataFrames with schemas; Perform operations on DataFrames such as sorting, iterating, printing schema, and conversion between DataFrame and sequence/list formats
  - 3.6 Create and invoke user-defined functions with or without stateful operators, including StateStores; Describe different types of variables in Spark, including broadcast variables and accumulators
- Domain 4: Troubleshooting and Tuning Apache Spark DataFrame API Applications
  - 4.1 Implement performance tuning strategies &amp; optimize cluster utilization, including partitioning, repartitioning, coalescing, identifying data skew, and reducing shuffling; Describe Adaptive Query Execution (AQE) and its benefits
  - 4.2 Perform logging and monitoring of Spark applications - publish, customize, and analyze Driver logs and Executor logs to diagnose out-of-memory errors, cluster underutilization, etc
- Domain 5: Structured Streaming
  - 5.1 Explain the Structured Streaming engine in Spark, including its functions, programming model, micro-batch processing, exactly-once semantics, and fault tolerance mechanisms; Create and write Streaming DataFrames and Streaming Datasets, including the basic output modes and output sinks
  - 5.2 Perform basic operations on Streaming DataFrames and Streaming Datasets, such as selection, projection, window and aggregation; Perform Streaming Deduplication in Structured Streaming, both with and without watermark usage
- Domain 6: Using Spark Connect to Deploy Applications
  - 6.1 Describe the features of Spark Connect; Describe the different deployment mode types (Client, Cluster, Local) in the Apache Spark™ environment
- Domain 7: Using Pandas API on Spark
  - 7.1 Explain the advantages of using Pandas API on Spark; Create and invoke Pandas UDF

## Study resources

### Practice exams

- [Full-length practice exam](https://bytepatterns.com/certifications/apache-spark-developer-associate-databricks/exam/practice-00?utm_source=github&utm_medium=exam-facts), BytePatterns (free) (by the maintainers of this list). 45 questions.
- [Sample questions with explanations](https://github.com/bytepatterns/practice-questions/blob/main/questions/databricks/apache-spark-developer-associate-databricks.md), BytePatterns (free) (by the maintainers of this list).

### Community lists

We link to these maintained lists instead of duplicating them: [Awesome Databricks](https://github.com/jrlasak/awesome-databricks).
