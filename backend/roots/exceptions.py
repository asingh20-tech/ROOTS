"""DRF exception handler: plain-language errors, never internals (FR-20, IR-3).

Expected input problems become 400s with the model's own message. Unexpected
failures are logged with their traceback and answered with a generic 500, so
SQL, constraint names, paths and stack traces never reach the browser.
"""

import logging

from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import IntegrityError
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.response import Response
from rest_framework.views import exception_handler, set_rollback

logger = logging.getLogger(__name__)

GENERIC_ERROR = "Something went wrong. Please try again."
CONFLICT_ERROR = "This change conflicts with the latest saved information. Please refresh and try again."

# Database constraints stay the last line of defence; when one fires (e.g. two
# requests racing past validation) show the same words validation would.
CONSTRAINT_MESSAGES = {
    "relationship_not_self": "A family member cannot have a relationship with themselves.",
    "unique_relationship": "This relationship already exists.",
    "unique_parent_link": "This relationship already exists.",
    "relationship_member1_same_tree": "Both family members must belong to the same family tree.",
    "relationship_member2_same_tree": "Both family members must belong to the same family tree.",
    "member_death_not_before_birth": "The death date cannot be earlier than the birth date.",
}


def _constraint_name(exc):
    diag = getattr(exc.__cause__, "diag", None)  # psycopg
    return getattr(diag, "constraint_name", None)


def api_exception_handler(exc, context):
    if isinstance(exc, DjangoValidationError):
        exc = ValidationError(exc.message_dict if hasattr(exc, "error_dict") else {"non_field_errors": exc.messages})
    elif isinstance(exc, IntegrityError):
        name = _constraint_name(exc)
        logger.warning("Integrity error (constraint %s) in %s", name, context["view"].__class__.__name__)
        exc = ValidationError({"non_field_errors": [CONSTRAINT_MESSAGES.get(name, CONFLICT_ERROR)]})

    response = exception_handler(exc, context)  # also rolls back the request transaction
    if response is None:
        logger.error("Unhandled API error in %s", context["view"].__class__.__name__, exc_info=exc)
        set_rollback()
        response = Response({"detail": GENERIC_ERROR}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    return response
