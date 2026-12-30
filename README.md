# Swastik Garg — Applied AI & ML Portfolio

A minimalist static web portfolio (`HTML`, `CSS`, `JavaScript`) showcasing **Swastik Garg's** end-to-end **PyTorch**, **Scikit-learn**, and **FastAPI** engineering projects—**Cadence** and **Sentinel ML**—built cleanly with zero heavy frameworks.

## Featured Systems

### 1. [Cadence — Chat Style Retrieval App](https://github.com/swastikgarg07-create/cadence-app)
- **Hybrid Style-RAG (`style_ml.py`):** Word `(1,2)` + Character `char_wb (3,5)` `TfidfVectorizer` cosine similarity paired with a 9-D cadence vector and balanced `LogisticRegression`.
- **Contrastive PyTorch Encoder (`pytorch_model.py`):** `StyleEncoderNet` (`137 -> 96 -> 32` L2-normalized embeddings) trained with `AdamW` and `CosineEmbeddingLoss`.
- **Zero-Retention PII & Benchmarks (`pii.py`, `eval_benchmark.py`):** In-memory PII redaction, Instagram/chat/screenshot parsing, and `~80%` style match on chat-based evaluation (~58/73).
- **Live Demo:** [`ubiquitous-torte-fda4a4.netlify.app`](https://ubiquitous-torte-fda4a4.netlify.app/)

### 2. [Sentinel — Fraud & Account Anomaly Studio](https://github.com/swastikgarg07-create/sentinel-ml)
- **Multi-Tier Anomaly Ensemble:** Supervised `LogisticRegression`, unsupervised `IsolationForest`, and a symmetric PyTorch `TransactionAutoencoder` (`MSELoss`).
- **CSV Balance-Sheet Scanner (`csv_analyzer.py`):** Auto-detects currency (`₹ INR` up to `₹1 Crore+`), dates, and merchant text with plain-English numeric deviation drivers.
- **10-Domain Benchmark (`tests/run_csv_benchmark.py`):** `94.37%` accuracy (`352/373`) at threshold `0.70`, and `94.74%` fraud recall (`54/57`) with `0.8904` average PR-AUC at threshold `0.50`.

## Certifications & Education
- **Anthropic:** `Claude 101`, `Claude Code 101`
- **IBM:** Deep Learning with PyTorch, Keras and Tensorflow; Building AI Powered Chatbots Without Programming; AI Workflow: Enterprise Model Deployment; AI Workflow: Machine Learning, Visual Recognition and NLP; Generative AI Essentials
- **Education:** B.E. in Computer Science Engineering — Chitkara University, Rajpura (`CGPA: 7.1 / 10`)

## Connect
- **LinkedIn:** [linkedin.com/in/swastik-garg-439531285](https://www.linkedin.com/in/swastik-garg-439531285/)
- **GitHub:** [github.com/swastikgarg07-create](https://github.com/swastikgarg07-create)
