import { NativeModules } from "react-native";
import { NativeObject } from "../../NativeObject";
import { StarIO10ErrorFactory } from "../../star-io10-error/StarIO10ErrorFactory";
export class StarPrinterSettingMaintenance extends NativeObject {
    _printerIdentifier = undefined;
    async getInformation() {
        await this._initNativeObject();
        let information = await NativeModules.StarPrinterSettingMaintenanceWrapper.getInformation(this._nativeObject).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        let result = new Map();
        for (let key of Object.keys(information)) {
            result.set(key, information[key]);
        }
        return result;
    }
    async resetInformation(types) {
        await this._initNativeObject();
        await NativeModules.StarPrinterSettingMaintenanceWrapper.resetInformation(this._nativeObject, types).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
    }
    async dispose() {
        await this._initNativeObject();
        await this._disposeNativeObject();
    }
    async _initNativeObjectImpl() {
        return await NativeModules.StarPrinterSettingMaintenanceWrapper.init(this._printerIdentifier);
    }
    async _disposeNativeObjectImpl(nativeObject) {
        await NativeModules.StarPrinterSettingMaintenanceWrapper.dispose(nativeObject);
    }
}
