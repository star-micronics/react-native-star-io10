import { NativeModules } from "react-native";
import { NativeObject } from "../NativeObject";
export class StarPrinterSetting extends NativeObject {
    _printerIdentifier = undefined;
    _firmware = undefined;
    _maintenance = undefined;
    get firmware() {
        return this._firmware;
    }
    get maintenance() {
        return this._maintenance;
    }
    async dispose() {
        await this._initNativeObject();
        await this._firmware?.dispose();
        this._firmware = undefined;
        await this._maintenance?.dispose();
        this._maintenance = undefined;
        await this._disposeNativeObject();
    }
    async _initNativeObjectImpl() {
        return await NativeModules.StarPrinterSettingWrapper.init(this._printerIdentifier);
    }
    async _disposeNativeObjectImpl(nativeObject) {
        await NativeModules.StarPrinterSettingWrapper.dispose(nativeObject);
    }
}
