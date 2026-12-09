export class DriveOneTimeSoundParameter {
    _source;
    _volume = -1;
    get source() {
        return this._source;
    }
    get volume() {
        return this._volume;
    }
    constructor(source) {
        this._source = source;
    }
    setVolume(volume) {
        this._volume = volume;
        return this;
    }
}
