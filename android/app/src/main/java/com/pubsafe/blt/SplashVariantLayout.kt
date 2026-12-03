package com.pubsafe.blt

import android.content.Context
import android.util.AttributeSet
import android.view.View
import android.widget.FrameLayout

/** Root of launch_screen.xml: shows either the default artwork (splash_variant_a) or the alternate image (splash_variant_b). */
class SplashVariantLayout @JvmOverloads constructor(
  context: Context,
  attrs: AttributeSet? = null
) : FrameLayout(context, attrs) {

  override fun onFinishInflate() {
    super.onFinishInflate()
    val b = SplashVariant.current(context) == SplashVariant.B
    findViewById<View>(R.id.splash_variant_a)?.visibility = if (b) GONE else VISIBLE
    findViewById<View>(R.id.splash_variant_b)?.visibility = if (b) VISIBLE else GONE
  }
}
