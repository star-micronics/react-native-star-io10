import { NativeModules } from "react-native";
import { StarIO10ErrorFactory } from "../star-io10-error/StarIO10ErrorFactory";
import { StarIO10UnknownError } from "../star-io10-error/StarIO10UnknownError";
import { StarPrinterSetting } from "./StarPrinterSetting";
import { StarPrinterSettingFirmwareFactory } from "./star-printer-setting-firmware/StarPrinterSettingFirmwareFactory";
import { StarPrinterSettingMaintenanceFactory } from "./star-printer-setting-maintenance/StarPrinterSettingMaintenanceFactory";
export class StarPrinterSettingFactory {
    static async create(nativeSetting, nativeStarPrinter) {
        if (nativeSetting == null || nativeSetting === undefined) {
            return undefined;
        }
        let setting = new StarPrinterSetting();
        try {
            let nativeFirmware = await NativeModules.StarPrinterSettingFirmwareWrapper.init(nativeStarPrinter).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
            setting._firmware = await StarPrinterSettingFirmwareFactory.create(nativeFirmware, nativeStarPrinter);
            if (setting._firmware != null && setting._firmware !== undefined) {
                setting._firmware._isUpdatable =
                    await NativeModules.StarPrinterSettingFirmwareWrapper.getIsUpdatableProp(nativeStarPrinter).catch(async (nativeError) => {
                        let error = await StarIO10ErrorFactory.create(nativeError.code);
                        throw error;
                    });
            }
            let nativeMaintenance = await NativeModules.StarPrinterSettingMaintenanceWrapper.init(nativeStarPrinter).catch(async (nativeError) => {
                let error = await StarIO10ErrorFactory.create(nativeError.code);
                throw error;
            });
            setting._maintenance = await StarPrinterSettingMaintenanceFactory.create(nativeMaintenance, nativeStarPrinter);
            setting._printerIdentifier = nativeStarPrinter;
        }
        catch {
            throw new StarIO10UnknownError("Failed to create StarPrinterSetting.");
        }
        finally {
            await NativeModules.StarPrinterSettingWrapper.dispose(nativeSetting);
        }
        return setting;
    }
}
