from django.contrib import admin
from .models import Skill, Project, EducationEntry, ContactMessage


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'proficiency', 'order']
    list_editable = ['proficiency', 'order']
    list_filter = ['category']


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'year', 'status', 'featured', 'order']
    list_editable = ['order', 'featured']
    list_filter = ['status', 'year']
    prepopulated_fields = {'slug': ('title',)}


@admin.register(EducationEntry)
class EducationEntryAdmin(admin.ModelAdmin):
    list_display = ['credential', 'institution', 'start_year', 'end_year']


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'created_at', 'read']
    list_editable = ['read']
    readonly_fields = ['name', 'email', 'message', 'created_at']
