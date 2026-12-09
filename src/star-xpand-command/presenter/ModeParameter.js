export class ModeParameter {
    _loop = false;
    _hold = false;
    _retract = false;
    _holdTime = 0;
    get loop() {
        return this._loop;
    }
    get hold() {
        return this._hold;
    }
    get retract() {
        return this._retract;
    }
    get holdTime() {
        return this._holdTime;
    }
    setLoop(loop) {
        this._loop = loop;
        return this;
    }
    setHold(hold) {
        this._hold = hold;
        return this;
    }
    setRetract(retract) {
        this._retract = retract;
        return this;
    }
    setHoldTime(holdTime) {
        this._holdTime = holdTime;
        return this;
    }
}
