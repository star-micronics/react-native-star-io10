export class MagnificationParameter {
    _width;
    _height;
    get width() {
        return this._width;
    }
    get height() {
        return this._height;
    }
    constructor(width, height) {
        this._width = width;
        this._height = height;
    }
}
