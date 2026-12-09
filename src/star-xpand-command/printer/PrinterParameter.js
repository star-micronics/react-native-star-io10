export class PrinterParameter {
    _templateExtension = undefined;
    get templateExtension() {
        return this._templateExtension;
    }
    setTemplateExtension(templateExtension) {
        this._templateExtension = templateExtension;
        return this;
    }
}
