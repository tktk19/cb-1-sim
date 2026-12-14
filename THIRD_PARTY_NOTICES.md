# Third-party notices

This package contains the following third-party software and data.

## MicroPython 1.30.0-preview

- License: MIT
- URL: https://github.com/micropython/micropython

## M+ BITMAP FONTS / JF Dot M+10 2.2.4

- License: M+ BITMAP FONTS License
- URL: https://mplus-fonts.osdn.jp/

## Superpowers Asset Packs e8674a0 (2019-09-21)

- License: CC0-1.0
- URL: http://superpowers-html5.com/
- Assets created at Sparklin Labs by Pixel-boy for Superpowers, the HTML5 2D+3D game maker (http://superpowers-html5.com/). https://github.com/sparklinlabs/superpowers-asset-packs

## Ninja Adventure Asset Pack

- License: CC0-1.0
- URL: https://pixel-boy.itch.io/ninja-adventure-asset-pack
- Pixel-boy and AAA. https://pixel-boy.itch.io/ninja-adventure-asset-pack

## 16x16 DungeonTileset II / Dungeon Tileset II Extended

- License: CC0-1.0
- URL: https://0x72.itch.io/dungeontileset-ii
- DungeonTileset II by 0x72 (https://0x72.itch.io/dungeontileset-ii). Extended by Niji / nijikokun (https://nijikokun.itch.io/dungeontileset-ii-extended).

## Kenney asset packs (Tiny Town / Tiny Dungeon / Tiny Battle / Tiny Ski / Pixel Shmup / Playing Cards / 1-Bit / 1-Bit Platformer / Pixel Vehicle)

- License: CC0-1.0
- URL: https://kenney.nl/
- Created by Kenney (https://kenney.nl/).

## Sunny Land

- License: CC0-1.0
- URL: https://ansimuz.itch.io/sunny-land-pixel-game-art
- Artwork by ansimuz (Luis Zuno). https://ansimuz.itch.io/sunny-land-pixel-game-art

---

### micropython.txt

```
The MIT License (MIT)

Copyright (c) 2013-2026 Damien P. George

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

--------------------------------------------------------------------------------

Unless specified otherwise (see below), the above license and copyright applies
to all files in this repository.

Individual files may include additional copyright holders.

The various ports of MicroPython may include third-party software that is
licensed under different terms. These licenses are summarised in the tree
below, please refer to these files and directories for further license and
copyright information. Note that (L)GPL-licensed code listed below is only
used during the build process and is not part of the compiled source code.

/ (MIT)
    /drivers
        /cc3100 (BSD-3-clause)
    /lib
        /CMSIS_5 (Apache-2.0)
        /CMSIS_6 (Apache-2.0)
        /asf4 (Apache-2.0)
        /axtls (BSD-3-clause)
            /config
                /scripts
                    /config (GPL-2.0-or-later)
                /Rules.mak (GPL-2.0)
        /berkeley-db-1xx (BSD-4-clause)
        /btstack (See btstack/LICENSE)
        /crypto-algorithms (NONE)
        /libhydrogen (ISC)
        /libmetal (BSD-3-clause)
        /littlefs (BSD-3-clause)
        /lwip (BSD-3-clause)
        /mynewt-nimble (Apache-2.0)
        /nrfx (BSD-3-clause)
        /nxp_driver (BSD-3-Clause)
        /oofatfs (BSD-1-clause)
        /open-amp (BSD-3-clause)
        /pico-sdk (BSD-3-clause)
        /re15 (BSD-3-clause)
        /stm32lib (BSD-3-clause)
        /tinyusb (MIT)
        /uzlib (Zlib)
        /wiznet5k (MIT)
    /logo (uses OFL-1.1)
    /ports
        /cc3200
            /hal (BSD-3-clause)
            /simplelink (BSD-3-clause)
            /FreeRTOS (GPL-2.0 with FreeRTOS exception)
        /esp32
            /ppp_set_auth.* (Apache-2.0)
        /rp2
            /mutex_extra.c (BSD-3-clause)
            /clocks_extra.c (BSD-3-clause)
        /stm32
            /usbd*.c (MCD-ST Liberty SW License Agreement V2)
            /stm32_it.* (MIT + BSD-3-clause)
            /system_stm32*.c (MIT + BSD-3-clause)
            /boards
                /startup_stm32*.s (BSD-3-clause)
                /*/stm32*.h (BSD-3-clause)
            /usbdev (MCD-ST Liberty SW License Agreement V2)
            /usbhost (MCD-ST Liberty SW License Agreement V2)
        /zephyr
            /src (Apache-2.0)
    /tools
        /dfu.py (LGPL-3.0-only)
```

---

### mplus_fonts.txt

```
M+ BITMAP FONTS
Copyright (C) 2002-2005 COZ <coz@users.sourceforge.jp>

LICENSE

These fonts are free softwares.
Unlimited permission is granted to use, copy, and distribute it, with
or without modification, either commercially and noncommercially.
THESE FONTS ARE PROVIDED "AS IS" WITHOUT WARRANTY.

CircuitBoy uses M+ BITMAP FONTS 2.2.4 (mplus_j12r / mplus_f12r, and the
10px glyphs of JF Dot M+10 based on mplus_j10r), converted to the firmware
format by tools/gen_font.py.
```

---

### cc0-1.0.txt

```
Superpowers Asset Packs
https://github.com/sparklinlabs/superpowers-asset-packs

The assets in this repository are created at Sparklin Labs by Pixel-boy.
They are released under the Creative Commons Zero (CC0) license.
You can use the assets found in this repository in your own games, even commercial ones.
Attribution is not required but appreciated. Placing a link to http://superpowers-html5.com/ somewhere would be awesome :)

CircuitBoy includes a selection of the 2D packs (medieval-fantasy, space-shooter, top-down-shooter,
ninja-adventure), converted to its sprite format (cb_asset). Thank you, Pixel-boy and Sparklin Labs!

----------------------------------------------------------------------

CC0 1.0 Universal

Statement of Purpose

The laws of most jurisdictions throughout the world automatically confer
exclusive Copyright and Related Rights (defined below) upon the creator and
subsequent owner(s) (each and all, an "owner") of an original work of
authorship and/or a database (each, a "Work").

Certain owners wish to permanently relinquish those rights to a Work for the
purpose of contributing to a commons of creative, cultural and scientific
works ("Commons") that the public can reliably and without fear of later
claims of infringement build upon, modify, incorporate in other works, reuse
and redistribute as freely as possible in any form whatsoever and for any
purposes, including without limitation commercial purposes. These owners may
contribute to the Commons to promote the ideal of a free culture and the
further production of creative, cultural and scientific works, or to gain
reputation or greater distribution for their Work in part through the use and
efforts of others.

For these and/or other purposes and motivations, and without any expectation
of additional consideration or compensation, the person associating CC0 with a
Work (the "Affirmer"), to the extent that he or she is an owner of Copyright
and Related Rights in the Work, voluntarily elects to apply CC0 to the Work
and publicly distribute the Work under its terms, with knowledge of his or her
Copyright and Related Rights in the Work and the meaning and intended legal
effect of CC0 on those rights.

1. Copyright and Related Rights. A Work made available under CC0 may be
protected by copyright and related or neighboring rights ("Copyright and
Related Rights"). Copyright and Related Rights include, but are not limited
to, the following:

  i. the right to reproduce, adapt, distribute, perform, display, communicate,
  and translate a Work;

  ii. moral rights retained by the original author(s) and/or performer(s);

  iii. publicity and privacy rights pertaining to a person's image or likeness
  depicted in a Work;

  iv. rights protecting against unfair competition in regards to a Work,
  subject to the limitations in paragraph 4(a), below;

  v. rights protecting the extraction, dissemination, use and reuse of data in
  a Work;

  vi. database rights (such as those arising under Directive 96/9/EC of the
  European Parliament and of the Council of 11 March 1996 on the legal
  protection of databases, and under any national implementation thereof,
  including any amended or successor version of such directive); and

  vii. other similar, equivalent or corresponding rights throughout the world
  based on applicable law or treaty, and any national implementations thereof.

2. Waiver. To the greatest extent permitted by, but not in contravention of,
applicable law, Affirmer hereby overtly, fully, permanently, irrevocably and
unconditionally waives, abandons, and surrenders all of Affirmer's Copyright
and Related Rights and associated claims and causes of action, whether now
known or unknown (including existing as well as future claims and causes of
action), in the Work (i) in all territories worldwide, (ii) for the maximum
duration provided by applicable law or treaty (including future time
extensions), (iii) in any current or future medium and for any number of
copies, and (iv) for any purpose whatsoever, including without limitation
commercial, advertising or promotional purposes (the "Waiver"). Affirmer makes
the Waiver for the benefit of each member of the public at large and to the
detriment of Affirmer's heirs and successors, fully intending that such Waiver
shall not be subject to revocation, rescission, cancellation, termination, or
any other legal or equitable action to disrupt the quiet enjoyment of the Work
by the public as contemplated by Affirmer's express Statement of Purpose.

3. Public License Fallback. Should any part of the Waiver for any reason be
judged legally invalid or ineffective under applicable law, then the Waiver
shall be preserved to the maximum extent permitted taking into account
Affirmer's express Statement of Purpose. In addition, to the extent the Waiver
is so judged Affirmer hereby grants to each affected person a royalty-free,
non transferable, non sublicensable, non exclusive, irrevocable and
unconditional license to exercise Affirmer's Copyright and Related Rights in
the Work (i) in all territories worldwide, (ii) for the maximum duration
provided by applicable law or treaty (including future time extensions), (iii)
in any current or future medium and for any number of copies, and (iv) for any
purpose whatsoever, including without limitation commercial, advertising or
promotional purposes (the "License"). The License shall be deemed effective as
of the date CC0 was applied by Affirmer to the Work. Should any part of the
License for any reason be judged legally invalid or ineffective under
applicable law, such partial invalidity or ineffectiveness shall not
invalidate the remainder of the License, and in such case Affirmer hereby
affirms that he or she will not (i) exercise any of his or her remaining
Copyright and Related Rights in the Work or (ii) assert any associated claims
and causes of action with respect to the Work, in either case contrary to
Affirmer's express Statement of Purpose.

4. Limitations and Disclaimers.

  a. No trademark or patent rights held by Affirmer are waived, abandoned,
  surrendered, licensed or otherwise affected by this document.

  b. Affirmer offers the Work as-is and makes no representations or warranties
  of any kind concerning the Work, express, implied, statutory or otherwise,
  including without limitation warranties of title, merchantability, fitness
  for a particular purpose, non infringement, or the absence of latent or
  other defects, accuracy, or the present or absence of errors, whether or not
  discoverable, all to the greatest extent permissible under applicable law.

  c. Affirmer disclaims responsibility for clearing rights of other persons
  that may apply to the Work or any use thereof, including without limitation
  any person's Copyright and Related Rights in the Work. Further, Affirmer
  disclaims responsibility for obtaining any necessary consents, permissions
  or other rights required for any use of the Work.

  d. Affirmer understands and acknowledges that Creative Commons is not a
  party to this document and has no duty or obligation with respect to this
  CC0 or use of the Work.

For more information, please see
<http://creativecommons.org/publicdomain/zero/1.0/>
```
