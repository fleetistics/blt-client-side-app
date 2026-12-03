package com.pubsafe.blt

import android.content.Context

/**
 * Which splash artwork to show: "a" (default, radar + badge) or "b" (alternate full-screen image).
 * The JS app saves the choice here (SplashVariantModule); it is read natively before JS starts, so a
 * change applies on the next launch. iOS stores the same key in UserDefaults (see AppDelegate.swift).
 */
object SplashVariant {
  const val A = "a"
  const val B = "b"
  private const val PREFS = "blt_splash"
  private const val KEY = "splashVariant"

  private fun prefs(context: Context) =
    context.applicationContext.getSharedPreferences(PREFS, Context.MODE_PRIVATE)

  /** The saved variant, always read fresh (never cached): the splash is shown on every Activity start, and JS re-reads it on every reload. */
  fun current(context: Context): String = if (prefs(context).getString(KEY, A) == B) B else A

  fun save(context: Context, variant: String) {
    prefs(context).edit().putString(KEY, if (variant == B) B else A).apply()
  }
}
