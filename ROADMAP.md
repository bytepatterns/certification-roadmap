# Suggested study order

The order and the arrows below are a suggestion by the maintainers of this list. Vendors do not set them. An arrow from one exam to another means the second is easier after any one of the exams that point to it; it is not a vendor requirement. Some certifications do have a prerequisite set by the vendor; the official certification page states it.

Each diagram is followed by the same exams as a numbered list, for viewers that do not render Mermaid.

## AWS

```mermaid
flowchart LR
  cloud_practitioner["CLF-C02"]
  ai_practitioner["AIF-C01"]
  solutions_architect_associate["SAA-C03"]
  developer_associate["DVA-C03"]
  cloudops_engineer_associate["SOA-C03"]
  data_engineer_associate["DEA-C01"]
  machine_learning_engineer_associate["MLA-C02"]
  solutions_architect_professional["SAP-C03"]
  devops_engineer_professional["DOP-C02"]
  generative_ai_developer_professional["AIP-C01"]
  security_specialty["SCS-C03"]
  ai_business_strategist["AIB-C01"]
  advanced_networking_specialty["ANS-C01"]
  cloud_practitioner --> ai_practitioner
  cloud_practitioner --> solutions_architect_associate
  solutions_architect_associate --> developer_associate
  solutions_architect_associate --> cloudops_engineer_associate
  solutions_architect_associate --> data_engineer_associate
  solutions_architect_associate --> machine_learning_engineer_associate
  ai_practitioner --> machine_learning_engineer_associate
  solutions_architect_associate --> solutions_architect_professional
  developer_associate --> devops_engineer_professional
  cloudops_engineer_associate --> devops_engineer_professional
  machine_learning_engineer_associate --> generative_ai_developer_professional
  developer_associate --> generative_ai_developer_professional
  solutions_architect_associate --> security_specialty
  cloudops_engineer_associate --> security_specialty
  cloud_practitioner --> ai_business_strategist
  ai_practitioner --> ai_business_strategist
  solutions_architect_associate --> advanced_networking_specialty
```

1. [AWS Certified Cloud Practitioner](exams/aws/cloud-practitioner.md) (CLF-C02). Suggested after: none.
2. [AWS Certified AI Practitioner](exams/aws/ai-practitioner.md) (AIF-C01). Suggested after: [AWS Certified Cloud Practitioner](exams/aws/cloud-practitioner.md).
3. [AWS Certified Solutions Architect - Associate](exams/aws/solutions-architect-associate.md) (SAA-C03). Suggested after: [AWS Certified Cloud Practitioner](exams/aws/cloud-practitioner.md).
4. [AWS Certified Developer - Associate](exams/aws/developer-associate.md) (DVA-C03). Suggested after: [AWS Certified Solutions Architect - Associate](exams/aws/solutions-architect-associate.md).
5. [AWS Certified CloudOps Engineer - Associate](exams/aws/cloudops-engineer-associate.md) (SOA-C03). Suggested after: [AWS Certified Solutions Architect - Associate](exams/aws/solutions-architect-associate.md).
6. [AWS Certified Data Engineer - Associate](exams/aws/data-engineer-associate.md) (DEA-C01). Suggested after: [AWS Certified Solutions Architect - Associate](exams/aws/solutions-architect-associate.md).
7. [AWS Certified Machine Learning Engineer - Associate](exams/aws/machine-learning-engineer-associate.md) (MLA-C02, beta). Suggested after: [AWS Certified Solutions Architect - Associate](exams/aws/solutions-architect-associate.md) or [AWS Certified AI Practitioner](exams/aws/ai-practitioner.md).
8. [AWS Certified Solutions Architect - Professional](exams/aws/solutions-architect-professional.md) (SAP-C03). Suggested after: [AWS Certified Solutions Architect - Associate](exams/aws/solutions-architect-associate.md).
9. [AWS Certified DevOps Engineer - Professional](exams/aws/devops-engineer-professional.md) (DOP-C02). Suggested after: [AWS Certified Developer - Associate](exams/aws/developer-associate.md) or [AWS Certified CloudOps Engineer - Associate](exams/aws/cloudops-engineer-associate.md).
10. [AWS Certified Generative AI Developer - Professional](exams/aws/generative-ai-developer-professional.md) (AIP-C01). Suggested after: [AWS Certified Machine Learning Engineer - Associate](exams/aws/machine-learning-engineer-associate.md) or [AWS Certified Developer - Associate](exams/aws/developer-associate.md).
11. [AWS Certified Security - Specialty](exams/aws/security-specialty.md) (SCS-C03). Suggested after: [AWS Certified Solutions Architect - Associate](exams/aws/solutions-architect-associate.md) or [AWS Certified CloudOps Engineer - Associate](exams/aws/cloudops-engineer-associate.md).
12. [AWS Certified AI Business Strategist](exams/aws/ai-business-strategist.md) (AIB-C01, beta). Suggested after: [AWS Certified Cloud Practitioner](exams/aws/cloud-practitioner.md) or [AWS Certified AI Practitioner](exams/aws/ai-practitioner.md).
13. [AWS Certified Advanced Networking - Specialty](exams/aws/advanced-networking-specialty.md) (ANS-C01, retiring, last day 2026-12-31). Suggested after: [AWS Certified Solutions Architect - Associate](exams/aws/solutions-architect-associate.md).

## Microsoft

```mermaid
flowchart LR
  azure_fundamentals["AZ-900"]
  azure_ai_fundamentals["AI-901"]
  azure_ai_apps_and_agents_developer["AI-103"]
  azure_administrator_associate["AZ-104"]
  azure_solutions_architect_expert["AZ-305"]
  azure_ai_cloud_developer_associate["AI-200"]
  azure_devops_engineer_expert["AZ-400"]
  security_operations_analyst_associate["SC-200"]
  cybersecurity_architect_expert["SC-100"]
  identity_and_access_administrator_associate["SC-300"]
  security_compliance_and_identity_fundamentals["SC-900"]
  fabric_data_engineer_associate["DP-700"]
  power_bi_data_analyst_associate["PL-300"]
  cloud_and_ai_security_engineer_associate["SC-500"]
  mlops_engineer_associate["AI-300"]
  fabric_analytics_engineer_associate["DP-600"]
  information_security_administrator_associate["SC-401"]
  azure_network_engineer_associate["AZ-700"]
  azure_ai_fundamentals --> azure_ai_apps_and_agents_developer
  azure_fundamentals --> azure_administrator_associate
  azure_administrator_associate --> azure_solutions_architect_expert
  azure_fundamentals --> azure_ai_cloud_developer_associate
  azure_ai_fundamentals --> azure_ai_cloud_developer_associate
  azure_administrator_associate --> azure_devops_engineer_expert
  azure_fundamentals --> security_operations_analyst_associate
  security_operations_analyst_associate --> cybersecurity_architect_expert
  azure_fundamentals --> identity_and_access_administrator_associate
  azure_fundamentals --> fabric_data_engineer_associate
  azure_fundamentals --> power_bi_data_analyst_associate
  azure_fundamentals --> cloud_and_ai_security_engineer_associate
  azure_ai_fundamentals --> mlops_engineer_associate
  azure_fundamentals --> fabric_analytics_engineer_associate
  security_compliance_and_identity_fundamentals --> information_security_administrator_associate
  azure_administrator_associate --> azure_network_engineer_associate
```

1. [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md) (AZ-900). Suggested after: none.
2. [Microsoft Certified: Azure AI Fundamentals](exams/microsoft/azure-ai-fundamentals.md) (AI-901). Suggested after: none.
3. [Microsoft Certified: Azure AI Apps and Agents Developer Associate](exams/microsoft/azure-ai-apps-and-agents-developer.md) (AI-103). Suggested after: [Microsoft Certified: Azure AI Fundamentals](exams/microsoft/azure-ai-fundamentals.md).
4. [Microsoft Certified: Azure Administrator Associate](exams/microsoft/azure-administrator-associate.md) (AZ-104). Suggested after: [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md).
5. [Microsoft Certified: Azure Solutions Architect Expert](exams/microsoft/azure-solutions-architect-expert.md) (AZ-305). Suggested after: [Microsoft Certified: Azure Administrator Associate](exams/microsoft/azure-administrator-associate.md).
6. [Microsoft Certified: Azure AI Cloud Developer Associate](exams/microsoft/azure-ai-cloud-developer-associate.md) (AI-200). Suggested after: [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md) or [Microsoft Certified: Azure AI Fundamentals](exams/microsoft/azure-ai-fundamentals.md).
7. [Microsoft Certified: DevOps Engineer Expert](exams/microsoft/azure-devops-engineer-expert.md) (AZ-400, retiring, last day 2027-01-31). Suggested after: [Microsoft Certified: Azure Administrator Associate](exams/microsoft/azure-administrator-associate.md).
8. [Microsoft Certified: Security Operations Analyst Associate](exams/microsoft/security-operations-analyst-associate.md) (SC-200). Suggested after: [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md).
9. [Microsoft Certified: Cybersecurity Architect Expert](exams/microsoft/cybersecurity-architect-expert.md) (SC-100). Suggested after: [Microsoft Certified: Security Operations Analyst Associate](exams/microsoft/security-operations-analyst-associate.md).
10. [Microsoft Certified: Identity and Access Administrator Associate](exams/microsoft/identity-and-access-administrator-associate.md) (SC-300). Suggested after: [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md).
11. [Microsoft Certified: Security, Compliance, and Identity Fundamentals](exams/microsoft/security-compliance-and-identity-fundamentals.md) (SC-900). Suggested after: none.
12. [Microsoft Certified: Fabric Data Engineer Associate](exams/microsoft/fabric-data-engineer-associate.md) (DP-700). Suggested after: [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md).
13. [Microsoft Certified: Power BI Data Analyst Associate](exams/microsoft/power-bi-data-analyst-associate.md) (PL-300). Suggested after: [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md).
14. [Microsoft Certified: Cloud and AI Security Engineer Associate](exams/microsoft/cloud-and-ai-security-engineer-associate.md) (SC-500). Suggested after: [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md).
15. [Microsoft Certified: Machine Learning Operations Engineer Associate](exams/microsoft/mlops-engineer-associate.md) (AI-300). Suggested after: [Microsoft Certified: Azure AI Fundamentals](exams/microsoft/azure-ai-fundamentals.md).
16. [Microsoft Certified: Fabric Analytics Engineer Associate](exams/microsoft/fabric-analytics-engineer-associate.md) (DP-600). Suggested after: [Microsoft Certified: Azure Fundamentals](exams/microsoft/azure-fundamentals.md).
17. [Microsoft Certified: Information Security Administrator Associate](exams/microsoft/information-security-administrator-associate.md) (SC-401). Suggested after: [Microsoft Certified: Security, Compliance, and Identity Fundamentals](exams/microsoft/security-compliance-and-identity-fundamentals.md).
18. [Microsoft Certified: Azure Network Engineer Associate](exams/microsoft/azure-network-engineer-associate.md) (AZ-700). Suggested after: [Microsoft Certified: Azure Administrator Associate](exams/microsoft/azure-administrator-associate.md).

## Google Cloud

```mermaid
flowchart LR
  generative_ai_leader["Generative AI Leader"]
  associate_cloud_engineer["Associate Cloud Engineer"]
  professional_cloud_architect["Professional Cloud Architect"]
  professional_data_engineer["Professional Data Engineer"]
  professional_cloud_security_engineer["Professional Cloud Security Engineer"]
  professional_machine_learning_engineer["Professional ML Engineer"]
  professional_cloud_devops_engineer["Professional Cloud DevOps Engineer"]
  associate_data_practitioner["Associate Data Practitioner"]
  professional_cloud_network_engineer["Professional Cloud Network Engineer"]
  professional_cloud_developer["Professional Cloud Developer"]
  associate_cloud_engineer --> professional_cloud_architect
  associate_cloud_engineer --> professional_data_engineer
  associate_cloud_engineer --> professional_cloud_security_engineer
  associate_cloud_engineer --> professional_machine_learning_engineer
  associate_cloud_engineer --> professional_cloud_devops_engineer
  associate_cloud_engineer --> professional_cloud_network_engineer
  associate_cloud_engineer --> professional_cloud_developer
```

1. [Google Cloud Certified Generative AI Leader](exams/google/generative-ai-leader.md). Suggested after: none.
2. [Google Cloud Certified Associate Cloud Engineer](exams/google/associate-cloud-engineer.md). Suggested after: none.
3. [Google Cloud Certified Professional Cloud Architect](exams/google/professional-cloud-architect.md). Suggested after: [Google Cloud Certified Associate Cloud Engineer](exams/google/associate-cloud-engineer.md).
4. [Google Cloud Certified Professional Data Engineer](exams/google/professional-data-engineer.md). Suggested after: [Google Cloud Certified Associate Cloud Engineer](exams/google/associate-cloud-engineer.md).
5. [Google Cloud Certified Professional Cloud Security Engineer](exams/google/professional-cloud-security-engineer.md). Suggested after: [Google Cloud Certified Associate Cloud Engineer](exams/google/associate-cloud-engineer.md).
6. [Google Cloud Certified Professional Machine Learning Engineer](exams/google/professional-machine-learning-engineer.md). Suggested after: [Google Cloud Certified Associate Cloud Engineer](exams/google/associate-cloud-engineer.md).
7. [Google Cloud Certified Professional Cloud DevOps Engineer](exams/google/professional-cloud-devops-engineer.md). Suggested after: [Google Cloud Certified Associate Cloud Engineer](exams/google/associate-cloud-engineer.md).
8. [Google Cloud Certified Associate Data Practitioner](exams/google/associate-data-practitioner.md). Suggested after: none.
9. [Google Cloud Certified Professional Cloud Network Engineer](exams/google/professional-cloud-network-engineer.md). Suggested after: [Google Cloud Certified Associate Cloud Engineer](exams/google/associate-cloud-engineer.md).
10. [Google Cloud Certified Professional Cloud Developer](exams/google/professional-cloud-developer.md). Suggested after: [Google Cloud Certified Associate Cloud Engineer](exams/google/associate-cloud-engineer.md).

## Databricks

```mermaid
flowchart LR
  data_engineer_associate_databricks["Data Engineer Associate"]
  data_engineer_professional_databricks["Data Engineer Professional"]
  generative_ai_engineer_associate_databricks["Generative AI Engineer Associate"]
  machine_learning_associate_databricks["Machine Learning Associate"]
  data_analyst_associate_databricks["Data Analyst Associate"]
  apache_spark_developer_associate_databricks["Associate Developer for Apache Spark"]
  data_engineer_associate_databricks --> data_engineer_professional_databricks
  data_engineer_associate_databricks --> generative_ai_engineer_associate_databricks
```

1. [Databricks Certified Data Engineer Associate](exams/databricks/data-engineer-associate-databricks.md). Suggested after: none.
2. [Databricks Certified Data Engineer Professional](exams/databricks/data-engineer-professional-databricks.md). Suggested after: [Databricks Certified Data Engineer Associate](exams/databricks/data-engineer-associate-databricks.md).
3. [Databricks Certified Generative AI Engineer Associate](exams/databricks/generative-ai-engineer-associate-databricks.md). Suggested after: [Databricks Certified Data Engineer Associate](exams/databricks/data-engineer-associate-databricks.md).
4. [Databricks Certified Machine Learning Associate](exams/databricks/machine-learning-associate-databricks.md). Suggested after: none.
5. [Databricks Certified Data Analyst Associate](exams/databricks/data-analyst-associate-databricks.md). Suggested after: none.
6. [Databricks Certified Associate Developer for Apache Spark](exams/databricks/apache-spark-developer-associate-databricks.md). Suggested after: none.

## HashiCorp

```mermaid
flowchart LR
  terraform_associate["Terraform Associate (004)"]
  terraform_infrastructure_engineer_professional["Terraform Infrastructure Engineer Professional (002)"]
  vault_associate["Vault Associate (003)"]
  cloud_practitioner["AWS CLF-C02"]
  cloud_practitioner --> terraform_associate
  terraform_associate --> terraform_infrastructure_engineer_professional
  style cloud_practitioner stroke-dasharray: 5 5
```

Dashed boxes are exams of another vendor.

1. [HashiCorp Certified: Terraform Associate](exams/hashicorp/terraform-associate.md) (004). Suggested after: [AWS Certified Cloud Practitioner](exams/aws/cloud-practitioner.md).
2. [HashiCorp Certified: Terraform Infrastructure Engineer Professional](exams/hashicorp/terraform-infrastructure-engineer-professional.md) (002). Suggested after: [HashiCorp Certified: Terraform Associate](exams/hashicorp/terraform-associate.md).
3. [HashiCorp Certified: Vault Associate](exams/hashicorp/vault-associate.md) (003). Suggested after: none.

## CNCF / Linux Foundation

```mermaid
flowchart LR
  kubernetes_cloud_native_associate["KCNA"]
  kubernetes_cloud_native_security_associate["KCSA"]
  kubernetes_cloud_native_associate --> kubernetes_cloud_native_security_associate
```

1. [Kubernetes and Cloud Native Associate](exams/cncf/kubernetes-cloud-native-associate.md) (KCNA). Suggested after: none.
2. [Kubernetes and Cloud Native Security Associate](exams/cncf/kubernetes-cloud-native-security-associate.md) (KCSA). Suggested after: [Kubernetes and Cloud Native Associate](exams/cncf/kubernetes-cloud-native-associate.md).

## GitHub

```mermaid
flowchart LR
  github_foundations["GH-900"]
  github_copilot["GH-300"]
  agentic_ai_developer["GH-600"]
  github_advanced_security["GH-500"]
  github_actions["GH-200"]
  github_administration["GH-100"]
  github_foundations --> github_copilot
  github_copilot --> agentic_ai_developer
  github_copilot --> github_advanced_security
  github_foundations --> github_actions
  github_foundations --> github_administration
```

1. [GitHub Certified: GitHub Foundations](exams/github/github-foundations.md) (GH-900). Suggested after: none.
2. [GitHub Certified: GitHub Copilot](exams/github/github-copilot.md) (GH-300). Suggested after: [GitHub Certified: GitHub Foundations](exams/github/github-foundations.md).
3. [GitHub Certified: Agentic AI Developer](exams/github/agentic-ai-developer.md) (GH-600). Suggested after: [GitHub Certified: GitHub Copilot](exams/github/github-copilot.md).
4. [GitHub Certified: GitHub Advanced Security](exams/github/github-advanced-security.md) (GH-500). Suggested after: [GitHub Certified: GitHub Copilot](exams/github/github-copilot.md).
5. [GitHub Certified: GitHub Actions](exams/github/github-actions.md) (GH-200). Suggested after: [GitHub Certified: GitHub Foundations](exams/github/github-foundations.md).
6. [GitHub Certified: GitHub Administration](exams/github/github-administration.md) (GH-100). Suggested after: [GitHub Certified: GitHub Foundations](exams/github/github-foundations.md).

## Anthropic

```mermaid
flowchart LR
  claude_certified_architect_foundations["CCAR-F"]
  claude_certified_developer_foundations["CCDV-F"]
  claude_certified_architect_professional["CCAR-P"]
  ai_practitioner["AWS AIF-C01"]
  ai_practitioner --> claude_certified_architect_foundations
  ai_practitioner --> claude_certified_developer_foundations
  claude_certified_architect_foundations --> claude_certified_architect_professional
  style ai_practitioner stroke-dasharray: 5 5
```

Dashed boxes are exams of another vendor.

1. [Claude Certified Architect – Foundations](exams/anthropic/claude-certified-architect-foundations.md) (CCAR-F). Suggested after: [AWS Certified AI Practitioner](exams/aws/ai-practitioner.md).
2. [Claude Certified Developer – Foundations](exams/anthropic/claude-certified-developer-foundations.md) (CCDV-F). Suggested after: [AWS Certified AI Practitioner](exams/aws/ai-practitioner.md).
3. [Claude Certified Architect – Professional](exams/anthropic/claude-certified-architect-professional.md) (CCAR-P). Suggested after: [Claude Certified Architect – Foundations](exams/anthropic/claude-certified-architect-foundations.md).
