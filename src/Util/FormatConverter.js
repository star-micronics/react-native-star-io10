export class FormatConverter {
    static replaceNewLineCodes(input, newValue) {
        return input.replace(/\n|\r\n|\r/g, newValue);
    }
}
