from django.contrib import admin
from .models import User, Profile, OTPCode, Notification

admin.site.register(User)
admin.site.register(Profile)
admin.site.register(OTPCode)
admin.site.register(Notification)
