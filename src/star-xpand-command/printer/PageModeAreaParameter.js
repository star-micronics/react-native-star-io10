export class PageModeAreaParameter {
    _width;
    _height;
    _x = 0;
    _y = 0;
    get width() {
        return this._width;
    }
    get height() {
        return this._height;
    }
    get x() {
        return this._x;
    }
    get y() {
        return this._y;
    }
    constructor(width, height) {
        this._width = width;
        this._height = height;
    }
    setX(x) {
        this._x = x;
        return this;
    }
    setY(y) {
        this._y = y;
        return this;
    }
}
