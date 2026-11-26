export const newEmailInput = {
  type: "email",
  required: true,
  pattern: String.raw`[^.@\s]+(?:\.[^.@\s]+)*@[^.@\s]+(?:\.[^.@\s]+)+`,
  title: "Ingresá un email como nombre@empresa.com.",
};

export const passwordHint =
  "Usá entre 14 y 128 caracteres e incluí al menos uno que no sea espacio.";

export const newPasswordInput = {
  type: "password",
  autoComplete: "new-password",
  required: true,
  // HTML pattern counts Unicode characters, as does the API's length check.
  pattern: String.raw`(?=[^\r\n]*\P{White_Space})[^\r\n]{14,128}`,
  title: passwordHint,
};
