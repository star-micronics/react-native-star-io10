import { NativeModules } from "react-native";
import { StarIO10UnknownError } from "../star-io10-error/StarIO10UnknownError";
import { StarSpoolJobStatusFactory } from "./StarSpoolJobStatusFactory";
export class StarSpoolJobStatusListFactory {
    static async create(nativeStatusList) {
        let statusList = [];
        try {
            let statusListObject = await NativeModules.StarSpoolJobStatusListWrapper.getJobStatusList(nativeStatusList);
            if (Array.isArray(statusListObject)) {
                for (let i = 0; i < statusListObject.length; i++) {
                    statusList.push(StarSpoolJobStatusFactory.createStatus(statusListObject[i]));
                }
            }
            else {
                throw new StarIO10UnknownError("Type mismatch for statusListObject.");
            }
        }
        catch {
            throw new StarIO10UnknownError("Failed to create an array of Status.");
        }
        finally {
            await NativeModules.StarPrinterStatusWrapper.dispose(nativeStatusList);
        }
        return statusList;
    }
}
