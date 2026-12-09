import { Pdf417Level } from "./Pdf417Level";
export class Pdf417Parameter {
    _content;
    _column = 3;
    _line = 0;
    _module = 3;
    _aspect = 3;
    _level = Pdf417Level.Ecc1;
    get content() {
        return this._content;
    }
    get column() {
        return this._column;
    }
    get line() {
        return this._line;
    }
    get module() {
        return this._module;
    }
    get aspect() {
        return this._aspect;
    }
    get level() {
        return this._level;
    }
    constructor(content) {
        this._content = content;
    }
    setColumn(column) {
        this._column = column;
        return this;
    }
    setLine(line) {
        this._line = line;
        return this;
    }
    setModule(module) {
        this._module = module;
        return this;
    }
    setAspect(aspect) {
        this._aspect = aspect;
        return this;
    }
    setLevel(level) {
        this._level = level;
        return this;
    }
}
