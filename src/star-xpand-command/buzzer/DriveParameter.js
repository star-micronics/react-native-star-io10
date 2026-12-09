import { Channel } from "./Channel";
export class DriveParameter {
    _channel = Channel.No1;
    _repeat = 1;
    _onTime = 200;
    _offTime = 200;
    get channel() {
        return this._channel;
    }
    get repeat() {
        return this._repeat;
    }
    get onTime() {
        return this._onTime;
    }
    get offTime() {
        return this._offTime;
    }
    setChannel(channel) {
        this._channel = channel;
        return this;
    }
    setRepeat(repeat) {
        this._repeat = repeat;
        return this;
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
