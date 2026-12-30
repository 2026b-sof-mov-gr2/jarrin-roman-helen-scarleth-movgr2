package com.objetosperdidos

import android.content.Intent
import android.net.Uri
import android.os.Build
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.WritableMap

object IntentCompartido {
  private var pendiente: WritableMap? = null
  var modulo: CompartidoModule? = null

  @Suppress("DEPRECATION")
  fun procesar(intent: Intent?, origen: String) {
    if (intent?.action != Intent.ACTION_SEND) return
    val mime = intent.type ?: return

    val datos = Arguments.createMap()
    datos.putString("mime", mime)
    datos.putString("origen", origen)

    when {
      // Receptor de chismes: text/plain llega en EXTRA_TEXT
      mime.startsWith("text/") -> {
        val texto = intent.getStringExtra(Intent.EXTRA_TEXT) ?: return
        datos.putString("tipo", "texto")
        datos.putString("texto", texto)
      }
      // Lector de imágenes: image/* llega como un Uri en EXTRA_STREAM
      mime.startsWith("image/") -> {
        val uri: Uri? = if (Build.VERSION.SDK_INT >= 33) {
          intent.getParcelableExtra(Intent.EXTRA_STREAM, Uri::class.java)
        } else {
          intent.getParcelableExtra(Intent.EXTRA_STREAM)
        }
        if (uri == null) return
        datos.putString("tipo", "imagen")
        datos.putString("uri", uri.toString())
      }
      else -> return
    }

    // Marca el Intent como procesado para no repetirlo si la Activity se recrea
    intent.action = "procesado"

    val m = modulo
    if (m != null && m.estaActivo()) {
      m.emitir(datos)    // App abierta: se envía al instante a JavaScript
    } else {
      pendiente = datos  // App cerrada: JavaScript lo pedirá al arrancar
    }
  }

  fun tomarPendiente(): WritableMap? {
    val p = pendiente
    pendiente = null
    return p
  }
}