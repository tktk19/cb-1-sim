# 内蔵素材のスプライト・cb_frame・キー (台本で → を押す・A で色を変える)
cb_screen(1)
cb_sprite(0, cb_asset("ninja/char/samurai"))
x = 100
color = C_BLACK
frame = 0
while True:
    if cb_key_pressed(B_A):
        color = C_BLUE if color == C_BLACK else C_BLACK
    if cb_key_down(K_RIGHT):
        x += 2
    cb_cls(color)
    # コマ = 段 x 4 + 向き (右 = 3)。押している間は段 0〜3 を順に (歩く)
    walk = (frame // 8) % 4 if cb_key_down(K_RIGHT) else 0
    cb_sprite_draw(0, x, 150, walk * 4 + 3, SP_X2)
    cb_text(10, 10, "x=%d" % x, C_WHITE, 2)
    cb_flip()
    cb_frame()
    frame += 1
