export default class ResponseValidations {
  constructor(isValid, error = null) {
    this.isValid = isValid;
    this.error = error;
  }
}
