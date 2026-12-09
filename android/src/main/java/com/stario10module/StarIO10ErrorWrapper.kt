package com.stario10module

import com.facebook.react.bridge.*
import com.starmicronics.stario10.StarPrinterStatus
import com.starmicronics.stario10.*


class StarIO10ErrorWrapper internal constructor(context: ReactApplicationContext) :
    ReactContextBaseJavaModule(context) {
    override fun getName(): String {
        return "StarIO10ErrorWrapper"
    }

    @ReactMethod
    fun getType(identifier: String, promise: Promise) {
        val type = when (val instance = InstanceManager.get(identifier)) {
            is StarIO10ArgumentException -> "Argument"
            is StarIO10BadResponseException -> "BadResponse"
            is StarIO10CommunicationException -> "Communication"
            is StarIO10IllegalHostDeviceStateException -> "IllegalDeviceState"
            is StarIO10InUseException -> "InUse"
            is StarIO10InvalidOperationException -> "InvalidOperation"
            is StarIO10NotFoundException -> "NotFound"
            is StarIO10UnknownException -> "Unknown"
            is StarIO10UnprintableException -> "Unprintable"
            is StarIO10UnsupportedModelException -> "UnsupportedModel"
            is StarIO10AuthenticationException -> "Authentication"
            is StarIO10ServerCommunicationException -> "ServerCommunication"
            is StarIO10MemoryAllocationFailedException -> "MemoryAllocationFailed"
            else -> {
                // StarIO10ExceptionでないそのExceptionはそのままThrowする
                if (instance is Exception) {
                    promise.reject("SYSTEM_ERR_CODE", instance.message, instance)
                }

                // Exceptionでない場合はおかしい
                promise.reject(ReactNoCrashSoftException("Exception is not defined"))
                return
            }
        }

        promise.resolve(type)
    }

    @ReactMethod
    fun getMessage(identifier: String, promise: Promise) {
        val exception = InstanceManager.get(identifier)

        if (exception is Exception) {
            promise.resolve(exception.message)
        } else {
            promise.reject(ReactNoCrashSoftException("Not found $identifier identifier"))
        }
    }

    @ReactMethod
    fun getErrorCode(identifier: String, promise: Promise) {
        when (val exception = InstanceManager.get(identifier)) {
            is StarIO10Exception -> promise.resolve(exception.errorCode.value)
            is Exception -> promise.resolve(null)
            else -> promise.reject(ReactNoCrashSoftException("Not found $identifier identifier"))
        }
    }

    @ReactMethod
    fun getStatus(identifier: String, promise: Promise) {
        val exception = InstanceManager.get(identifier)

        var status: StarPrinterStatus? = null

        if (exception is StarIO10UnprintableException) {
            status = exception.status
        }

        if (status == null) {
            promise.reject(ReactNoCrashSoftException("status is null."))
            return
        }

        val statusIdentifier = InstanceManager.set(status)
        promise.resolve(statusIdentifier)
    }

    @ReactMethod
    fun dispose(identifier: String, promise: Promise) {
        InstanceManager.remove(identifier)

        promise.resolve(0)
    }
}

