# 🚀 Serverless IT Incident Management System

A cloud-based IT Incident Management application built using **AWS Lambda, Amazon API Gateway, Amazon DynamoDB, Python, and React.js**.

The application provides an interactive dashboard to create, view, update, and delete IT incidents through a serverless backend architecture.

## 📌 Project Overview

The goal of this project is to build a serverless IT operations dashboard that demonstrates how AWS managed services can work together to handle incident management without managing traditional servers.

## 🏗️ AWS Architecture

```text
        User
         |
         v
   React.js Frontend
         |
         v
   Amazon API Gateway
         |
         v
     AWS Lambda
     (Python 3.13)
         |
         v
   Amazon DynamoDB
   (IncidentTracker)
```

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend dashboard |
| JavaScript | Application logic |
| Python 3.13 | Lambda backend |
| AWS Lambda | Serverless compute |
| Amazon API Gateway | REST API |
| Amazon DynamoDB | NoSQL database |
| Git & GitHub | Version control |

## ✨ Features Implemented

- **Dashboard:** View incident statistics.
- **Create Incident:** Register new IT incidents.
- **View Incidents:** Retrieve incident records from DynamoDB.
- **Update Incident:** Modify incident details and status.
- **Delete Incident:** Remove incident records.
- **Priority Management:** Low, Medium, and High priorities.
- **Status Tracking:** Open, In Progress, and Resolved.
- **Refresh:** Retrieve the latest incident records.

## 🔄 Application Workflow

1. User interacts with the React.js dashboard.
2. Frontend sends HTTP requests to Amazon API Gateway.
3. API Gateway invokes the AWS Lambda function.
4. Lambda processes the request using Python and Boto3.
5. Amazon DynamoDB stores and retrieves incident records.
6. The API response is displayed on the dashboard.

## ☁️ AWS Configuration

- **AWS Region:** ap-southeast-2 (Sydney)
- **Lambda Function:** IncidentManagementFunction
- **DynamoDB Table:** IncidentTracker
- **API Gateway:** IncidentManagementAPI
- **API Stage:** dev
- **Lambda Runtime:** Python 3.13

## 🚦 API Operations

| HTTP Method | Operation |
|---|---|
| GET | Retrieve incidents |
| POST | Create an incident |
| PUT | Update an incident |
| DELETE | Delete an incident |

## 💻 Run the Frontend Locally

**Prerequisites:**
- Node.js and npm
- Git
- AWS backend already configured

**Step 1 – Clone the repository**

```bash
git clone https://github.com/rivalpCoder/serverless-it-incident-management.git
```

**Step 2 – Navigate to the project**

```bash
cd serverless-it-incident-management
```

**Step 3 – Install dependencies**

```bash
npm install
```

**Step 4 – Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 📈 Learning Outcomes

Through this hands-on project, I gained practical experience with:

- Building a serverless application using AWS Lambda.
- Creating REST APIs using Amazon API Gateway.
- Integrating Python Lambda functions with DynamoDB.
- Implementing CRUD operations.
- Connecting a React.js frontend to AWS backend services.
- Managing project source code using Git and GitHub.

## 🔮 Future Enhancements

- User authentication and role-based access.
- Incident search and filtering.
- Email notifications for high-priority incidents.
- CloudWatch monitoring and logging.
- Public frontend deployment using AWS Amplify.

## 👨‍💻 Developer

**GitHub:** [rivalpCoder](https://github.com/rivalpCoder)

**Repository:** [Serverless IT Incident Management](https://github.com/rivalpCoder/serverless-it-incident-management)

---

*Built as part of my hands-on AWS Cloud and DevOps learning journey.* 🚀