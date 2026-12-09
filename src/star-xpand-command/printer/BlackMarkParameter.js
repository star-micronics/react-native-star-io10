import { BlackMarkPosition } from "./BlackMarkPosition";
export class BlackMarkParameter {
    _enable = true;
    _position = BlackMarkPosition.Back;
    get enable() {
        return this._enable;
    }
    get position() {
        return this._position;
    }
    setEnable(enable) {
        this._enable = enable;
        return this;
    }
    setPosition(position) {
        this._position = position;
        return this;
    }
}
