import logging

from django.conf import settings
from django.core.mail import EmailMessage
from django.utils import timezone
from rest_framework import viewsets, mixins
from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Skill, Project, EducationEntry, ContactMessage
from .serializers import (
    SkillSerializer, ProjectSerializer, EducationEntrySerializer, ContactMessageSerializer,
)

logger = logging.getLogger(__name__)


class SkillViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer


class ProjectViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class EducationViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    queryset = EducationEntry.objects.all()
    serializer_class = EducationEntrySerializer


class ContactMessageViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

    def perform_create(self, serializer):
        contact_message = serializer.save()

        recipient = getattr(settings, 'CONTACT_RECIPIENT_EMAIL', None)
        if not recipient:
            logger.warning('CONTACT_RECIPIENT_EMAIL is not set — skipping email notification.')
            return

        subject = f'Portfolio contact — {contact_message.name}'
        body = (
            f'New message from your portfolio site:\n\n'
            f'Name: {contact_message.name}\n'
            f'Email: {contact_message.email}\n\n'
            f'{contact_message.message}\n'
        )
        try:
            email = EmailMessage(
                subject=subject,
                body=body,
                from_email=settings.DEFAULT_FROM_EMAIL,
                to=[recipient],
                reply_to=[contact_message.email],
            )
            email.send(fail_silently=False)
        except Exception:
            # The message is already saved in the DB, so nothing is lost — just log it.
            logger.exception('Failed to send contact-form email notification.')


@api_view(['GET'])
def system_status(request):
    """A little 'systems dashboard' style health check the frontend boots with."""
    return Response({
        'status': 'ONLINE',
        'server_time': timezone.now().isoformat(),
        'services': {
            'projects_api': 'OK',
            'skills_api': 'OK',
            'contact_api': 'OK',
        },
    })