export default class ApplyValidation {
  static hourIsValid(value) {
    return /^([0-1]\d|2[0-3]):([0-5]\d)$/.test(value);
  }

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

  static dateIsValid(value) {
    const [day, month, year] = value.split("/").map(Number);

    if ((day > this.#getDaysInMonth(month, year)) | (day <= 0)) {
      return false;
    }
    if (month > 12 || month <= 0) {
      return false;
    }
    if (year < 1920) {
      return false;
    }

    return true;
  }

  static isAdult(value) {
    if (!this.dateIsValid(value)) return false;

    const currentMonth = new Date().getMonth() + 1;
    const currentDay = new Date().getDate();
    const minimumYear = new Date().getFullYear() - 18;

    const [day, month, year] = value.split("/").map(Number);

    if (year > minimumYear) return false;

    if (year < minimumYear) return true;

    if (month > currentMonth) return false;

    if(month < currentMonth) return true;

    return day <= currentDay;
  }
}
