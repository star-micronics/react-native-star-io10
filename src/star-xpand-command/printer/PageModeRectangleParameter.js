import { LineStyle } from "./LineStyle";
export class PageModeRectangleParameter {
    _x;
    _y;
    _width;
    _height;
    _thickness = 0.25;
    _roundCorner = false;
    _cornerRadius = 0.0;
    _lineStyle = LineStyle.Single;
    get x() {
        return this._x;
    }
    get y() {
        return this._y;
    }
    get width() {
        return this._width;
    }
    get height() {
        return this._height;
    }
    get thickness() {
        return this._thickness;
    }
    get roundCorner() {
        return this._roundCorner;
    }
    get cornerRadius() {
        return this._cornerRadius;
    }
    get lineStyle() {
        return this._lineStyle;
    }
    constructor(x, y, width, height) {
        this._x = x;
        this._y = y;
        this._width = width;
        this._height = height;
    }
    setThickness(thickness) {
        this._thickness = thickness;
        return this;
    }
    setRoundCorner(roundCorner) {
        this._roundCorner = roundCorner;
        return this;
    }
    setCornerRadius(cornerRadius) {
        this._cornerRadius = cornerRadius;
        return this;
    }
    setLineStyle(lineStyle) {
        this._lineStyle = lineStyle;
        return this;
    }
}
