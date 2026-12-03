package com.pubsafe.blt

import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.uimanager.ViewManager

/** JS bridge: `launchVariant` constant = what the native splash showed this launch; `setVariant` saves for the next one. */
class SplashVariantModule(private val ctx: ReactApplicationContext) : ReactContextBaseJavaModule(ctx) {
  override fun getName() = "SplashVariant"

  override fun getConstants(): Map<String, Any> =
    mapOf("launchVariant" to SplashVariant.current(ctx))

  @ReactMethod
  fun setVariant(variant: String) = SplashVariant.save(ctx, variant)
}

class SplashVariantPackage : ReactPackage {
  override fun createNativeModules(reactContext: ReactApplicationContext): List<NativeModule> =
    listOf(SplashVariantModule(reactContext))

  override fun createViewManagers(reactContext: ReactApplicationContext): List<ViewManager<*, *>> =
    emptyList()
}
