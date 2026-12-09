import { BaseMagnification } from "./BaseMagnification";
export class BaseMagnificationParameter {
    _text = BaseMagnification.Standard;
    get text() {
        return this._text;
    }
    setText(text) {
        this._text = text;
        return this;
    }
}
