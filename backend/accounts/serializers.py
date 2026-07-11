from django.contrib.auth import get_user_model, authenticate
from rest_framework import serializers

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    confirm_password = serializers.CharField(
        write_only=True
    )

    class Meta:
        model = User
        fields = (
            "first_name",
            "last_name",
            "username",
            "email",
            "phone_number",
            "password",
            "confirm_password",
        )

    def validate(self, attrs):

        if attrs["password"] != attrs["confirm_password"]:
            raise serializers.ValidationError(
                {
                    "confirm_password": "Passwords do not match."
                }
            )

        if User.objects.filter(username=attrs["username"]).exists():
            raise serializers.ValidationError(
                {
                    "username": "Username already exists."
                }
            )

        if User.objects.filter(email=attrs["email"]).exists():
            raise serializers.ValidationError(
                {
                    "email": "Email already exists."
                }
            )

        return attrs

    def create(self, validated_data):

        validated_data.pop("confirm_password")

        user = User.objects.create_user(
            username=validated_data["username"],
            first_name=validated_data["first_name"],
            last_name=validated_data["last_name"],
            email=validated_data["email"],
            phone_number=validated_data.get("phone_number"),
            password=validated_data["password"],
            role="CUSTOMER",
        )

        return user


class LoginSerializer(serializers.Serializer):

    username = serializers.CharField()

    password = serializers.CharField(
        write_only=True
    )

    def validate(self, attrs):

        username = attrs.get("username")
        password = attrs.get("password")

        user = authenticate(
            username=username,
            password=password
        )

        if not user:
            raise serializers.ValidationError(
                {
                    "error": "Invalid Username or Password"
                }
            )

        if not user.is_active:
            raise serializers.ValidationError(
                {
                    "error": "This account is inactive."
                }
            )

        attrs["user"] = user

        return attrs
    
    
class ProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "first_name",
            "last_name",
            "email",
            "phone_number",
            "date_of_birth",
            "gender",
            "profile_image",
            "role",
            "is_verified",
            "is_active",
            "created_at",
        )

        read_only_fields = (
            "id",
            "username",
            "role",
            "is_verified",
            "is_active",
            "created_at",
        )
    
class UpdateProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = (
            "first_name",
            "last_name",
            "email",
            "phone_number",
            "date_of_birth",
            "gender",
            "profile_image",
        )

    def validate_email(self, value):

        user = self.instance

        if User.objects.exclude(pk=user.pk).filter(email=value).exists():
            raise serializers.ValidationError(
                "Email already exists."
            )

        return value

    def update(self, instance, validated_data):

        instance.first_name = validated_data.get(
            "first_name",
            instance.first_name,
        )

        instance.last_name = validated_data.get(
            "last_name",
            instance.last_name,
        )

        instance.email = validated_data.get(
            "email",
            instance.email,
        )

        instance.phone_number = validated_data.get(
            "phone_number",
            instance.phone_number,
        )

        instance.date_of_birth = validated_data.get(
            "date_of_birth",
            instance.date_of_birth,
        )

        instance.gender = validated_data.get(
            "gender",
            instance.gender,
        )

        if validated_data.get("profile_image"):
            instance.profile_image = validated_data["profile_image"]

        instance.save()

        return instance

class ChangePasswordSerializer(serializers.Serializer):

    old_password = serializers.CharField(
        write_only=True
    )

    new_password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    confirm_password = serializers.CharField(
        write_only=True
    )

    def validate(self, attrs):

        if attrs["new_password"] != attrs["confirm_password"]:
            raise serializers.ValidationError(
                {
                    "confirm_password": "Passwords do not match."
                }
            )

        return attrs    
    
from rest_framework_simplejwt.tokens import RefreshToken


from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError


class LogoutSerializer(serializers.Serializer):

    refresh = serializers.CharField()

    def validate(self, attrs):
        self.refresh_token = attrs["refresh"]
        return attrs

    def save(self):
        try:
            token = RefreshToken(self.refresh_token)
            token.blacklist()
        except TokenError:
            raise serializers.ValidationError(
                {
                    "refresh": "Invalid or expired refresh token."
                }
            )
        

from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
from django.core.mail import send_mail


class ForgotPasswordSerializer(serializers.Serializer):

    email = serializers.EmailField()

    def validate(self, attrs):

        email = attrs["email"]

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            raise serializers.ValidationError(
                {
                    "email": "No account found with this email."
                }
            )

        attrs["user"] = user

        return attrs

    def save(self):

        user = self.validated_data["user"]

        uid = urlsafe_base64_encode(force_bytes(user.pk))

        token = PasswordResetTokenGenerator().make_token(user)

        reset_link = (
            f"http://localhost:5173/reset-password/{uid}/{token}/"
        )

        send_mail(
            subject="ShopSphere Password Reset",
            message=f"Click the link to reset your password:\n\n{reset_link}",
            from_email=None,
            recipient_list=[user.email],
            fail_silently=False,
        )        

from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.http import urlsafe_base64_decode
from django.utils.encoding import force_str
class ResetPasswordSerializer(serializers.Serializer):

    uid = serializers.CharField()
    token = serializers.CharField()

    new_password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    confirm_password = serializers.CharField(
        write_only=True
    )

    def validate(self, attrs):

        if attrs["new_password"] != attrs["confirm_password"]:
            raise serializers.ValidationError(
                {
                    "confirm_password": "Passwords do not match."
                }
            )

        try:
            uid = force_str(
                urlsafe_base64_decode(attrs["uid"])
            )

            user = User.objects.get(pk=uid)

        except Exception:
            raise serializers.ValidationError(
                {
                    "uid": "Invalid user."
                }
            )

        if not PasswordResetTokenGenerator().check_token(
            user,
            attrs["token"]
        ):
            raise serializers.ValidationError(
                {
                    "token": "Invalid or expired token."
                }
            )

        attrs["user"] = user

        return attrs

    def save(self):

        user = self.validated_data["user"]

        user.set_password(
            self.validated_data["new_password"]
        )

        user.save()

        return user        