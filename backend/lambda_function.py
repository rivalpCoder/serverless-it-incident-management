
import json
import boto3
import uuid
from datetime import datetime, timezone

dynamodb = boto3.resource("dynamodb")
table = dynamodb.Table("IncidentTracker")


def response(status_code, data):
    return {
        "statusCode": status_code,
        "headers": {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS"
        },
        "body": json.dumps(data)
    }

def lambda_handler(event, context):

    http_method = event.get("httpMethod", "GET")

    try:
        body = event.get("body") or "{}"

        if isinstance(body, str):
            body = json.loads(body)

        if http_method == "POST":

            incident_id = "INC-" + str(uuid.uuid4())[:8].upper()

            item = {
                "incidentId": incident_id,
                "title": body.get("title", "Untitled Incident"),
                "description": body.get("description", ""),
                "priority": body.get("priority", "Medium"),
                "status": "Open",
                "createdAt": datetime.now(timezone.utc).isoformat()
            }

            table.put_item(Item=item)

            return response(201, {
                "message": "Incident created successfully",
                "incident": item
            })

        elif http_method == "GET":

            result = table.scan()

            return response(200, {
                "incidents": result.get("Items", [])
            })

        elif http_method == "PUT":

            incident_id = body.get("incidentId")

            if not incident_id:
                return response(400, {
                    "message": "incidentId is required"
                })

            result = table.get_item(
                Key={"incidentId": incident_id}
            )

            if "Item" not in result:
                return response(404, {
                    "message": "Incident not found"
                })

            update_parts = []
            values = {}
            names = {}

            for field in ["status", "priority", "title", "description"]:
                if field in body:
                    update_parts.append(f"#{field} = :{field}")
                    names[f"#{field}"] = field
                    values[f":{field}"] = body[field]

            if not update_parts:
                return response(400, {
                    "message": "No fields provided for update"
                })

            updated = table.update_item(
                Key={"incidentId": incident_id},
                UpdateExpression="SET " + ", ".join(update_parts),
                ExpressionAttributeNames=names,
                ExpressionAttributeValues=values,
                ReturnValues="ALL_NEW"
            )

            return response(200, {
                "message": "Incident updated successfully",
                "incident": updated["Attributes"]
            })

        elif http_method == "DELETE":

            incident_id = body.get("incidentId")

            if not incident_id:
                return response(400, {
                    "message": "incidentId is required"
                })

            result = table.get_item(
                Key={"incidentId": incident_id}
            )

            if "Item" not in result:
                return response(404, {
                    "message": "Incident not found"
                })

            table.delete_item(
                Key={"incidentId": incident_id}
            )

            return response(200, {
                "message": "Incident deleted successfully",
                "incidentId": incident_id
            })

        return response(405, {
            "message": "Method not supported"
        })

    except Exception as error:
        print("Error:", str(error))
        return response(500, {
            "message": "Internal server error"
        })
