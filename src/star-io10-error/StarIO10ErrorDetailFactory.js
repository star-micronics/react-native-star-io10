import { NativeModules } from "react-native";
import { StarIO10ErrorDetail } from "./StarIO10ErrorDetail";
import { StarIO10ErrorFactory } from "./StarIO10ErrorFactory";
import { InterfaceType } from "../InterfaceType";
export class StarIO10ErrorDetailFactory {
    static async create(identifier) {
        let lanErrorIdentifier = undefined;
        let bluetoothErrorIdentifier = undefined;
        let usbErrorIdentifier = undefined;
        let bluetoothLEErrorIdentifier = undefined;
        try {
            lanErrorIdentifier =
                await NativeModules.StarIO10ErrorDetailWrapper.getAutoSwitchInterfaceLanErrorIdentifier(identifier);
        }
        catch {
            // Do nothing
        }
        try {
            bluetoothErrorIdentifier =
                await NativeModules.StarIO10ErrorDetailWrapper.getAutoSwitchInterfaceBluetoothErrorIdentifier(identifier);
        }
        catch {
            // Do nothing
        }
        try {
            usbErrorIdentifier =
                await NativeModules.StarIO10ErrorDetailWrapper.getAutoSwitchInterfaceUsbErrorIdentifier(identifier);
        }
        catch {
            // Do nothing
        }
        try {
            bluetoothLEErrorIdentifier =
                await NativeModules.StarIO10ErrorDetailWrapper.getAutoSwitchInterfaceBluetoothLEErrorIdentifier(identifier);
        }
        catch {
            // Do nothing
        }
        let openErrors = await StarIO10ErrorDetailFactory._buildObject(lanErrorIdentifier, bluetoothErrorIdentifier, usbErrorIdentifier, bluetoothLEErrorIdentifier);
        await NativeModules.StarIO10ErrorDetailWrapper.dispose(identifier);
        if (lanErrorIdentifier != undefined) {
            await NativeModules.StarIO10ErrorDetailWrapper.dispose(lanErrorIdentifier);
        }
        if (bluetoothErrorIdentifier != undefined) {
            await NativeModules.StarIO10ErrorDetailWrapper.dispose(bluetoothErrorIdentifier);
        }
        if (usbErrorIdentifier != undefined) {
            await NativeModules.StarIO10ErrorDetailWrapper.dispose(usbErrorIdentifier);
        }
        if (bluetoothLEErrorIdentifier != undefined) {
            await NativeModules.StarIO10ErrorDetailWrapper.dispose(bluetoothLEErrorIdentifier);
        }
        return new StarIO10ErrorDetail(openErrors);
    }
    static async _buildObject(lanErrorIdentifier, bluetoothErrorIdentifier, usbErrorIdentifier, bluetoothLEErrorIdentifier) {
        let openErrors = undefined;
        let lanError = undefined;
        let bluetoothError = undefined;
        let usbError = undefined;
        let bluetoothLEError = undefined;
        if (lanErrorIdentifier != undefined) {
            lanError = await StarIO10ErrorFactory.create(lanErrorIdentifier);
        }
        if (bluetoothErrorIdentifier != undefined) {
            bluetoothError = await StarIO10ErrorFactory.create(bluetoothErrorIdentifier);
        }
        if (usbErrorIdentifier != undefined) {
            usbError = await StarIO10ErrorFactory.create(usbErrorIdentifier);
        }
        if (bluetoothLEErrorIdentifier != undefined) {
            bluetoothLEError = await StarIO10ErrorFactory.create(bluetoothLEErrorIdentifier);
        }
        let existsDefinedElement = [
            lanError,
            bluetoothError,
            usbError,
            bluetoothLEError,
        ].some((element) => element != undefined);
        if (existsDefinedElement) {
            openErrors = new Map([
                [InterfaceType.Lan, lanError],
                [InterfaceType.Bluetooth, bluetoothError],
                [InterfaceType.Usb, usbError],
                [InterfaceType.BluetoothLE, bluetoothLEError],
            ]);
        }
        return openErrors;
    }
}
