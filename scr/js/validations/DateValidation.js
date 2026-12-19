import ResponseValidations from "./response/ResponseValidations.js";

export default class DateValidation {
  static #isLeapYear(year) {
    return year % 4 === 0 && (year % 400 === 0 || year % 100 !== 0);
  }

  static #getDaysInMonth(month, year) {
    if ([4, 6, 9, 11].includes(month)) {
      return 30;
    }
    if (month === 2) {
      return this.#isLeapYear(year) ? 29 : 28;
    }
    if ([1, 3, 5, 7, 8, 10, 12].includes(month)) {
      return 31;
    }
  }

  static test(value) {
    if (typeof value !== "string") return false;

    const [day, month, year] = value.split("/").map(Number);

    if ((day > this.#getDaysInMonth(month, year)) | (day <= 0)) {
      return new ResponseValidations(false, "INVALID_DAYS");
    }
    if (month > 12 || month <= 0) {
      return new ResponseValidations(false, "INVALID_MONTH");
    }
    if (year < 1920) {
      return new ResponseValidations(false, "INVALID_YEAR");
    }

    return new ResponseValidations(true);
  }

  static isAdult(value) {
    if (this.test(value).error)
      return new ResponseValidations(false, "INVALID_DATE");

    const currentMonth = new Date().getMonth() + 1;
    const currentDay = new Date().getDate();
    const minimumYear = new Date().getFullYear() - 18;

    const [day, month, year] = value.split("/").map(Number);

    if (year > minimumYear)
      return new ResponseValidations(false, "MUST_BE_OVER_18_YEARS_OLD");

    if (year < minimumYear) return new ResponseValidations(true);

    if (month > currentMonth)
      return new ResponseValidations(false, "MUST_BE_OVER_18_YEARS_OLD");

    if (month < currentMonth) return new ResponseValidations(true);

    return day <= currentDay
      ? new ResponseValidations(true)
      : new ResponseValidations(false, "MUST_BE_OVER_18_YEARS_OLD");
  }
}
