import { LineStyle } from "./LineStyle";
export class PageModeRuledLineParameter {
    _xStart;
    _yStart;
    _xEnd;
    _yEnd;
    _thickness = 0.25;
    _lineStyle = LineStyle.Single;
    get xStart() {
        return this._xStart;
    }
    get yStart() {
        return this._yStart;
    }
    get xEnd() {
        return this._xEnd;
    }
    get yEnd() {
        return this._yEnd;
    }
    get thickness() {
        return this._thickness;
    }
    get lineStyle() {
        return this._lineStyle;
    }
    constructor(xStart, yStart, xEnd, yEnd) {
        this._xStart = xStart;
        this._yStart = yStart;
        this._xEnd = xEnd;
        this._yEnd = yEnd;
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
