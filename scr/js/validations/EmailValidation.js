import ResponseValidations from "./response/ResponseValidations.js";

export default class EmailValidation {
  static test(value) {
    if (typeof value !== "string")
      new ResponseValidations(false, "INVALID_EMAIL");

    const regex =
      /^(?!.*\.\.)(?!.*\s)[a-zA-Z0-9][a-zA-Z0-9._+-]*[a-zA-Z0-9._+-][a-zA-Z0-9_+-]@[a-zA-Z0-9][a-zA-Z0-9_-]*[a-zA-Z0-9]+(?:\.[a-zA-Z0-9]+)+$/;

    if (!regex.test(value))
      return new ResponseValidations(false, "INVALID_EMAIL");

    const [local, domain] = value.split("@");

    const encoder = new TextEncoder();

    if (encoder.encode(local).length > 64)
      return new ResponseValidations(false, "EMAIL_IS_TOO_LONG");

    if (encoder.encode(domain).length > 254)
      return new ResponseValidations(false, "EMAIL_IS_TOO_LONG");

    const subdomain = domain.split(".");

    if (subdomain.some((value) => encoder.encode(value).length > 63))
      return new ResponseValidations(false, "EMAIL_IS_TOO_LONG");

    return new ResponseValidations(true);
  }
}
