export class PageModeImageParameter {
    _source;
    _x;
    _y;
    _width;
    _effectDiffusion = false;
    _threshold = 127;
    get source() {
        return this._source;
    }
    get x() {
        return this._x;
    }
    get y() {
        return this._y;
    }
    get width() {
        return this._width;
    }
    get effectDiffusion() {
        return this._effectDiffusion;
    }
    get threshold() {
        return this._threshold;
    }
    constructor(source, x, y, width) {
        this._source = source;
        this._x = x;
        this._y = y;
        this._width = width;
    }
    setEffectDiffusion(effectDiffusion) {
        this._effectDiffusion = effectDiffusion;
        return this;
    }
    setThreshold(threshold) {
        this._threshold = threshold;
        return this;
    }
}
