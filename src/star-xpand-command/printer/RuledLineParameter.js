import { LineStyle } from "./LineStyle";
export class RuledLineParameter {
    _width;
    _x = 0;
    _thickness = 0.25;
    _lineStyle = LineStyle.Single;
    get width() {
        return this._width;
    }
    get x() {
        return this._x;
    }
    get thickness() {
        return this._thickness;
    }
    get lineStyle() {
        return this._lineStyle;
    }
    constructor(width) {
        this._width = width;
    }
    setX(x) {
        this._x = x;
        return this;
    }
    setThickness(thickness) {
        this._thickness = thickness;
        return this;
    }
    setLineStyle(lineStyle) {
        this._lineStyle = lineStyle;
        return this;
    }
}
