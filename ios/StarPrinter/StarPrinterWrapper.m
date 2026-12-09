#import "StarPrinterWrapper.h"
#import <React/RCTLog.h>
#import "StarObjectManager.h"
#import "StarIO10ValueConverter.h"
#import "EventParameter.h"

@interface StarPrinterWrapper()

@property(assign, nonatomic) StarObjectManager *objManager;

@end


@implementation StarPrinterWrapper

- (instancetype)init
{
    self = [super init];
    if (self) {
        _objManager = StarObjectManager.sharedManager;
    }
    return self;
}

+ (BOOL)requiresMainQueueSetup
{
    return NO;
}


RCT_EXPORT_MODULE()

RCT_REMAP_METHOD(init,
                 createWithResolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [[STARIO10StarPrinter alloc] initWithConnectionSettings:[[STARIO10StarConnectionSettings alloc]
                                                                                            initWithInterfaceType:STARIO10InterfaceTypeUnknown
                                                                                            identifier:STARIO10StarConnectionSettingsFirstFoundDevice
                                                                                            autoSwitchInterface:false]];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to create object.", nil);
        return;
    }
    
    NSString *objID = [_objManager add:printer];
    resolve(objID);
}

RCT_REMAP_METHOD(dispose,
                 disposeWithNativeObject:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    [_objManager remove:objID];
    resolve(nil);
}

#pragma mark -

RCT_REMAP_METHOD(activatePrinterDelegate,
                 activatePrinterDelegateWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    printer.printerDelegate = self;
}

RCT_REMAP_METHOD(activateDrawerDelegate,
                 activateDrawerDelegateWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    printer.drawerDelegate = self;
}

RCT_REMAP_METHOD(activateInputDeviceDelegate,
                 activateInputDeviceDelegateWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    printer.inputDeviceDelegate = self;
}

RCT_REMAP_METHOD(activateDisplayDelegate,
                 activateDisplayDelegateWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    printer.displayDelegate = self;
}

RCT_REMAP_METHOD(activatePrintProgressDelegate,
                 activatePrintProgressDelegateWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    printer.printProgressDelegate = self;
    
    resolve(nil);
}

#pragma mark -

RCT_REMAP_METHOD(getModel,
                 getModelWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    NSString *result = [StarIO10ValueConverter toStringFromStarPrinterModel:printer.information.model];
    
    resolve(result);
}

RCT_REMAP_METHOD(getEmulation,
                 getEmulationWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    NSString *result = [StarIO10ValueConverter toStringFromStarPrinterEmulation:printer.information.emulation];
    
    resolve(result);
}

RCT_REMAP_METHOD(getReserved,
                 getReservedWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }

    resolve([StarIO10ValueConverter toJSNamingDictionary:printer.information.reserved]);
}

#pragma mark -

RCT_REMAP_METHOD(open,
                 openWithObjectIdentifier:(nonnull NSString *)objID
                 interfaceType:(nonnull NSString *)interfaceType
                 identifier:(nonnull NSString *)identifier
                 openTimeout:(nonnull NSNumber *)openTimeout
                 autoSwitchInterface:(BOOL)autoSwitchInterface
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10InterfaceType nativeInterfaceType = [StarIO10ValueConverter toInterfaceType:interfaceType];
    
    printer.connectionSettings.identifier = identifier;
    printer.connectionSettings.interfaceType = nativeInterfaceType;
    printer.connectionSettings.autoSwitchInterface = autoSwitchInterface;

    STARIO10OpenOptions *options = [[STARIO10OpenOptions alloc] init];
    options.timeout = openTimeout.integerValue;

    [printer openWithOptions:options completion:^(NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            resolve(nil);
        }
    }];
}

RCT_REMAP_METHOD(write,
                 writeWithObjectIdentifier:(nonnull NSString *)objID
                 dataArray:(nonnull NSArray<NSNumber *> *)dataArray
                 timeout:(nonnull NSNumber *)timeout
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    NSData *data = [StarIO10ValueConverter toData:dataArray];
        
    [printer writeWithData:data timeout:timeout.integerValue completion:^(NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            resolve(nil);
        }
    }];
}

RCT_REMAP_METHOD(read,
                 readWithObjectIdentifier:(nonnull NSString *)objID
                 size:(nonnull NSNumber *)size
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    [printer readWithSize:size.integerValue completion:^(NSData * data, NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            NSArray<NSNumber *> *numberArray = [StarIO10ValueConverter toNumberArray:data];
            resolve(numberArray);
        }
    }];
}

RCT_REMAP_METHOD(printRawData,
                 printRawDataWithObjectIdentifier:(nonnull NSString *)objID
                 dataArray:(nonnull NSArray<NSNumber *> *)dataArray
                 printTimeout:(nonnull NSNumber *)printTimeout
                 enableCheckStatus:(BOOL)enableCheckStatus
                 requestId:(nullable NSString *)requestId
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    NSData *data = [StarIO10ValueConverter toData:dataArray];
    
    STARIO10PrintOptions *options = [[STARIO10PrintOptions alloc] init];
    options.timeout = printTimeout.integerValue;
    options.enableCheckStatus = enableCheckStatus;
    options.requestId = requestId;

    [printer printWithRaw:data options:options completion:^(NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            resolve(nil);
        }
    }];
}

RCT_REMAP_METHOD(print,
                 printWithObjectIdentifier:(nonnull NSString *)objID
                 code:(nonnull NSString *)code
                 template:(nullable NSString *)template
                 printTimeout:(nonnull NSNumber *)printTimeout
                 enableCheckStatus:(BOOL)enableCheckStatus
                 requestId:(nullable NSString *)requestId
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10PrintOptions *options = [[STARIO10PrintOptions alloc] init];
    options.template = template;
    options.timeout = printTimeout.integerValue;
    options.enableCheckStatus = enableCheckStatus;
    options.requestId = requestId;

    [printer printWithCommand:code options:options completion:^(NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            resolve(nil);
        }
    }];
}

RCT_REMAP_METHOD(spoolPrint,
                 spoolPrintWithObjectIdentifier:(nonnull NSString *)objID
                 code:(nonnull NSString *)code
                 template:(nullable NSString *)template
                 isRetryEnabled:(BOOL)isRetryEnabled
                 retryTimeout:(nonnull NSNumber *)retryTimeout
                 note:(NSString *)note
                 printTimeout:(nonnull NSNumber *)printTimeout
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10SpoolPrintOptions *options = [[STARIO10SpoolPrintOptions alloc] init];
    options.template = template;
    options.timeout = printTimeout.integerValue;

    STARIO10StarSpoolJobSettings *jobSettings = [[STARIO10StarSpoolJobSettings alloc] initWithIsRetryEnabled:isRetryEnabled
                                                                                                     timeout:retryTimeout.integerValue
                                                                                                        note:note];

    [printer printWithCommand:code starSpoolJobSettings:jobSettings options:options completion:^(NSInteger jobId, NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            resolve([NSNumber numberWithInteger:jobId]);
        }
    }];
}

RCT_REMAP_METHOD(getStatus,
                 getStatusWithObjectIdentifier:(nonnull NSString *)objID
                 getStatusTimeout:(nonnull NSNumber *)getStatusTimeout
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10GetStatusOptions *options = [[STARIO10GetStatusOptions alloc] init];
    options.timeout = getStatusTimeout.integerValue;

    [printer getStatusWithOptions:options completion:^(STARIO10StarPrinterStatus *status, NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            NSString *statusID = [self.objManager add:status];
            resolve(statusID);
        }
    }];
}

RCT_REMAP_METHOD(getSpoolJobStatus,
                 getSpoolJobStatusWithObjectIdentifier:(nonnull NSString *)objID
                 jobId:(nonnull NSNumber *)jobId
                 getStatusTimeout:(nonnull NSNumber *)getStatusTimeout
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10GetSpoolJobStatusOptions *options = [[STARIO10GetSpoolJobStatusOptions alloc] init];
    options.timeout = getStatusTimeout.integerValue;

    [printer getSpoolJobStatusWithJobId:jobId.integerValue options:options completion:^(STARIO10StarSpoolJobStatus *status, NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            NSString *statusID = [self.objManager add:status];
            resolve(statusID);
        }
    }];
}

RCT_REMAP_METHOD(getSpoolJobStatusList,
                 getSpoolJobStatusListWithObjectIdentifier:(nonnull NSString *)objID
                 size:(nonnull NSNumber *)size
                 getStatusTimeout:(nonnull NSNumber *)getStatusTimeout
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10GetSpoolJobStatusListOptions *options = [[STARIO10GetSpoolJobStatusListOptions alloc] init];
    options.timeout = getStatusTimeout.integerValue;

    [printer getSpoolJobStatusListWithSize:size.integerValue options:options completion:^(NSArray<STARIO10StarSpoolJobStatus *> *statusList, NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            NSString *statusListID = [self.objManager add:statusList];
            resolve(statusListID);
        }
    }];
}

RCT_REMAP_METHOD(getStarConfiguration,
                 getStarConfigurationWithObjectIdentifier:(nonnull NSString *)objID
                 password:(NSString *)password
                 starConfigurationTimeout:(nonnull NSNumber *)starConfigurationTimeout
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10GetStarConfigurationOptions *options = [[STARIO10GetStarConfigurationOptions alloc] init];
    options.timeout = starConfigurationTimeout.integerValue;
    options.password = password;

    [printer getStarConfigurationWithOptions:options completion:^(NSString *starConfig, NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            resolve(starConfig);
        }
    }];
}

RCT_REMAP_METHOD(getDefaultStarConfiguration,
                 getDefaultStarConfigurationWithObjectIdentifier:(nonnull NSString *)objID
                 starConfigurationTimeout:(nonnull NSNumber *)starConfigurationTimeout
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10GetStarConfigurationOptions *options = [[STARIO10GetStarConfigurationOptions alloc] init];
    options.timeout = starConfigurationTimeout.integerValue;

    [printer getDefaultStarConfigurationWithOptions:options completion:^(NSString *starConfig, NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            resolve(starConfig);
        }
    }];
}

RCT_REMAP_METHOD(setStarConfiguration,
                 setStarConfigurationWithObjectIdentifier:(nonnull NSString *)objID
                 starConfiguration:(nonnull NSString *)starConfiguration
                 starConfigurationTimeout:(nonnull NSNumber *)starConfigurationTimeout
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    STARIO10SetStarConfigurationOptions *options = [[STARIO10SetStarConfigurationOptions alloc] init];
    options.timeout = starConfigurationTimeout.integerValue;

    [printer setStarConfigurationWithStarConfiguration:starConfiguration options:options completion:^(STARIO10StarConfigurationSetResult result, NSError *error) {
        if (error) {
            NSString *errorID = [self->_objManager add:error];
            reject(errorID, error.localizedDescription, error);
        } else {
            resolve([StarIO10ValueConverter toStringFromStarConfigurationSetResult:result]);
        }
    }];
}

RCT_REMAP_METHOD(close,
                 closeWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    [printer closeWithCompletion:^{
        resolve(nil);
    }];
}

RCT_REMAP_METHOD(getErrorDetail,
                 getErrorDetailWithObjectIdentifier:(nonnull NSString *)objID
                 resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject)
{
    STARIO10StarPrinter *printer = [_objManager getObject:objID];
    
    if (printer == nil) {
        reject(@"Error", @"Fail to get object.", nil);
        return;
    }
    
    NSString *errorDetailID = [self->_objManager add:printer.errorDetail];
    resolve(errorDetailID);
}

#pragma mark - Delegate

- (NSArray<NSString *> *)supportedEvents
{
    return @[kNamePrinterDelegateReady,
             kNamePrinterDelegateError,
             kNamePrinterDelegatePaperReady,
             kNamePrinterDelegatePaperNearEmpty,
             kNamePrinterDelegatePaperEmpty,
             kNamePrinterDelegateCoverOpened,
             kNamePrinterDelegateCoverClosed,
             kNamePrinterDelegateCommunicationError,
             kNameDrawerDelegateOpenCloseSignalSwitched,
             kNameDrawerDelegateCommunicationError,
             kNameDrawerDelegateStatusChanged,
             kNameInputDeviceDelegateConnected,
             kNameInputDeviceDelegateDisconnected,
             kNameInputDeviceDelegateDataReceived,
             kNameInputDeviceDelegateCommunicationError,
             kNameDisplayDelegateConnected,
             kNameDisplayDelegateDisconnected,
             kNameDisplayDelegateCommunicationError,
             kNamePrintProgressDelegateProgress,
             kNamePrintProgressDelegateWaitingForPrinterReady,
             kNamePrintProgressDelegateError
    ];
}

- (void)printer:(STARIO10StarPrinter * _Nonnull)printer communicationErrorDidOccur:(NSError * _Nonnull)error
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    NSString *errorID = [self->_objManager add:error];
    
    if (objID) {
        [self sendEventWithName:kNamePrinterDelegateCommunicationError body:@{kKeyIdentifier: objID, kKeyErrorIdentifier: errorID}];
    }
}

- (void)printerIsReady:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNamePrinterDelegateReady body:@{kKeyIdentifier: objID}];
    }
}

- (void)printerDidHaveError:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNamePrinterDelegateError body:@{kKeyIdentifier: objID}];
    }
}

- (void)printerIsPaperReady:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNamePrinterDelegatePaperReady body:@{kKeyIdentifier: objID}];
    }
}

- (void)printerIsPaperNearEmpty:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNamePrinterDelegatePaperNearEmpty body:@{kKeyIdentifier: objID}];
    }
}

- (void)printerIsPaperEmpty:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNamePrinterDelegatePaperEmpty body:@{kKeyIdentifier: objID}];
    }
}

- (void)printerIsCoverOpen:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNamePrinterDelegateCoverOpened body:@{kKeyIdentifier: objID}];
    }
}

- (void)printerIsCoverClose:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNamePrinterDelegateCoverClosed body:@{kKeyIdentifier: objID}];
    }
}

- (void)drawerWithPrinter:(STARIO10StarPrinter * _Nonnull)printer communicationErrorDidOccur:(NSError * _Nonnull)error
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    NSString *errorID = [self->_objManager add:error];
    
    if (objID) {
        [self sendEventWithName:kNameDrawerDelegateCommunicationError body:@{kKeyIdentifier: objID, kKeyErrorIdentifier: errorID}];
    }
}

- (void)drawerWithPrinter:(STARIO10StarPrinter * _Nonnull)printer didSwitch:(BOOL)openCloseSignal
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNameDrawerDelegateOpenCloseSignalSwitched body:@{kKeyIdentifier: objID, kKeyDraweOpenCloseSognalState: @(openCloseSignal)}];
    }
}

- (void)drawerWithPrinter:(STARIO10StarPrinter * _Nonnull)printer didSwitchStatusDetails:(id <STARIO10StarPrinterStatusDetail> _Nonnull)statusDetails
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    NSDictionary<NSString *, id> *status = [StarIO10ValueConverter toStarPrinterStatusDetailsDictionary:statusDetails];
    
    if (objID) {
        [self sendEventWithName:kNameDrawerDelegateStatusChanged body:@{kKeyIdentifier: objID, kKeyDraweStatus: status}];
    }
}

- (void)inputDeviceWithPrinter:(STARIO10StarPrinter * _Nonnull)printer communicationErrorDidOccur:(NSError * _Nonnull)error
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    NSString *errorID = [self->_objManager add:error];
    
    if (objID) {
        [self sendEventWithName:kNameInputDeviceDelegateCommunicationError body:@{kKeyIdentifier: objID, kKeyErrorIdentifier: errorID}];
    }
}

- (void)inputDeviceDidConnectWithPrinter:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNameInputDeviceDelegateConnected body:@{kKeyIdentifier: objID}];
    }
}

- (void)inputDeviceDidDisconnectWithPrinter:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNameInputDeviceDelegateDisconnected body:@{kKeyIdentifier: objID}];
    }
}

- (void)inputDeviceWithPrinter:(STARIO10StarPrinter * _Nonnull)printer didReceive:(NSData * _Nonnull)data
{
    NSString* objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        NSArray<NSNumber *> *numberArray = [StarIO10ValueConverter toNumberArray:data];
        
        [self sendEventWithName:kNameInputDeviceDelegateDataReceived body:@{kKeyIdentifier: objID, kKeyInputDeviceData: numberArray}];
    }
}

- (void)displayWithPrinter:(STARIO10StarPrinter * _Nonnull)printer communicationErrorDidOccur:(NSError * _Nonnull)error
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    NSString *errorID = [self->_objManager add:error];
    
    if (objID) {
        [self sendEventWithName:kNameDisplayDelegateCommunicationError body:@{kKeyIdentifier: objID, kKeyErrorIdentifier: errorID}];
    }
}

- (void)displayDidConnectWithPrinter:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNameDisplayDelegateConnected body:@{kKeyIdentifier: objID}];
    }
}

- (void)displayDidDisconnectWithPrinter:(STARIO10StarPrinter * _Nonnull)printer
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        [self sendEventWithName:kNameDisplayDelegateDisconnected body:@{kKeyIdentifier: objID}];
    }
}

- (void)printer:(STARIO10StarPrinter * _Nonnull)printer printProgressDidChange:(enum STARIO10PrintProgressStep)step requestId:(NSString * _Nullable)requestId
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    NSString *stepString = [StarIO10ValueConverter toStringFromPrintProgressStep:step];
    
    if (objID) {
        NSMutableDictionary<NSString *, id> *body = [@{kKeyIdentifier: objID, kKeyPrintProgressStep: stepString} mutableCopy];
        body[kKeyRequestId] = requestId;
        
        [self sendEventWithName:kNamePrintProgressDelegateProgress body:body];
    }
}

- (void)printer:(STARIO10StarPrinter * _Nonnull)printer waitingForPrinterReadyDidUpdate:(STARIO10StarPrinterStatus * _Nonnull)status requestId:(NSString * _Nullable)requestId
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    
    if (objID) {
        NSString *statusID = [_objManager add:status];
        
        NSMutableDictionary<NSString *, id> *body = [@{kKeyIdentifier: objID, kKeyStatusIdentifier: statusID} mutableCopy];
        body[kKeyRequestId] = requestId;
        
        [self sendEventWithName:kNamePrintProgressDelegateWaitingForPrinterReady body:body];
    }
}

- (void)printer:(STARIO10StarPrinter * _Nonnull)printer printErrorDidOccur:(NSError * _Nonnull)error step:(enum STARIO10PrintProgressStep)step requestId:(NSString * _Nullable)requestId
{
    NSString *objID = [_objManager getExsitingIdentifier:printer];
    NSString *stepString = [StarIO10ValueConverter toStringFromPrintProgressStep:step];
    
    if (objID) {
        NSString *errorID = [_objManager add:error];
        
        NSMutableDictionary<NSString *, id> *body = [@{kKeyIdentifier: objID, kKeyPrintProgressStep: stepString, kKeyErrorIdentifier: errorID} mutableCopy];
        body[kKeyRequestId] = requestId;
        
        [self sendEventWithName:kNamePrintProgressDelegateError body:body];
    }
}

@end
