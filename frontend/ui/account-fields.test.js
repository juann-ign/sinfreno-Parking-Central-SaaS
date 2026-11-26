import assert from "node:assert/strict";
import test from "node:test";
import { newEmailInput, newPasswordInput } from "./account-fields.js";

// HTML verifies the whole input with the Unicode sets flag.
const accepts = (input, value) => new RegExp(`^(?:${input.pattern})$`, "v").test(value);

test("las altas requieren una dirección con usuario y dominio completo", () => {
  assert.equal(newEmailInput.type, "email");
  assert.equal(newEmailInput.required, true);
  assert.ok(accepts(newEmailInput, "caja.sur+turno@example.com.ar"));
  for (const email of ["", "sin-arroba", "caja@sin-dominio", "caja..sur@example.com"]) {
    assert.equal(accepts(newEmailInput, email), false);
  }
});

test("la contraseña inicial admite frases y cuenta los caracteres Unicode", () => {
  assert.equal(newPasswordInput.required, true);
  for (const password of [" 🔐".repeat(7), "ñ".repeat(128)]) {
    assert.ok(accepts(newPasswordInput, password));
  }
  for (const password of ["", "🔐".repeat(13), "a".repeat(129), " ".repeat(14), "\u0085".repeat(14), "inicio\nsegunda línea"]) {
    assert.equal(accepts(newPasswordInput, password), false);
  }
});
