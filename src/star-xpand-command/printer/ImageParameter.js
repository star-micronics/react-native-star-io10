export class ImageParameter {
    _source;
    _width;
    _effectDiffusion = false;
    _threshold = 127;
    get source() {
        return this._source;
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
    constructor(source, width) {
        this._source = source;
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
