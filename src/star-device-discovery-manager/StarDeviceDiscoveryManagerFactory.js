import { NativeModules } from "react-native";
import { StarDeviceDiscoveryManager } from "./StarDeviceDiscoveryManager";
import { StarIO10ErrorFactory } from "../star-io10-error/StarIO10ErrorFactory";
export class StarDeviceDiscoveryManagerFactory {
    static async create(interfaceTypes) {
        let nativeObject = await NativeModules.StarDeviceDiscoveryManagerWrapper.init(interfaceTypes).catch(async (nativeError) => {
            let error = await StarIO10ErrorFactory.create(nativeError.code);
            throw error;
        });
        return new StarDeviceDiscoveryManager(interfaceTypes, nativeObject);
    }
}
