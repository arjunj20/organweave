class InvitationNotFoundError(Exception):
    pass


class InvitationExpiredError(Exception):
    pass


class InvitationAlreadyProcessedError(Exception):
    pass