from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from website.availability import marketing_unavailable_reason


class Command(BaseCommand):
    help = "Block, unblock, or report the availability of the marketing website."

    def add_arguments(self, parser):
        parser.add_argument("action", choices=["block", "unblock", "status"])

    def handle(self, *args, action, **options):
        if not hasattr(settings, "MARKETING_BLOCK_FILE"):
            raise CommandError("Run this command with --settings=project.marketing_settings.")

        block_file = settings.MARKETING_BLOCK_FILE
        try:
            if action == "block":
                block_file.parent.mkdir(parents=True, exist_ok=True)
                block_file.touch()
            elif action == "unblock":
                block_file.unlink(missing_ok=True)
            reason = marketing_unavailable_reason()
        except OSError as exc:
            raise CommandError(f"Could not access site state at {block_file}: {exc}") from exc

        cutoff = settings.MARKETING_SITE_UNTIL.isoformat()
        if reason:
            self.stdout.write(f"Unavailable because {reason}. Cutoff: {cutoff}")
        else:
            self.stdout.write(f"Available until {cutoff}")
