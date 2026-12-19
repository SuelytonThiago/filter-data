export default cursorPositione = (input, cursorPointer) => {

    const numbersBeforeCursor = input.value
    .slice(0,cursorPointer)
    .replace(/\D/g,"").length;

    let position = 0;
    let numbersCount = 0;

    while (position < input.value.length && numbersCount < numbersBeforeCursor) {
        if(/\d/.test(value[position])) {
            numbersCount++;
        }
        position++;
    }

    return position;
}