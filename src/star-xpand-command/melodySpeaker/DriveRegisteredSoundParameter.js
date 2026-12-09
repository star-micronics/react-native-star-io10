export class DriveRegisteredSoundParameter {
    _area;
    _number;
    _volume = -1;
    get area() {
        return this._area;
    }
    get number() {
        return this._number;
    }
    get volume() {
        return this._volume;
    }
    constructor(area, number) {
        this._area = area;
        this._number = number;
    }
    setVolume(volume) {
        this._volume = volume;
        return this;
    }
}
