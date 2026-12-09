export class LabelParameter {
    _enable = true;
    get enable() {
        return this._enable;
    }
    setEnable(enable) {
        this._enable = enable;
        return this;
    }
}
