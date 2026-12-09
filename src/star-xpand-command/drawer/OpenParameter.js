import { Channel } from "./Channel";
export class OpenParameter {
    _channel = Channel.No1;
    _onTime = 200;
    get channel() {
        return this._channel;
    }
    get onTime() {
        return this._onTime;
    }
    setChannel(channel) {
        this._channel = channel;
        return this;
    }
    setOnTime(onTime) {
        this._onTime = onTime;
        return this;
    }
}
