export class ImageParameter {
    _source;
    _effectDiffusion = false;
    _threshold = 127;
    get source() {
        return this._source;
    }
    get effectDiffusion() {
        return this._effectDiffusion;
    }
    get threshold() {
        return this._threshold;
    }
    constructor(source) {
        this._source = source;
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
