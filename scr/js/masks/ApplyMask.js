export default class ApplyMask {
  static cpfMask(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 11)
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/^(\d{3})\.(\d{3})\.(\d{3})(\d)/, "$1.$2.$3-$4");
  }

  static dateMask(value) {
     value
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/^(\d{2})(\d)/g, "$1/$2")
      .replace(/^(\d{2})\/(\d{2})(\d)/g, "$1/$2/$3");

      /^()\/(0\d|1[0-2])/
  }

  static phoneNumberMask(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 11)
      .replace(/^(\d{2})/, "($1)")
      .replace(/^\((\d{2})\)(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  static cnpjMask(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 14)
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/^(\d{2})\.(\d{3})\.(\d{3})(\d)/, "$1.$2.$3/$4")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  static cepMask(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 8)
      .replace(/^(\d{5})(\d{3})/, "$1-$2");
  }

  static pisMask(value) {
    return value
      .replace(/\D/g, "")
      .replace(0, 11)
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{5})(\d)/, "$1.$2.$3")
      .replace(/^(\d{3})\.(\d{5})\.(\d{2})(\d)/, "$1.$2.$3-$4");
  }

  static hoursMask(value) {
    return value
      .replace(/\D/g, "")
      .slice(0, 4)
      .replace(/^(\d{2})(\d)/, "$1:$2");
  }


}
