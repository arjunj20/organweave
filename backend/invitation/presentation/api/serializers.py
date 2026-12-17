from rest_framework import serializers


class InvitationSerializer(serializers.Serializer):

    email = serializers.EmailField()

    role_name = serializers.ChoiceField(
        choices=[
            "transplant_coordinator",
            "opo_coordinator",
            "surgeon"
        ]
    )

    hospital_id = serializers.UUIDField()

class InvitationVerifySerializer(serializers.Serializer):

    token = serializers.CharField(required = True, trim_whitespace = True)