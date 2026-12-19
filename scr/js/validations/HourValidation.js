import ResponseValidations from "./response/ResponseValidations.js";

export default class HourValidation {
  static test(value) {
    if (typeof value !== "string")
      return new ResponseValidations(false, "INVALID_HOUR");

    return /^([0-1]\d|2[0-3]):([0-5]\d)$/.test(value)
      ? new ResponseValidations(true)
      : new ResponseValidations(false, "INVALID_HOUR");
  }
}
