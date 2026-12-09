import { BarcodeBarRatioLevel } from "./BarcodeBarRatioLevel";
export class BarcodeParameter {
    _content;
    _symbology;
    _printHri = false;
    _barDots = 2;
    _barRatioLevel = BarcodeBarRatioLevel.Level0;
    _height = 10;
    get content() {
        return this._content;
    }
    get symbology() {
        return this._symbology;
    }
    get printHri() {
        return this._printHri;
    }
    get barDots() {
        return this._barDots;
    }
    get barRatioLevel() {
        return this._barRatioLevel;
    }
    get height() {
        return this._height;
    }
    constructor(content, symbology) {
        this._content = content;
        this._symbology = symbology;
    }
    setPrintHri(printHri) {
        this._printHri = printHri;
        return this;
    }
    setBarDots(barDots) {
        this._barDots = barDots;
        return this;
    }
    setBarRatioLevel(barRatioLevel) {
        this._barRatioLevel = barRatioLevel;
        return this;
    }
    setHeight(height) {
        this._height = height;
        return this;
    }
}
