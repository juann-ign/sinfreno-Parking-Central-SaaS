from typing import Annotated

from pydantic import BeforeValidator, EmailStr, Field, TypeAdapter


def bare_email(value):
    if isinstance(value, str):
        value = value.strip()
        local_part = value.partition("@")[0]
        if "<" in value or ">" in value or not local_part.isascii():
            raise ValueError("Ingresá una dirección de email sin nombre de contacto.")
    return value


AccountEmail = Annotated[EmailStr, BeforeValidator(bare_email)]
PASSWORD_HINT = "Usá entre 14 y 128 caracteres en una línea, con al menos uno que no sea espacio."
NewPassword = Annotated[str, Field(
    min_length=14, max_length=128, pattern=r"^[^\r\n]*\P{White_Space}[^\r\n]*$",
    description=PASSWORD_HINT,
)]

account_email = TypeAdapter(AccountEmail)
new_password = TypeAdapter(NewPassword)
