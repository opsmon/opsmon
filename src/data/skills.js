export const skills = [
  {
    id: "models",
    title: { en: "MLOps", ru: "MLOps" },
    tools: ["Python", "MLflow", "ClearML", "FastAPI", "KServe"],
    more: ["DVC", "Kubeflow", "BentoML", "Ray", "Hugging Face", "RAG", "AIOps"],
  },
  {
    id: "pipeline",
    title: { en: "Pipelines & data quality", ru: "Пайплайны и качество данных" },
    tools: ["Airflow", "Evidently", "Great Expectations"],
    more: ["Temporal", "Kafka", "RabbitMQ"],
  },
  {
    id: "platform",
    title: { en: "Infrastructure", ru: "Инфраструктура" },
    tools: ["Linux", "Docker", "Docker Compose", "Kubernetes", "Yandex Cloud"],
    more: ["Helm", "containerd", "Kustomize", "NGINX Ingress", "cert-manager", "ExternalDNS", "Istio", "Linkerd", "systemd", "Nginx", "HAProxy", "DNS", "TLS", "Vault", "RBAC"],
  },
  {
    id: "git",
    title: { en: "CI/CD", ru: "CI/CD" },
    tools: ["Git", "GitLab CI", "Argo CD", "Terraform", "Ansible"],
    more: ["GitOps", "OpenTofu", "Packer", "Bash", "Make"],
  },
  {
    id: "metrics",
    title: { en: "Monitoring", ru: "Мониторинг" },
    tools: ["Prometheus Stack", "Grafana", "Loki"],
    more: ["Prometheus", "Alertmanager", "Tempo", "VictoriaMetrics", "OpenTelemetry", "Sentry"],
  },
  {
    id: "database",
    title: { en: "Storage", ru: "Хранилища" },
    tools: ["PostgreSQL", "S3", "NFS", "Redis"],
    more: ["ClickHouse", "MinIO"],
  },
];
