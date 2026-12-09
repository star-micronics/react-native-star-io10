export class LedAutomaticBlinkParameter {
    _type;
    _onTime = 100;
    _offTime = 100;
    get type() {
        return this._type;
    }
    get onTime() {
        return this._onTime;
    }
    get offTime() {
        return this._offTime;
    }
    constructor(type) {
        this._type = type;
    }
    setOnTime(onTime) {
        this._onTime = onTime;
        return this;
    }
    setOffTime(offTime) {
        this._offTime = offTime;
        return this;
    }
}
