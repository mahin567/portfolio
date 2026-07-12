from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register('skills', views.SkillViewSet, basename='skill')
router.register('projects', views.ProjectViewSet, basename='project')
router.register('education', views.EducationViewSet, basename='education')
router.register('contact', views.ContactMessageViewSet, basename='contact')

urlpatterns = [
    path('status/', views.system_status, name='system-status'),
    path('', include(router.urls)),
]
