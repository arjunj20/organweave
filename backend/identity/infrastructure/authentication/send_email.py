from django.core.mail import send_mail
from identity.domain.interfaces.email_sender import EmailSender


class DjangoEmailSender(EmailSender):

    def send_email(self, email: str, reset_url: str):

        subject = "OrganWeave - Password Reset"

        message = f"""
                Hello,

                We received a request to reset your OrganWeave account password.

                Click the link below to reset your password:

                {reset_url}

                This link expires in 15 minutes.

                If you did not request this, please ignore this email.
                """

        send_mail(
            subject=subject,
            message=message,
            from_email=None,
            recipient_list=[email],
            fail_silently=False
        )