"""Delete stored files when their rows are deleted (DB-6).

Runs for cascades too (deleting a tree or member), after the transaction
commits so a rolled-back delete keeps its files.
"""
from django.db.models.signals import post_delete
from django.dispatch import receiver

from .models import Document, FamilyMember, SuggestRequest
from .storage import delete_file_after_commit


@receiver(post_delete, sender=Document)
def delete_document_file(sender, instance, **kwargs):
    delete_file_after_commit(instance.file)

@receiver(post_delete, sender=FamilyMember)
def delete_family_member_file(sender, instance, **kwargs):
    delete_file_after_commit(instance.photo)

@receiver(post_delete, sender=SuggestRequest)
def delete_suggest_request_file(sender, instance, **kwargs):
    delete_file_after_commit(instance.proposed_file)
