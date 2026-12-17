
from django.conf import settings
from django.core.mail import send_mail

from invitation.domain.interfaces.invitation_email_sender import InvitationEmailSender


class DjangoInvitationEmailSender(InvitationEmailSender):

    def send_invitation_email(
        self,
        email: str,
        invitation_url: str
    ):

        subject = "OrganWeave - Hospital Invitation"

        message = (
            "Hello,\n\n"
            "You have been invited to join OrganWeave.\n\n"
            "Please click the link below to accept your invitation "
            "and activate your account:\n\n"
            f"{invitation_url}\n\n"
            "Please note that this invitation link will expire.\n\n"
            "Regards,\n"
            "OrganWeave Team"
        )

        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[email],
            fail_silently=False
        )
