# NewsFront — Environment Variable Reference

```bash
# Core Application Settings
NEXT_PUBLIC_APP_URL="https://newsfront.io"
NODE_ENV="production"

# Database Configuration (Optional - falls back to persistent local store if unset)
MONGODB_URI="mongodb+srv://user:pass@cluster.mongodb.net/newsfront?retryWrites=true&w=majority"

# AI Provider Credentials
OPENAI_API_KEY="sk-proj-..."
ANTHROPIC_API_KEY="sk-ant-..."
GEMINI_API_KEY="AIzaSy..."

# Web Research & Search APIs
PERPLEXITY_API_KEY="pplx-..."

# Redis Background Queues (Optional)
REDIS_URL="redis://localhost:6379"

# S3 Compatible Media Storage
S3_ENDPOINT=""
S3_BUCKET="newsfront-assets"
S3_ACCESS_KEY=""
S3_SECRET_KEY=""
```
