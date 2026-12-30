package com.contadorciclovida

import android.content.res.Configuration
import android.os.Bundle
import android.util.Log
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate

class MainActivity : ReactActivity() {

  companion object {
    private const val TAG = "CicloVida"

    // Cuantas Activities se han creado en este proceso.
    private var totalInstancias = 0
  }

  // #1 es la primera Activity del proceso, #2 la segunda, etc.
  // Si aumenta al girar, Android destruyo la anterior y creo una nueva.
  private val idInstancia = "#${++totalInstancias}"

  private fun registrar(evento: String) {
    Log.d(TAG, "[$idInstancia] $evento")
  }

  override fun getMainComponentName(): String = "ContadorCicloVida"

  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName)

  // ---------- Fase 1: creacion ----------

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    val origen = if (savedInstanceState == null) "sin Bundle" else "con Bundle"
    registrar("onCreate ($origen)")
  }

  override fun onStart() {
    super.onStart()
    registrar("onStart")
  }

  override fun onResume() {
    super.onResume()
    registrar("onResume")
  }

  // ---------- Fase 2: pausa ----------

  override fun onPause() {
    super.onPause()
    registrar("onPause")
  }

  override fun onStop() {
    super.onStop()
    registrar("onStop")
  }

  // ---------- Fase 3: destruccion y reinicio ----------

  override fun onDestroy() {
    super.onDestroy()
    registrar("onDestroy")
  }

  override fun onRestart() {
    super.onRestart()
    registrar("onRestart")
  }

  // ---------- Estado de instancia ----------

  override fun onSaveInstanceState(outState: Bundle) {
    super.onSaveInstanceState(outState)
    registrar("onSaveInstanceState")
  }

  override fun onRestoreInstanceState(savedInstanceState: Bundle) {
    super.onRestoreInstanceState(savedInstanceState)
    registrar("onRestoreInstanceState")
  }

  // ---------- Cambio de configuracion sin destruir la Activity ----------

  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    val orientacion =
        if (newConfig.orientation == Configuration.ORIENTATION_LANDSCAPE) "horizontal"
        else "vertical"
    registrar("onConfigurationChanged ($orientacion)")
  }
}