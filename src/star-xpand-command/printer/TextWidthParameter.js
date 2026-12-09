import { TextWidthType } from "./TextWidthType";
import { TextAlignment } from "./TextAlignment";
import { TextEllipsizeType } from "./TextEllipsizeType";
import { TextPrintType } from "./TextPrintType";
export class TextWidthParameter {
    _widthType = TextWidthType.Half;
    _alignment = TextAlignment.Left;
    _ellipsizeType = TextEllipsizeType.None;
    _printType = TextPrintType.GoneWhenEmpty;
    get widthType() {
        return this._widthType;
    }
    get alignment() {
        return this._alignment;
    }
    get ellipsizeType() {
        return this._ellipsizeType;
    }
    get printType() {
        return this._printType;
    }
    constructor() { }
    setWidthType(widthType) {
        this._widthType = widthType;
        return this;
    }
    setAlignment(alignment) {
        this._alignment = alignment;
        return this;
    }
    setEllipsizeType(ellipsizeType) {
        this._ellipsizeType = ellipsizeType;
        return this;
    }
    setPrintType(printType) {
        this._printType = printType;
        return this;
    }
}
