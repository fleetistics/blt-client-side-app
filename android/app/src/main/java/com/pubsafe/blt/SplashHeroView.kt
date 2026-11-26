package com.pubsafe.blt

import android.content.Context
import android.graphics.Canvas
import android.util.AttributeSet
import android.view.View
import com.caverock.androidsvg.SVG

/**
 * Draws the original radar + police badge SVGs (res/raw) as-is, positioned relative to each other
 * in a fixed design space, so the composition looks identical at every screen size.
 */
class SplashHeroView @JvmOverloads constructor(
  context: Context,
  attrs: AttributeSet? = null
) : View(context, attrs) {

  private val radar: SVG? = load(R.raw.radar_only_blue)
  private val badge: SVG? = load(R.raw.police_badge)

  private fun load(res: Int): SVG? =
    try { SVG.getFromResource(context, res) } catch (e: Exception) { null }

  override fun onMeasure(widthSpec: Int, heightSpec: Int) {
    val w = MeasureSpec.getSize(widthSpec)
    val wanted = (w * DESIGN_H / DESIGN_W).toInt()
    val h = when (MeasureSpec.getMode(heightSpec)) {
      MeasureSpec.EXACTLY -> MeasureSpec.getSize(heightSpec)
      MeasureSpec.AT_MOST -> minOf(wanted, MeasureSpec.getSize(heightSpec))
      else -> wanted
    }
    setMeasuredDimension(w, h)
  }

  override fun onDraw(canvas: Canvas) {
    val s = minOf(width / DESIGN_W, height / DESIGN_H)
    val ox = (width - DESIGN_W * s) / 2f
    val oy = (height - DESIGN_H * s) / 2f

    // Each SVG is given a document size in design units, then drawn at its design-space position
    // with one uniform scale -> sizes and positions are identical on every screen.
    fun draw(svg: SVG?, x: Float, y: Float, size: Float) {
      svg ?: return
      svg.setDocumentWidth(size)
      svg.setDocumentHeight(size)
      canvas.save()
      canvas.translate(ox + x * s, oy + y * s)
      canvas.scale(s, s)
      svg.renderToCanvas(canvas)
      canvas.restore()
    }

    draw(radar, 0f, 0f, RADAR_SIZE)
    // Badge overlaps the lower part of the radar (positions in radar design units)
    draw(badge, BADGE_X, BADGE_Y, BADGE_SIZE)
  }

  private companion object {
    const val RADAR_SIZE = 884.5f
    const val DESIGN_W = 884.5f
    const val DESIGN_H = 1136f
    const val BADGE_SIZE = 555.5f // 483 * 1.15
    const val BADGE_X = 159.6f    // keeps the badge centered on the radar (442.25 - 245.8 * 1.15)
    const val BADGE_Y = 579.5f
  }
}
