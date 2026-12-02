# AWS Lambda Backend

This folder contains the Python backend for the Serverless IT Incident Management application.

## AWS Configuration

- **AWS Service:** AWS Lambda
- **Function Name:** IncidentManagementFunction
- **Runtime:** Python 3.13
- **Region:** ap-southeast-2
- **Database:** Amazon DynamoDB
- **Table:** IncidentTracker
- **API:** Amazon API Gateway

## Backend Functionality

The Lambda function handles the following HTTP operations:

- GET – Retrieve incidents
- POST – Create incidents
- PUT – Update incidents
- DELETE – Delete incidents

## Dependencies

- Python 3.13
- Boto3 (available in the standard AWS Lambda Python runtime)

## Execution Flow

API Gateway → AWS Lambda → Amazon DynamoDB

The Lambda function processes incoming API requests and performs database operations on the IncidentTracker table.

## Security

The Lambda execution role provides access to the required DynamoDB operations. Never commit AWS access keys, secret keys, or other credentials to GitHub.