export class TextParameter {
    _width = undefined;
    _widthParameter = undefined;
    get width() {
        return this._width;
    }
    get widthParameter() {
        return this._widthParameter;
    }
    constructor() { }
    setWidth(width, widthParameter = undefined) {
        this._width = width;
        this._widthParameter = widthParameter;
        return this;
    }
}
