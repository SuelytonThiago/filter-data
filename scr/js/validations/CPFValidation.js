import ResponseValidations from "./response/ResponseValidations.js";

export default class CPFValidation {
  static #calculateTotal(digits, weight) {
    return digits
      .map(Number)
      .map((value) => value * weight--)
      .reduce((acumulator, currentValue) => {
        return acumulator + currentValue;
      }, 0);
  }

  static #checkDigits(cpf) {
    const firstTotal = this.#calculateTotal(cpf.slice(0, 9), 10);
    const firstDigit = firstTotal % 11 < 2 ? 0 : 11 - (firstTotal % 11);

    const secondTotal = this.#calculateTotal(cpf.slice(0, 10), 11);
    const secondDigit = secondTotal % 11 < 2 ? 0 : 11 - (secondTotal % 11);

    return firstDigit === Number(cpf[9]) && secondDigit === Number(cpf[10]);
  }

  static test(value) {
    const cpf = value.replace(/\D/g, "");

    if (!/^\d{11}$/.test(cpf))
      return new ResponseValidations(false, "INVALID_CPF");

    if (/^(\d)\1{10}$/.test(cpf))
      return new ResponseValidations(false, "INVALID_CPF");

    return this.#checkDigits(cpf.slice(""))
      ? new ResponseValidations(true)
      : new ResponseValidations(false, "INVALID_CPF");
  }
}
