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
    private const val CLAVE_COUNT = "count"

    // Cuantas Activities se han creado en este proceso.
    private var totalInstancias = 0
  }

  // #1 es la primera Activity del proceso, #2 la segunda, etc.
  // Si aumenta al girar, Android destruyo la anterior y creo una nueva.
  private val idInstancia = "#${++totalInstancias}"

  // Copia del contador de JavaScript. Muere junto con esta Activity,
  // por eso hay que guardarla en el Bundle.
  @Volatile private var count = 0

  private fun registrar(evento: String) {
    Log.d(TAG, "[$idInstancia] $evento")
  }

  // La llama EstadoInstanciaModule cada vez que cambia el contador.
  fun actualizarCount(valor: Int) {
    count = valor
  }

  override fun getMainComponentName(): String = "ContadorCicloVida"

  // Entrega a React el valor recuperado, como la prop "countInicial".
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      object : DefaultReactActivityDelegate(this, mainComponentName) {
        override fun getLaunchOptions(): Bundle =
            Bundle().apply { putInt("countInicial", count) }
      }

  // ---------- Fase 1: creacion ----------

  override fun onCreate(savedInstanceState: Bundle?) {
    // Antes de super.onCreate, porque ahi arranca React y pide countInicial.
    count = savedInstanceState?.getInt(CLAVE_COUNT, 0) ?: 0
    super.onCreate(savedInstanceState)
    val origen = if (savedInstanceState == null) "sin Bundle" else "con Bundle"
    registrar("onCreate ($origen, count = $count)")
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
    outState.putInt(CLAVE_COUNT, count)
    registrar("onSaveInstanceState (guardado count = $count)")
  }

  override fun onRestoreInstanceState(savedInstanceState: Bundle) {
    super.onRestoreInstanceState(savedInstanceState)
    val valor = savedInstanceState.getInt(CLAVE_COUNT, 0)
    registrar("onRestoreInstanceState (Bundle trae count = $valor)")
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