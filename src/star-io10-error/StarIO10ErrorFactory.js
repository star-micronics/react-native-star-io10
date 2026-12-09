import { NativeModules } from "react-native";
import { StarIO10ArgumentError } from "./StarIO10ArgumentError";
import { StarIO10BadResponseError } from "./StarIO10BadResponseError";
import { StarIO10CommunicationError } from "./StarIO10CommunicationError";
import { StarIO10IllegalDeviceStateError } from "./StarIO10IllegalDeviceStateError";
import { StarIO10InUseError } from "./StarIO10InUseError";
import { StarIO10InvalidOperationError } from "./StarIO10InvalidOperationError";
import { StarIO10NotFoundError } from "./StarIO10NotFoundError";
import { StarIO10UnknownError } from "./StarIO10UnknownError";
import { StarIO10UnprintableError } from "./StarIO10UnprintableError";
import { StarIO10UnsupportedModelError } from "./StarIO10UnsupportedModelError";
import { StarIO10AuthenticationError } from "./StarIO10AuthenticationError";
import { StarIO10ServerCommunicationError } from "./StarIO10ServerCommunicationError";
import { StarIO10MemoryAllocationFailedError } from "./StarIO10MemoryAllocationFailedError";
import { StarPrinterStatusFactory } from "../star-printer-status/StarPrinterStatusFactory";
export class StarIO10ErrorFactory {
    static async create(identifier) {
        let error;
        try {
            let type = await NativeModules.StarIO10ErrorWrapper.getType(identifier);
            let message = await NativeModules.StarIO10ErrorWrapper.getMessage(identifier);
            let errorCode = await NativeModules.StarIO10ErrorWrapper.getErrorCode(identifier);
            error = await StarIO10ErrorFactory._buildObject(identifier, type, message, errorCode);
        }
        catch (e) {
            if (e.code === "SYSTEM_ERR_CODE") {
                error = e;
            }
            else {
                error = new StarIO10UnknownError("Failed to create Error.");
            }
        }
        finally {
            await NativeModules.StarIO10ErrorWrapper.dispose(identifier);
        }
        return error;
    }
    static async _buildObject(identifier, type, message, errorCode) {
        let error;
        switch (type) {
            case "Argument":
                error = new StarIO10ArgumentError(message, errorCode);
                break;
            case "BadResponse":
                error = new StarIO10BadResponseError(message, errorCode);
                break;
            case "Communication":
                error = new StarIO10CommunicationError(message, errorCode);
                break;
            case "IllegalDeviceState":
                error = new StarIO10IllegalDeviceStateError(message, errorCode);
                break;
            case "InUse":
                error = new StarIO10InUseError(message, errorCode);
                break;
            case "InvalidOperation":
                error = new StarIO10InvalidOperationError(message, errorCode);
                break;
            case "NotFound":
                error = new StarIO10NotFoundError(message, errorCode);
                break;
            case "Unknown":
                error = new StarIO10UnknownError(message, errorCode);
                break;
            case "Unprintable": {
                let status;
                try {
                    let nativeStatus = await NativeModules.StarIO10ErrorWrapper.getStatus(identifier);
                    status = await StarPrinterStatusFactory.create(nativeStatus);
                }
                catch {
                    status = undefined;
                }
                error = new StarIO10UnprintableError(message, errorCode, status);
                break;
            }
            case "UnsupportedModel":
                error = new StarIO10UnsupportedModelError(message, errorCode);
                break;
            case "Authentication":
                error = new StarIO10AuthenticationError(message, errorCode);
                break;
            case "ServerCommunication":
                error = new StarIO10ServerCommunicationError(message, errorCode);
                break;
            case "MemoryAllocationFailed":
                error = new StarIO10MemoryAllocationFailedError(message, errorCode);
                break;
            default:
                error = new StarIO10UnknownError("Failed to create Error.");
                break;
        }
        return error;
    }
}
