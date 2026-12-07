import resend
import os
import base64
import json
from urllib.request import urlopen

__all__ = ["forward"]

def forward(email_id: str, fromEmail: str, to: str):
    resend.api_key = os.getenv("RESEND_API_KEY")
    email = resend.Emails.Receiving.get(email_id)

    if email.get("html") is None:
        email["html"] = ""
    
    if email.get("text") is None:
        email["text"] = ""

    if email["html"] == "" and email["text"] == "":
        email["text"] = "Email body was originally empty but anontoolbox's email service (resend) doesn't allow sending emails with empty body."

    attachments_in = email["attachments"]
    attachments_out = []

    for attachment in attachments_in:
        id = attachment["id"]
        attachment_retrieve = resend.Emails.Receiving.Attachments.get(
            email_id=email["id"],
            attachment_id=attachment["id"]
        )

        try:
            if not attachment_retrieve["content_id"]:
                attachment.pop("content_id")
        except KeyError:
            attachment.pop("content_id")

        print(attachment_retrieve)

        with urlopen(attachment_retrieve["download_url"], timeout=20) as response:
            attachment_binary = response.read()
            attachment_base64 = base64.b64encode(attachment_binary)

        attachment_content = attachment_base64.decode("ascii")
        attachment.pop("id")
        attachment["content"] = attachment_content
        attachments_out.append(attachment)

    print(attachments_out)

    params: resend.Emails.SendParams = {
        "from": fromEmail,
        "to": to,
        "subject": email["subject"],
        "bcc": email["bcc"],
        "cc": email["cc"],
        "reply_to": email["reply_to"],
        "html": email["html"],
        "text": email["text"],
        "headers": email["headers"],
        "attachments": attachments_out,
    }

    forwarded = resend.Emails.send(params)
    print(forwarded)