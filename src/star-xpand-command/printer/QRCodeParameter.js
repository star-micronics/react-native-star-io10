import { QRCodeModel } from "./QRCodeModel";
import { QRCodeLevel } from "./QRCodeLevel";
export class QRCodeParameter {
    _content;
    _model = QRCodeModel.Model2;
    _level = QRCodeLevel.L;
    _cellSize = 3;
    get content() {
        return this._content;
    }
    get model() {
        return this._model;
    }
    get level() {
        return this._level;
    }
    get cellSize() {
        return this._cellSize;
    }
    constructor(content) {
        this._content = content;
    }
    setModel(model) {
        this._model = model;
        return this;
    }
    setLevel(level) {
        this._level = level;
        return this;
    }
    setCellSize(cellSize) {
        this._cellSize = cellSize;
        return this;
    }
}
