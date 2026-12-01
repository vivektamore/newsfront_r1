# NewsFront — Security & RBAC Implementation

## Threat Modeling & Protections
1. **SSRF Safeguards**: All external research ingestion URLs are validated against private IP ranges (`10.0.0.0/8`, `192.168.0.0/16`, `127.0.0.0/8`).
2. **Prompt Injection Hardening**: External research text is quarantined in untrusted user-content blocks before delivery to foundation models.
3. **Secret Isolation**: All AI provider keys (`OPENAI_API_KEY`, etc.) remain server-side; none are leaked to client bundles.
4. **RBAC Server-Side Enforcement**: Privileged mutations (`publish`, `delete`, `change_role`) verify session authorization before executing database mutations.
