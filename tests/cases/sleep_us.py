# time.sleep_us は仮想の時計でも返る (2026-12-16 まで返らなかった)
import time
t = time.ticks_us()
time.sleep_us(100)
print("a", time.ticks_diff(time.ticks_us(), t) >= 100)
t = time.ticks_ms()
for i in range(200):
    time.sleep_us(50)
time.sleep_us(25000)
print("b", time.ticks_diff(time.ticks_ms(), t) >= 35)
