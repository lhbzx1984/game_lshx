# 兽灵回响 · 横版美术与提示词

依据[游戏策划 v2](https://37n16ownglao1tpfjtz.traesite.cn/#prompts)。以下路径相对 public/art。直接沿用策划背景和人物设定图。新绘部分使用内置 imagegen，以澪的白发、眼罩、青色旅袍和金纹短刃为识别特征。为满足侧视操作，角色朝右绘制，朝左时镜像显示。左右翻转会同时改变眼罩位置。

## 本版实际生成提示词

### 澪的侧视动作 · hero.png

Professional transparent 2D action RPG sprite sheet. EXACT 4 columns by 2 rows of equal square cells, landscape 2:1. Eight independent full length illustrations, evenly spaced, 8% transparent margin in each cell, NO overlap, NO background or text or shadows. Same female adult protagonist Mio, short ash-white bob, black eyepatch, one cyan eye, tattered dark teal hooded cape flying behind, ivory tunic, brown leather corset and gold clasps, asymmetric blue coat tails, black leggings, boots, gold rune dagger. Elegant realistic adult proportions. High budget Japanese anime cel animation, fine ink lines, dramatic cyan rim light. STRICT SIDE PROFILE facing RIGHT in every cell, side-scroller. Row 1 idle combat ready, sprint right stride extended, sprint passing feet, sprint opposite stride extended. Row 2 sword raised overhead windup, horizontal slash to right, low lunging stab to right, crouched guard. Center each figure including blade in cell, consistent scale.

### 四兽形 · beast.png

Side scroller game transparent action sprite atlas, wide 2:1 canvas, exact 4 columns x 2 rows of 8 separate full body beasts centered in equal square cells, clear transparent margins. Detailed Japanese animation cel shading, magical rim light, gold accents. ALL side view facing RIGHT. Column 1 powerful four armed black feline with cyan runes and split tail. Column 2 silver wolf with ice crystal spines. Column 3 fiery hound with orange magma cracks and ember mane. Column 4 black shadow dragon with violet fissures, multiple eyes, broken crown horns. Top row each beast in idle pose. Bottom row same beasts lunging and clawing to the right. No text no ground no lines or overlap.

### 首领与噬体 · boss.png

Transparent Japanese anime action RPG side scroller sprite atlas. 3 columns x 2 rows equally spaced square cells on transparent background. Six separated full-body enemies each in SIDE PROFILE facing LEFT, 10% transparent margin in each cell. Top left gigantic cracked stone knight with massive upright rune hammer, dark teal and gold stone armor, glowing purple chest core. Top middle faceless obsidian liquid silver wraith. Top right hulking black lava beast with furnace mouth, iron jaw and glowing orange cracks. Bottom left violet dark mirror sorceress with porcelain mask and black sun emblem. Bottom middle floating violet eyeball with broken gold rune rings and tendrils. Bottom right feral black wolf with violet crystal spikes. Very detailed crisp Japanese anime cel shaded painting, sculpted angular forms, rim lighting, no text or shadows or floor or grid lines.

### 机关、宝箱与遗迹 · props.png

Production sprite atlas transparent PNG 3 columns x 2 rows of equal square cells, six isolated props full silhouettes with clear margins. Beautiful hand-painted Japanese anime background art, cel shading, intricate weathered textures, dark teal and molten gold palette, crisp rim lighting. Top left tall crumbling mossy blue stone obelisk with gold bands, trailing vines and cyan glyph. Top middle ancient broken stone column with ferns and broken blocks. Top right translucent cyan quartz crystals emerging from mossy rubble. Bottom left ornate gold treasure chest glowing amber. Bottom center ancient puzzle altar with floating glowing cyan diamond and gold engraved rune ring. Bottom right arched broken stone portal with magenta vertical rift and levitating rubble. No touching, no floor or background, no lettering or lines.

### 六只灵兽 · pets.png

A polished Japanese anime cel shaded 2D side scroller pet sprite atlas on transparent background, exactly 3 columns by 2 rows. Six isolated full-body elemental familiars, evenly centered in each square cell with generous transparent padding, facing right. Top row: cute orange fire fox cub with ember tail and big amber eyes, fluffy pale blue snow rabbit with crystal antlers, dark purple moth with glowing eye spots. Bottom row: armored stone badger with teal and gold plates, soaring white cyan falcon with electric wingtips, iridescent transparent mirror butterfly. Gold and cyan rim lighting, sharp beautiful linework. No other objects, no text or shadows.

### 寂钟墓地 · grave.png

Wide landscape 16:9 anime side scrolling game background. Abandoned floating bell tower cemetery above a purple cloud sea, enormous cracked bronze bells hanging by chains among weathered ruined arches, scattered stone grave markers with glowing cyan runes and moss, distant vertical golden rift. Mystical twilight. Open lower third dark flagstone pavement for characters, no characters, no writing or UI. Premium Japanese animation cel shaded painting, clean fine lines, 2 tone hard shadows, indigo teal palette and molten gold, dramatic rim light, atmospheric layered depth.

### 遗迹地砖 · ground.png

Wide rectangular seamless environment texture for a fantasy anime game. Orthographic top view covering the entire image edge to edge, ancient large irregular rectangular blue-grey teal slate flagstone pavement of a ruined floating island bridge, fine cracked slabs, thin moss seams and flecks of gold inlay, scattered tiny grass tufts, some carved ancient geometric line engravings, no letters, diffuse light, subtle worn detail. Beautiful hand painted Japanese anime background, cel shaded sharp shadows. No perspective, no sky or horizon, no objects. Seamlessly tileable.

## 美术对应说明

- 序章、一章、二章、三章、终章采用 1、46、17、48、18 号原画，隐藏岛补绘 grave.png。前景用 ground.png 和 props.png 拼接，按各岛配色调整。方舟沿用 49 号图。
- 战斗用 hero、beast、boss、pets 四组侧视精灵图。首领战前沿用策划插画。湖心倒影参考无面者的面具和镜湖配色，守钟人借用镜影造型，机关的镜晶与熔甲共用结晶标记。
- HUD 使用策划深青、靛蓝、熔金、荧光青与紫红，绘制双环状态、技能槽、指令、地图和预警。解谜用可操作符文，菜单、地图标记、伤害文字与光效由代码绘制。以下也保留策划的界面和道具提示供后续扩展。

## 策划网页素材的原始生图参数

从用户提供页面的公开图像地址提取。七岛地图为独立 PNG，无对应生成参数。未用于当前实机的设定参考也一并列出。

### 封面 · 0

epic key visual cover art, a young female Vessel Mio standing at the edge of a floating island, a colossal beast shadow looming behind her, giant vertical rift splitting the sky, floating ruins, dramatic scale, cinematic, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 坠落之岛 · 1

floating island ruins level, broken stone bridge over cloud sea, ancient rune pillars, distant giant vertical rift in the sky, cold teal light, 2D side-scrolling game background, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 澪 · 3

a young female Vessel named Mio, short ash-white hair, glowing cyan echo-eye eyepatch, tattered blue-gray traveler cloak over leather armor, rune-forged dagger, determined expression, waist-up portrait, dramatic backlight from a floating rift, misty floating islands background, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 灰鸦 · 4

an old male echo-master named Grey Crow, weathered face, gray braided beard, tattered black feathered cloak, wooden staff with ringing runes, kind but weary eyes, waist-up portrait, candlelit warm rim light, misty background, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 无面者 · 5

an androgynous cult high priest named Zhe, faceless porcelain mask with an inverted black sun emblem, flowing deep-purple robes, six floating rune rings around the body, serene menacing pose, low-angle shot, eerie violet glow, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 金隼 · 6

a shrewd female merchant boss named Golden Falcon, bronze prosthetic arm, feathered high-collar coat, coin-and-gear jewelry, confident smirk, arms crossed, waist-up portrait, warm market lantern light, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 墨麒 · 7

beast form Mo-qi, a towering ink-black feline beast with glowing cyan crack runes, four arms ending in rune claws, long split tail, horned mask face, full-body concept sheet, neutral stance, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 小焰 · 11

a small fire spirit cub named Hino, fox-like body made of ember fur, floating flame tufts, big amber eyes, playful pose, tiny ember sparks, cute companion creature, centered, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 雪见 · 12

a small frost spirit named Yukimi, fluffy snow-rabbit body with ice crystal antlers, pale blue fur, glowing frost breath, gentle pose, floating snowflakes, cute companion creature, centered, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 幽 · 13

a small umbra moth spirit named You, dark violet wings with glowing eye patterns, soft bioluminescent glow, hovering pose, curious, companion creature, centered, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 铠 · 14

a sturdy rock badger spirit named Kai, armored stone plates on back, heavy claws, small determined eyes, guarding pose, dust particles, companion creature, centered, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 隼 · 15

an agile wind falcon spirit named Shun, sleek white-and-cyan feathers, lightning sparking at wingtips, diving pose, motion trails, companion creature, centered, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 棱 · 16

a delicate mirror butterfly spirit named Rin, translucent crystal wings reflecting light, prismatic scales, hovering pose, soft rainbow glints, companion creature, centered, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 熔喉矿井 · 17

lava throat mine level, molten magma rivers, iron scaffolds, glowing orange crystals, ember particles, dark industrial fantasy, 2D game background, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 裂隙之心 · 18

rift heart final arena, colossal vertical tear in reality, floating rune shards, void energy, violet and gold light, epic scale, 2D game background, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 蚀化守卫 · 19

a corrupted stone guardian boss, cracked statue body oozing black umbra, giant rune hammer, glowing purple core, battle stance, dark ruin arena, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 双生噬体 · 20

twin mirror devourer boss, two symmetrical humanoid umbra creatures linked by a reflective membrane, faceless, dripping black and silver, eerie fog, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 熔喉巨兽 · 21

a molten-maw beast boss, hulking furnace-bodied monster with lava veins and iron jaw, steam and sparks, roaring, mine backdrop, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 归墟之眼 · 22

final boss Hollow Eye, a colossal floating eye wrapped in broken rune rings and void tendrils, violet pupil, rift core arena, apocalyptic scale, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 风格板 · 23

art style board, anime cel-shading study, showing lineart, two-tone shading, rim light breakdown, color palette swatches dark teal indigo molten gold cyan, character and beast thumbnails, concept art sheet, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 澪全身 · 25

a young female Vessel named Mio, short ash-white hair, glowing cyan echo-eye eyepatch, tattered blue-gray traveler cloak and leather armor, rune-forged dagger in hand, confident stance, full-body character sheet, three-quarter view, soft rim light, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 澪变身 · 26

cinematic transformation moment, a young female Vessel Mio mid-shift into a beast, half human half ink-black beast, glowing cyan rune cracks spreading over skin, swirling dark umbra energy, outstretched arms, dynamic diagonal composition, dramatic rift light, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 墨麒动态 · 37

beast form Mo-qi lunging with a claw slash, ink-black fur and cyan rune cracks, motion blur, low-angle dynamic action shot, dark umbra sparks, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 霜灵 · 8

frost beast form, a sleek ice-armored wolf-beast with crystal spines, pale blue glow, frost mist breath, full-body concept sheet, cold aura, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 炎魇 · 9

flame nightmare beast form, a muscular magma-furred beast with molten cracks, ember mane, blazing claws, full-body concept sheet, heat distortion, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 蚀王 · 10

umbra king final beast form, a colossal multi-eyed shadow dragon-beast, void-black body with violet rift veins, crown of broken horns, towering menacing full-body concept sheet, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 雾蚀回廊 · 46

misty echo corridor level, long narrow stone hallway with glowing blue rune walls, thick fog, reflective floor, eerie cyan light, 2D game background, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 镜湖 · 48

mirror lake level, still reflective water reflecting a floating island, crystal trees, twilight sky, soft violet-gold light, 2D game background, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 方舟残骸 · 49

ark wreckage hub, giant broken airship hull as a base camp, tents and lanterns, rune workbench, warm firelight against cold sky, 2D game background, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 主界面 · 51

2D game HUD interface design, bottom-left dual ring health and sanity gauges, bottom-right beast form slot, center crosshair, dark glassmorphism panels, cyan and gold accents, game UI, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 变身理智条 · 52

game transformation resource bar UI, sanity meter with crack effect and beast fury gauge, warning red state, rune etched frame, game UI element, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 灵兽指令 · 53

radial pet command wheel UI, four icons attack guard puzzle follow, glowing cyan icons, dark round menu, game UI element, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 回响之瞳解谜 · 54

echo vision puzzle interface, desaturated scene with glowing rune skeleton overlay, rotatable geometric nodes, cyan holographic grid, game UI, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 回响之瞳 · 56

item icon, echo eye magical eyepatch artifact, cyan glowing pupil, rune engraved brass frame, dark background, game item icon, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k

### 结算 · 55

game battle result screen UI, victory panel with stars, soul crystal reward icons, dark ornate frame, cyan gold accents, game UI, anime cel-shaded 2D game art, Japanese animation style, clean lineart, two-tone hard shading, rim light, dark teal and molten-gold palette, highly detailed, epic composition, 4k


## 长卷版新增美术

使用内置 imagegen。原策划场景图继续用于章节过场。实机远景换成六段分层横向长图，取景随旅程平移，中景遗迹和路面独立滚动。下列为新增图的提示词摘要。

- horizon.png 上中下分别为坠落之岛、雾蚀回廊、熔喉矿井。Japanese anime side-scrolling RPG, three equal panoramic strips, floating green islands and waterfalls with golden aqueducts under cyan rift, moonlit misty blue rune corridor, obsidian mine and molten lava rivers, cel shading, no text or UI.
- dusk.png 上中下分别为镜湖、裂隙之心、寂钟墓地。Three horizontal anime panoramas, lavender crystal trees reflected on mirror lake at sunset, violet rift with floating black fragments and gold rune rings, broken bell towers and cyan gravestones above clouds.
- motion.png 六只灵兽攻击关键帧。Transparent 3 by 2 side-view anime sprite atlas, orange fox leaping with fireball, ice rabbit charging, purple moth casting umbra, armored stone badger pouncing, diving cyan falcon with lightning, crystal butterfly firing prismatic light.
 
- action.png · Transparent 4 × 4 side-view anime atlas. Row 1 silver-haired teal cloak hero crouch, dive, tuck upside down, roll onto back. Row 2 running fox, crouched ice rabbit, purple moth downstroke, leaping badger. Row 3 eagle downstroke, folded crystal butterfly, wolf coiling and biting. Row 4 hammer giant swinging, lunging spectral woman, magma gorilla smash, masked sorceress casting. Heroes and pets face right, enemies face left.

### mio.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL 36 the same adult silver bob hair eyepatch young woman in dark teal short ragged cape ivory tunic black leggings brown boots gold dagger. Strict side view facing RIGHT. Each row a continuous six-frame chronological motion. Row 1 sprint cycle, legs alternating extension passing. Row 2 forward somersault: crouch, dive, upside down tuck, roll on back, squat, recover. Row 3 first slash horizontal. Row 4 second rising uppercut blade. Row 5 overhead finisher into low lunge. Row 6 magical transformation from girl to cyan black panther via explosive golden shards and growing claws.

### spirits.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL facing RIGHT. Rows 1-2 little orange fire fox with ember tail. Rows 3-4 white snow rabbit with icy blue horn and long ears. Rows 5-6 purple luna moth golden eye spots. Exactly 3 unique characters each takes two rows. For each character: first row six consecutive frames: walk or flap stride extended, passing pose, opposite stride, attack windup, lunging attack, impact extension. Second row six poses: recoil from hit, stagger, falling, crumpling, collapsed on floor, defeated lying flat dissolving into fragments. Preserve character identity across each pair of rows.

### wings.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL facing RIGHT. Rows 1-2 chunky badger in heavy turquoise gold plated armor. Rows 3-4 white cyan falcon with luminous wings. Rows 5-6 translucent pastel rainbow crystal butterfly. Exactly 3 unique characters each takes two rows. For each character: first row six consecutive frames: walk or flap stride extended, passing pose, opposite stride, attack windup, lunging attack, impact extension. Second row six poses: recoil from hit, stagger, falling, crumpling, collapsed on floor, defeated lying flat dissolving into fragments. Preserve character identity across each pair of rows.

### ruin.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL facing LEFT. Rows 1-2 gigantic cracked charcoal stone knight massive upright rune hammer glowing purple chest core. Rows 3-4 faceless obsidian liquid silver wraith with long streaming torn tendrils. Rows 5-6 hulking gorilla-shaped black lava monster with furnace mouth iron jaw orange cracks. Exactly 3 unique characters each takes two rows. For each character: first row six consecutive frames: walk or flap stride extended, passing pose, opposite stride, attack windup, lunging attack, impact extension. Second row six poses: recoil from hit, stagger, falling, crumpling, collapsed on floor, defeated lying flat dissolving into fragments. Preserve character identity across each pair of rows.

### abyss.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL facing LEFT. Rows 1-2 violet dark mirror sorceress with flowing robe and white porcelain mask, black sun halo. Rows 3-4 floating violet eyeball with broken gold rune rings and tendrils. Rows 5-6 hooded bronze necromancer wielding giant haunted golden bell on chain, skeletal face. Exactly 3 unique characters each takes two rows. For each character: first row six consecutive frames: walk or flap stride extended, passing pose, opposite stride, attack windup, lunging attack, impact extension. Second row six poses: recoil from hit, stagger, falling, crumpling, collapsed on floor, defeated lying flat dissolving into fragments. Preserve character identity across each pair of rows.

### pack.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL facing LEFT. Rows 1-2 feral black wolf violet crystal spikes. Rows 3-4 mirror clone pale blue spectral demon with floating glass shards and long talons. Rows 5-6 lake illusion a silver masked water banshee with trailing teal ghost flames. Exactly 3 unique characters each takes two rows. For each character: first row six consecutive frames: walk or flap stride extended, passing pose, opposite stride, attack windup, lunging attack, impact extension. Second row six poses: recoil from hit, stagger, falling, crumpling, collapsed on floor, defeated lying flat dissolving into fragments. Preserve character identity across each pair of rows.

### guards.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL facing LEFT. Rows 1-2 stone golem teal moss and giant gold fists. Rows 3-4 silver two-faced masked hooded duelist with twin curved sabers. Rows 5-6 fiery black iron armored boar with giant orange tusks. Exactly 3 unique characters each takes two rows. For each character: first row six consecutive frames: walk or flap stride extended, passing pose, opposite stride, attack windup, lunging attack, impact extension. Second row six poses: recoil from hit, stagger, falling, crumpling, collapsed on floor, defeated lying flat dissolving into fragments. Preserve character identity across each pair of rows.

### lords.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL facing LEFT. Rows 1-2 sinister aquatic blue robed executioner wielding trident. Rows 3-4 levitating purple horned cultist with golden staff. Rows 5-6 brass armored knight wearing giant bell helmet wielding spiked mace. Exactly 3 unique characters each takes two rows. For each character: first row six consecutive frames: walk or flap stride extended, passing pose, opposite stride, attack windup, lunging attack, impact extension. Second row six poses: recoil from hit, stagger, falling, crumpling, collapsed on floor, defeated lying flat dissolving into fragments. Preserve character identity across each pair of rows.

### forms.png
Production 2D side scroller Japanese dark fantasy anime sprite sheet. Square TRUE transparent PNG, exact SIX rows each with SIX columns = 36 separate individual sprites. Regular evenly spaced invisible square grid, clear empty gutters all around every sprite, centered full body never touch. No labels, no lines, no ground or shadows. High detail cel shaded ink, gold accents, luminous rim, clean consistent proportions, dynamic silhouette variation. ALL facing RIGHT. Same animal across each row. 6 distinct frames per row: first three sprinting stride cycle then crouch charge, pounce, claw attack. Row 1 black panther cyan runes split tail. Row 2 silver wolf ice spines. Row 3 fiery hound lava mane. Row 4 black shadow dragon purple crown horns. Row 5 repeat these four animal heads as luminous magical transformation emblems then two golden exploding shards. Row 6 six frames of adult silver bob hair teal cape girl turning into bright golden light silhouette in a burst of shards.

jump.png · 4 by 2 transparent sprite sheet, silver bob hair female adventurer, dark teal cloak, side profile facing right. Crouch, push off, rise, tuck legs, float, descend, reach for ground, landing squat.
