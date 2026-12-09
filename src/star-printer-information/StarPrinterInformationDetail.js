import { StarPrinterInformationLan } from "./StarPrinterInformationLan";
import { StarPrinterInformationBluetooth } from "./StarPrinterInformationBluetooth";
import { StarPrinterInformationBluetoothLE } from "./StarPrinterInformationBluetoothLE";
import { StarPrinterInformationUsb } from "./StarPrinterInformationUsb";
export class StarPrinterInformationDetail {
    _lan = new StarPrinterInformationLan();
    _bluetooth = new StarPrinterInformationBluetooth();
    _bluetoothLE = new StarPrinterInformationBluetoothLE();
    _usb = new StarPrinterInformationUsb();
    get lan() {
        return this._lan;
    }
    get bluetooth() {
        return this._bluetooth;
    }
    get bluetoothLE() {
        return this._bluetoothLE;
    }
    get usb() {
        return this._usb;
    }
}
