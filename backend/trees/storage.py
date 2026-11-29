from django.db import transaction


def delete_file_after_commit(field_file):
    if field_file and field_file.name:
        storage, name = field_file.storage, field_file.name
        # A storage failure must not interrupt other cleanup or fail a committed request.
        transaction.on_commit(lambda: storage.delete(name), robust=True)
