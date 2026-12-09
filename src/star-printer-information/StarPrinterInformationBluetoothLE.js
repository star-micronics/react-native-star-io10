export class StarPrinterInformationBluetoothLE {
    _address;
    _deviceName;
    _rssi = undefined;
    get address() {
        return this._address;
    }
    get deviceName() {
        return this._deviceName;
    }
    get rssi() {
        return this._rssi;
    }
}
