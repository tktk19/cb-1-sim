# 音: 鳴らしたものが記録に残る (内蔵の BGM・MML・単音)
import time
cb_play_midi("@bgm/battle-theme", True)
cb_play("T200 O5 L8 CDEFG")
cb_tone(880, 100)
time.sleep_ms(500)
cb_play_midi()
print("ok")
