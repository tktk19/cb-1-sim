# ====================================================================
# CircuitBoy Sample 45: Star Shooter (うちゅうシューティング)
# ====================================================================
#
# 【操作方法】
#   ↑ ↓ ← →: 動く   [B]: たまを撃つ (押しっぱなしで連射)   [ESC]: 終了
#   向かってくる敵を撃つと 10 点。3 回ぶつかるとおしまい ([B] でもう一度)
#
# 【液晶のハードウェアスクロール cb_roll】
#   cb_roll(-3, 0, C_BLACK) で、画面の絵全体を一瞬で 3 ドット左へずらします
#   (液晶の中で表示の始まりを変えるだけなので、絵を描き直す時間がかかりません)。
#   左へ出た絵は右から回り込むので、color を渡して右の端の 3 ドットを黒で塗り、
#   そこに新しい星と地面だけを描き足します。これで星空と山が流れ続けます。
#   自機・敵・たまは、前の位置 (背景と一緒に 3 ドット左へずれている) を黒で消してから、
#   新しい位置に描きます (通った所の星は消えます)。座標はずらした後も画面の座標のままです。
# ====================================================================
import random

SPEED = 3          # 1 フレームに背景を流すドット数
SKY = 250          # 自機・敵が動ける一番下 (その下は地面)
SHIP_W = 24
SHIP_H = 12

st = {'x': 60, 'y': 120, 'score': 0, 'life': 3, 'hurt': 0, 'cool': 0, 'over': False, 'ground': 290}
shots = []         # たま [x, y]
enemies = []       # 敵 [x, y, 上下の速さ]
booms = []         # 爆発 [x, y, 残りのフレーム]


def ground_column(x):
    # 地面の高さを少しずつ変えながら、x の 1 列を描く
    g = st['ground'] + random.randint(-2, 2)
    g = max(262, min(306, g))
    st['ground'] = g
    cb_draw_line(x, g, x, 319, C_DARKGREEN)
    cb_draw_pixel(x, g, C_GREEN)


def new_star(x):
    if random.randint(0, 6) == 0:
        y = random.randint(20, SKY - 10)
        c = random.choice((C_WHITE, C_LGREY, C_DGREY, C_YELLOW))
        cb_draw_pixel(x, y, c)


def draw_background():
    # はじめの 1 回だけ、画面全体に星と地面を描く
    cb_cls(C_BLACK)
    for x in range(480):
        new_star(x)
        ground_column(x)


def reset():
    st['x'] = 60
    st['y'] = 120
    st['score'] = 0
    st['life'] = 3
    st['hurt'] = 0
    st['over'] = False
    shots.clear()
    enemies.clear()
    booms.clear()
    draw_background()


def draw_ship(x, y):
    cb_fill_triangle(x, y, x, y + SHIP_H, x + SHIP_W, y + SHIP_H // 2, C_CYAN)
    cb_fill_rect(x - 4, y + 4, 4, 4, C_ORANGE)   # うしろの炎


def erase_all():
    # 前のフレームに描いた物は、背景と一緒に SPEED だけ左へずれているので、そこを消す
    cb_fill_rect(st['x'] - 4 - SPEED, st['y'], SHIP_W + 5, SHIP_H + 1, C_BLACK)
    for s in shots:
        cb_fill_rect(s[0] - SPEED, s[1], 8, 2, C_BLACK)
    for e in enemies:
        cb_fill_rect(e[0] - 9 - SPEED, e[1] - 9, 19, 19, C_BLACK)
    for b in booms:
        r = 4 + (6 - b[2]) * 2
        cb_fill_rect(b[0] - r - 1 - SPEED, b[1] - r - 1, r * 2 + 3, r * 2 + 3, C_BLACK)


def update():
    # 自機を動かす (地面と画面の外には出ない)
    if cb_key_down(K_UP):
        st['y'] -= 4
    if cb_key_down(K_DOWN):
        st['y'] += 4
    if cb_key_down(K_LEFT):
        st['x'] -= 4
    if cb_key_down(K_RIGHT):
        st['x'] += 4
    st['x'] = max(8, min(400, st['x']))
    st['y'] = max(20, min(SKY - SHIP_H, st['y']))
    # 撃つ (押しっぱなしなら 6 フレームごと)
    if st['cool'] > 0:
        st['cool'] -= 1
    if cb_key_down(B_B) and st['cool'] == 0 and len(shots) < 6:
        shots.append([st['x'] + SHIP_W, st['y'] + SHIP_H // 2])
        st['cool'] = 6
        cb_sfx('shoot')
    for s in shots[:]:
        s[0] += 10
        if s[0] > 480:
            shots.remove(s)
    # 敵を出して動かす
    if len(enemies) < 6 and random.randint(0, 25) == 0:
        enemies.append([490, random.randint(36, SKY - 20), random.choice((-1, 1))])
    for e in enemies[:]:
        e[0] -= 3
        e[1] += e[2]
        if e[1] < 36 or e[1] > SKY - 12:   # 上の得点の帯 (16 ドット) に爆発がかからないように
            e[2] = -e[2]
        if e[0] < -20:
            enemies.remove(e)
            continue
        # たまが当たった
        for s in shots[:]:
            if abs(s[0] + 4 - e[0]) < 12 and abs(s[1] - e[1]) < 10:
                shots.remove(s)
                enemies.remove(e)
                booms.append([e[0], e[1], 6])
                st['score'] += 10
                cb_sfx('explode')
                break
        else:
            # 自機にぶつかった (ぶつかった後の 1 秒は当たらない)
            cx = st['x'] + SHIP_W // 2
            cy = st['y'] + SHIP_H // 2
            if st['hurt'] == 0 and abs(cx - e[0]) < 18 and abs(cy - e[1]) < 12:
                enemies.remove(e)
                booms.append([e[0], e[1], 6])
                st['life'] -= 1
                st['hurt'] = 30
                cb_sfx('hit')
                if st['life'] <= 0:
                    st['over'] = True
                    cb_sfx('gameover')
    if st['hurt'] > 0:
        st['hurt'] -= 1
    for b in booms[:]:
        b[2] -= 1
        if b[2] < 0:
            booms.remove(b)


def draw_all():
    for b in booms:
        r = 4 + (6 - b[2]) * 2
        cb_draw_circle(b[0], b[1], r, C_ORANGE)
        cb_fill_circle(b[0], b[1], r // 2, C_YELLOW)
    for e in enemies:
        cb_fill_circle(e[0], e[1], 8, C_MAGENTA)
        cb_fill_circle(e[0] - 3, e[1] - 2, 2, C_WHITE)   # 目
    for s in shots:
        cb_fill_rect(s[0], s[1], 8, 2, C_YELLOW)
    if st['hurt'] % 4 < 2:    # ぶつかった後は点滅
        draw_ship(st['x'], st['y'])
    # 上の得点の帯 (背景と一緒に流れるので、毎フレーム塗ってから書く)
    cb_fill_rect(0, 0, 480, 16, C_BLACK)
    cb_text(6, 2, 'とくてん %d   のこり %d' % (st['score'], st['life']), C_WHITE)


cb_screen(1, C_BLACK)
reset()
try:
    while True:
        cb_frame(30)
        if cb_key_pressed(K_ESC) or cb_key_pressed('q'):
            break
        if st['over']:
            # おしまいの間は流さない (文字が流れないように)
            cb_text(156, 130, 'ゲームオーバー', C_YELLOW, 2, C_BLACK)
            cb_text(198, 170, '[B] でもう一度', C_WHITE, 1, C_BLACK)
            cb_flip()
            if cb_key_pressed(B_B):
                reset()
            continue
        cb_roll(-SPEED, 0, C_BLACK)   # 絵全体を左へ。右の端の SPEED ドットは黒で塗る
        for x in range(480 - SPEED, 480):
            new_star(x)
            ground_column(x)
        erase_all()
        update()
        draw_all()
        cb_flip()
finally:
    cb_screen(0)
