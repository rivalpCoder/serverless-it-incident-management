
# CloudDesk – AWS Architecture

```mermaid
flowchart TD
    A[User / Browser] --> B[React.js Dashboard]
    B --> C[Amazon API Gateway]
    C --> D[AWS Lambda - Python 3.13]
    D --> E[Amazon DynamoDB - IncidentTracker]
    D --> F[Amazon CloudWatch Logs]
```
