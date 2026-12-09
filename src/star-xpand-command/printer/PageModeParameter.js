export class PageModeParameter {
    _templateExtension = undefined;
    get templateExtension() {
        return this._templateExtension;
    }
    setTemplateExtension(templateExtension) {
        this._templateExtension = templateExtension;
        return this;
    }
}
