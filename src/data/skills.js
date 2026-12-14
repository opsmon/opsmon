export const skills = [
  {
    id: "models",
    title: { en: "MLOps", ru: "MLOps" },
    tools: ["Python", "MLflow", "ClearML", "DVC", "Kubeflow", "Airflow", "Evidently", "Great Expectations"],
  },
  {
    id: "pipeline",
    title: { en: "Model serving & LLMs", ru: "Деплой моделей и LLM" },
    tools: ["KServe", "FastAPI", "BentoML", "Ray", "Hugging Face", "RAG", "AIOps"],
  },
  {
    id: "platform",
    title: { en: "DevOps & containers", ru: "DevOps и контейнеры" },
    tools: ["Kubernetes", "Docker", "Docker Compose", "Helm", "Kustomize", "containerd", "Ingress", "NGINX Ingress"],
  },
  {
    id: "git",
    title: { en: "CI/CD", ru: "CI/CD" },
    tools: ["Git", "GitLab CI", "Argo CD", "GitOps", "Bash", "Make"],
  },
  {
    id: "cloud",
    title: { en: "Infrastructure", ru: "Инфраструктура" },
    tools: ["Terraform", "Ansible", "Linux", "systemd"],
  },
  {
    id: "metrics",
    title: { en: "Observability", ru: "Мониторинг" },
    tools: ["Prometheus", "Grafana", "Langfuse", "OpenSearch", "Alertmanager", "Loki", "Tempo", "VictoriaMetrics", "OpenTelemetry", "Sentry"],
  },
  {
    id: "network",
    title: { en: "Networking", ru: "Сети" },
    tools: ["LiteLLM", "Envoy AI Gateway", "Nginx", "HAProxy", "DNS", "ExternalDNS", "Istio"],
  },
  {
    id: "security",
    title: { en: "Security", ru: "Безопасность" },
    tools: ["Vault", "TLS", "cert-manager", "RBAC", "Network Policies"],
  },
  {
    id: "database",
    title: { en: "Data & messaging", ru: "Данные и очереди" },
    tools: ["PostgreSQL", "Qdrant", "S3", "NFS", "Redis", "ClickHouse", "MinIO", "Kafka", "RabbitMQ", "Temporal"],
  },
];
