import { NativeModules } from "react-native";
import { StarIO10UnknownError } from "../../star-io10-error/StarIO10UnknownError";
import { StarPrinterSettingMaintenance } from "./StarPrinterSettingMaintenance";
export class StarPrinterSettingMaintenanceFactory {
    static async create(nativeMaintenance, nativeStarPrinter) {
        if (nativeMaintenance == null || nativeMaintenance === undefined) {
            return undefined;
        }
        let maintenance = new StarPrinterSettingMaintenance();
        try {
            maintenance._printerIdentifier = nativeStarPrinter;
        }
        catch {
            throw new StarIO10UnknownError("Failed to create StarPrinterSettingMaintenance.");
        }
        finally {
            await NativeModules.StarPrinterSettingMaintenanceWrapper.dispose(nativeMaintenance);
        }
        return maintenance;
    }
}
