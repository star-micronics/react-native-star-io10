import { NativeModules } from "react-native";
import { StarIO10UnknownError } from "../../star-io10-error/StarIO10UnknownError";
import { StarPrinterSettingFirmware } from "./StarPrinterSettingFirmware";
export class StarPrinterSettingFirmwareFactory {
    static async create(nativeFirmware, nativeStarPrinter) {
        if (nativeFirmware == null || nativeFirmware === undefined) {
            return undefined;
        }
        let firmware = new StarPrinterSettingFirmware();
        try {
            firmware._printerIdentifier = nativeStarPrinter;
        }
        catch {
            throw new StarIO10UnknownError("Failed to create StarPrinterSettingFirmware.");
        }
        finally {
            await NativeModules.StarPrinterSettingFirmwareWrapper.dispose(nativeFirmware);
        }
        return firmware;
    }
}
