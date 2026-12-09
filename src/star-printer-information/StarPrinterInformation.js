import { StarPrinterModel } from "../StarPrinterModel";
import { StarPrinterEmulation } from "../StarPrinterEmulation";
import { StarPrinterInformationDetail } from "./StarPrinterInformationDetail";
export class StarPrinterInformation {
    _model = StarPrinterModel.Unknown;
    _emulation = StarPrinterEmulation.Unknown;
    _detail = new StarPrinterInformationDetail();
    _reserved = new Map();
    get model() {
        return this._model;
    }
    get emulation() {
        return this._emulation;
    }
    get detail() {
        return this._detail;
    }
    get reserved() {
        return this._reserved;
    }
}
