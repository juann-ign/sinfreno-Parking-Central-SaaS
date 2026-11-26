from pydantic import ValidationError
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.core.account_credentials import account_email
from app.models.db_models import Usuario


def account_email_in_use(db: Session, email: str) -> bool:
    local, domain = email.split("@")
    # Older accounts can have mixed-case domains. Keep the mailbox spelling exact.
    return db.query(Usuario.id).filter(
        func.substr(Usuario.email, 1, len(local) + 1) == local + "@",
        func.lower(func.substr(Usuario.email, len(local) + 2)) == domain.lower(),
    ).first() is not None


def find_login_user(db: Session, email: str):
    users = db.query(Usuario)
    exact = users.filter_by(email=email).first()
    if exact is not None:
        return exact  # Historical addresses may retain their original domain spelling.
    try:
        normalized = account_email.validate_python(email)
    except ValidationError:
        return None
    if normalized != email:
        return users.filter_by(email=normalized).first()
    return None
