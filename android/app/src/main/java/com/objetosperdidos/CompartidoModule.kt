package com.objetosperdidos

import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableMap

class CompartidoModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

  init {
    IntentCompartido.modulo = this
  }

  override fun getName() = "CompartidoModule"

  /* App cerrada: JavaScript pide el dato que llegó en onCreate */
  @ReactMethod
  fun obtenerPendiente(promise: Promise) {
    promise.resolve(IntentCompartido.tomarPendiente())
  }

  /* Requeridos por NativeEventEmitter */
  @ReactMethod
  fun addListener(eventName: String) {}

  @ReactMethod
  fun removeListeners(count: Double) {}
  
  /* ¿JavaScript ya está corriendo? (app abierta) */
  fun estaActivo(): Boolean = reactApplicationContext.hasActiveReactInstance()

  /* App abierta: envía el dato como evento */
  fun emitir(datos: WritableMap) {
    reactApplicationContext.emitDeviceEvent("datoCompartido", datos)
  }
}