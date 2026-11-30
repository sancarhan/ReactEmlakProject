from accounts.models import User

PASSWORD = "Pass12345!x"


def make_user(email, role="user", **kw):
    return User.objects.create_user(email=email, password=PASSWORD, name=email.split("@")[0], role=role, **kw)
