export class FirmwareUpdateDelegate {
    _onEventSet = () => { };
    _onFirmwareUpdateProgress = () => { };
    _onFirmwareUpdateTransmitComplete = () => { };
    _onFirmwareUpdateError = () => { };
    set onFirmwareUpdateProgress(value) {
        this._onFirmwareUpdateProgress = value;
        this._onEventSet();
    }
    get onFirmwareUpdateProgress() {
        return this._onFirmwareUpdateProgress;
    }
    set onFirmwareUpdateTransmitComplete(value) {
        this._onFirmwareUpdateTransmitComplete = value;
        this._onEventSet();
    }
    get onFirmwareUpdateTransmitComplete() {
        return this._onFirmwareUpdateTransmitComplete;
    }
    set onFirmwareUpdateError(value) {
        this._onFirmwareUpdateError = value;
        this._onEventSet();
    }
    get onFirmwareUpdateError() {
        return this._onFirmwareUpdateError;
    }
}
