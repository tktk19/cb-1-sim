# ====================================================================
# CircuitBoy Sample 08: Bouncing Ball
# (480x320 全画面ボールバウンド & サウンド)
# ====================================================================
#
# 【ハードウェア情報】
# cb-1 の 4.0 インチ カラー液晶 (480x320) と本体のスピーカー
# を使用します。配線は不要で、そのまま実行できます。
#
# 【使用している cb-1 独自組み込み関数】
# - cb_screen(mode, color)   : 画面モード切替
#                              (1: 全画面 480x320, 0: OS 画面に戻る)
# - cb_cls(color)            : 画面を指定の色でクリア
# - cb_draw_rect(x, y, w, h, color)     : 四角の枠線を描画
# - cb_draw_line(x1, y1, x2, y2, color) : 直線を描画
# - cb_fill_circle(x, y, r, color)      : 塗りつぶした円を描画
# - cb_text(x, y, text, color, size)    : 文字を描画
# - cb_tone(freq, dur)       : 壁に当たったときの効果音
#                              (待たずに次へ進む)
# - cb_get_key()             : 押されたキーを取得 (待たない)
# ====================================================================

import gc
import time

print("Graphics Demo: Bouncing Ball (480x320 Fullscreen)...")

# 480x320 全画面グラフィックスモードへ移行
cb_screen(1, C_BLACK)
time.sleep(0.05)

# 画面クリア（黒）
cb_cls(C_BLACK)

# 画面外枠 (480 x 320) とヘッダー・フッターの描画
cb_draw_rect(0, 0, 480, 320, C_CYAN)
cb_text(16, 6, "CIRCUITBOY BOUNCING BALL (480x320)", C_CYAN, 1)
cb_draw_line(0, 20, 479, 20, C_DARKBLUE)

cb_draw_line(0, 298, 479, 298, C_DARKBLUE)
cb_text(16, 304, "Press [ESC] to Exit  |  Bounce with Sound FX",
    C_LGREY, 1)

# ボールパラメータ
radius = 8
x = 240
y = 160
vx = 5
vy = 4
ball_color = C_YELLOW

# 外枠・セパレータ線の削れを防ぐ安全移動領域
# (ボール描画が枠線に被らない厳密な座標)
MIN_X = 1 + radius       # 9
MAX_X = 478 - radius     # 470
MIN_Y = 21 + radius      # 29
MAX_Y = 297 - radius     # 289

gc.collect()

try:
  while True:
    # キー入力チェック (ノンブロッキング)
    key = cb_get_key()
    if key in ('\x1b', 'q', 'Q', '\x03'):  # ESC, 'q', 'Q', Ctrl+C
      break

    # 前のボールを消去（黒で塗りつぶし上書き）
    cb_fill_circle(x, y, radius, C_BLACK)

    # 座標更新
    x += vx
    y += vy

    bounced = False

    # 左右の壁でバウンド (枠線を上書きしないように位置をクランプ)
    if x <= MIN_X:
      x = MIN_X
      vx = abs(vx)
      bounced = True
      ball_color = C_YELLOW
      cb_tone(700, 20)  # バウンド効果音
    elif x >= MAX_X:
      x = MAX_X
      vx = -abs(vx)
      bounced = True
      ball_color = C_CYAN
      cb_tone(850, 20)

    # 上下の壁でバウンド
    if y <= MIN_Y:
      y = MIN_Y
      vy = abs(vy)
      bounced = True
      ball_color = C_GREEN
      cb_tone(1000, 20)
    elif y >= MAX_Y:
      y = MAX_Y
      vy = -abs(vy)
      bounced = True
      ball_color = C_MAGENTA
      cb_tone(1200, 20)

    # 新しい位置にボールを描画
    cb_fill_circle(x, y, radius, ball_color)

    # フレームウェイト (約50fps)
    time.sleep(0.02)

except KeyboardInterrupt:
  pass

finally:
  cb_tone(0, 0)
  # 通常の OS 画面へ安全復帰
  cb_screen(0)
  print("Graphics Demo Finished.")
