import { InterfaceType } from "./InterfaceType";
export class StarConnectionSettings {
    static FIRST_FOUND_DEVICE = "FirstFoundDevice__DefinedByStar";
    interfaceType = InterfaceType.Unknown;
    identifier = StarConnectionSettings.FIRST_FOUND_DEVICE;
    autoSwitchInterface = true;
}
