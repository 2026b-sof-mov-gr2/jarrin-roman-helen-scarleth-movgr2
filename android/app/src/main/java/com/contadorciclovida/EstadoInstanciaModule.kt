package com.contadorciclovida

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class EstadoInstanciaModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

  // Nombre con el que se usa desde JavaScript.
  override fun getName(): String = "EstadoInstancia"

  @ReactMethod
  fun guardarCount(valor: Double) {
    val actividad = reactApplicationContext.currentActivity as? MainActivity
    actividad?.actualizarCount(valor.toInt())
  }
}