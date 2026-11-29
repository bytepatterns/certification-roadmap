# Databricks Certified Machine Learning Associate

Facts checked against the official pages on 2026-11-11. Fees and passing scores change; confirm on the official pages before you book.

| Fact | Value |
| --- | --- |
| Exam code | not published |
| Level | Associate |
| Questions | 48 scored |
| Duration | 90 minutes |
| Passing score | not published |
| Fee (USD) | 200 |
| Question types | Multiple choice and multiple response |
| Checked | 2026-11-11 |

"not published": the official pages do not state this fact.

## Official pages

- [Certification page](https://www.databricks.com/learn/certification/machine-learning-associate)
- [Exam guide](https://www.databricks.com/sites/default/files/2026-10/Databricks-Certified-Machine-Learning-Associate-Exam-Guide-August-2026.pdf)

## Suggested order

- Before this: none
- After this: none

This is a suggested order by the maintainers of this list, not the vendor's. See [ROADMAP.md](../../ROADMAP.md#databricks).

## Exam domains

| Domain | Name | Weight |
| --- | --- | --- |
| 1 | Databricks Machine Learning | 38% |
| 2 | Data Processing | 19% |
| 3 | Model Development | 31% |
| 4 | Model Deployment | 12% |

### Task statements

- Domain 1: Databricks Machine Learning
  - 1.1 Identify the best practices of an MLOps strategy; Identify the advantages of using ML runtimes
  - 1.2 Identify how AutoML facilitates model/feature selection; Identify the advantages AutoML brings to the model development process
  - 1.3 Identify the benefits of creating feature store tables at the account level in Unity Catalog in Databricks vs at the workspace level; Create a feature store table in Unity Catalog; Write data to a feature store table; Train a model with features from a feature store table; Score a model using features from a feature store table; Describe the differences between online and offline feature tables
  - 1.4 Identify the best run using the MLflow Client API; Manually log metrics, artifacts, and models in an MLflow Run; Identify information available in the MLflow UI
  - 1.5 Register a model using the MLflow Client API in the Unity Catalog registry; Identify benefits of registering models in the Unity Catalog registry over the workspace registry; Identify scenarios where promoting code is preferred over promoting models and vice versa; Set or remove a tag for a model; Promote a challenger model to a champion model using aliases
- Domain 2: Data Processing
  - 2.1 Compute summary statistics on a Spark DataFrame using .summary() or dbutils data summaries; Remove outliers from a Spark DataFrame based on standard deviation or IQR; Create visualizations for categorical or continuous features; Compare two categorical or two continuous features using the appropriate method
  - 2.2 Compare and contrast imputing missing values with the mean or median or mode value; Impute missing values with the mode, mean, or median value; Use one-hot encoding for categorical features; Identify and explain the model types or data sets for which one-hot encoding is or is not appropriate; Identify scenarios where log scale transformation is appropriate
- Domain 3: Model Development
  - 3.1 Use ML foundations to select the appropriate algorithm for a given model scenario; Identify methods to mitigate data imbalance in training data; Compare estimators and transformers; Develop a training pipeline
  - 3.2 Use Hyperopt's fmin operation to tune a model's hyperparameters; Perform random or grid search or Bayesian search as a method for tuning hyperparameters; Parallelize single node models for hyperparameter tuning
  - 3.3 Describe the benefits and downsides of using cross-validation over a train-validation split; Perform cross-validation as a part of model fitting; Identify the number of models being trained in conjunction with a grid-search and cross-validation process
  - 3.4 Use common classification metrics: F1, Log Loss, ROC/AUC, etc; Use common regression metrics: RMSE, MAE, R-squared, etc; Choose the most appropriate metric for a given scenario objective; Identify the need to exponentiate log-transformed variables before calculating evaluation metrics or interpreting predictions; Assess the impact of model complexity and the bias variance tradeoff on model performance
- Domain 4: Model Deployment
  - 4.1 Identify the differences and advantages of model serving approaches: batch, realtime, and streaming; Use pandas to perform batch inference; Identify how streaming inference is performed with Delta Live Tables
  - 4.2 Deploy a custom model to a model endpoint; Deploy and query a model for realtime inference; Split data between endpoints for realtime interference

## Study resources

### Practice exams

- [Full-length practice exam](https://bytepatterns.com/certifications/machine-learning-associate-databricks/exam/practice-00?utm_source=github&utm_medium=exam-facts), BytePatterns (free) (by the maintainers of this list). 48 questions.
- [Sample questions with explanations](https://github.com/bytepatterns/practice-questions/blob/main/questions/databricks/machine-learning-associate-databricks.md), BytePatterns (free) (by the maintainers of this list).

### Community lists

We link to these maintained lists instead of duplicating them: [Awesome Databricks](https://github.com/jrlasak/awesome-databricks).
