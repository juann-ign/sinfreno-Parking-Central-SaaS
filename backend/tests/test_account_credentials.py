import pytest
from pydantic import ValidationError

from app.models.schemas import TenantProvision, UserCreateInternal


@pytest.fixture(params=[UserCreateInternal, TenantProvision])
def new_account(request):
    if request.param is UserCreateInternal:
        return lambda email, password: UserCreateInternal(email=email, password=password).password
    return lambda email, password: TenantProvision(
        nombre_empresa="Sucursal de prueba", cuit="TEST", email_admin=email, password_admin=password,
    ).password_admin


def test_new_password_preserves_spaces_and_unicode_at_both_limits(new_account):
    for password in [" 🔐" * 7, "ñ" * 128]:
        assert new_account("caja+turno@example.com", password) == password


def test_new_account_rejects_invalid_password(new_account):
    for password in ["", "🔐" * 13, "a" * 129, " " * 14, "\u0085" * 14, "inicio\nsegunda línea"]:
        with pytest.raises(ValidationError):
            new_account("caja@example.com", password)


def test_new_account_rejects_invalid_email(new_account):
    for email in ["", "sin-arroba", "caja@sin-dominio", "caja..sur@example.com", "Caja <caja@example.com>"]:
        with pytest.raises(ValidationError):
            new_account(email, "una frase de prueba")
