export interface Work {
  id: number;
  title: string;
  titleZh: string;
  category: string;
  categoryZh: string;
  image: string;
  caption: string;
  captionZh: string;
  featured?: boolean;
  type: 'Fanart' | 'OC / Character Design' | 'Doodle & Sketch';
  typeZh: '同人作品' | 'OC / 角色设计' | '涂鸦与速写';
  format: 'Landscape' | 'Portrait' | 'Square';
  formatZh: '横版' | '竖版' | '方形';
}

export const workTypes = [
  { name: 'All', nameZh: '全部类型', value: 'All' },
  { name: 'Fanart', nameZh: '同人作品', value: 'Fanart' },
  { name: 'OC / Character Design', nameZh: 'OC / 角色设计', value: 'OC / Character Design' },
  { name: 'Doodle & Sketch', nameZh: '涂鸦与速写', value: 'Doodle & Sketch' },
] as const;

const rawWorks: Omit<Work, 'caption' | 'captionZh' | 'type' | 'typeZh' | 'format' | 'formatZh'>[] = [
  // ===== Featured Works (精选作品) =====
  {
    id: 1,
    title: 'Sakura Miku',
    titleZh: '桜ミク',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/sakura-miku-2023.jpg',
    featured: true,
  },
  {
    id: 2,
    title: 'Heart',
    titleZh: 'ハート❤',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/miku-heart.jpg',
    featured: true,
  },
  {
    id: 3,
    title: 'Ghost Tokyo',
    titleZh: '幽霊東京',
    category: 'Concept Art',
    categoryZh: '概念艺术',
    image: '/images/ghost-tokyo-miku.jpg',
    featured: true,
  },
  {
    id: 4,
    title: 'Angel',
    titleZh: '天使',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/neon-angel-night.jpg',
    featured: true,
  },
  {
    id: 5,
    title: 'Flowers & Candy, Last Train',
    titleZh: '花と水飴、最終電車',
    category: 'Concept Art',
    categoryZh: '概念艺术',
    image: '/images/flowers-candy-last-train.png',
    featured: true,
  },
  {
    id: 6,
    title: 'Little Missing Stars',
    titleZh: 'Little Missing Stars',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/little-missing-stars.jpg',
    featured: true,
  },
  {
    id: 7,
    title: 'Miku 16th',
    titleZh: '初音ミク16th',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/miku-16th-anniversary.jpg',
    featured: true,
  },
  {
    id: 8,
    title: 'Dream Heart & Sea',
    titleZh: '梦心与海',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/blue-dream-by-the-sea.jpg',
    featured: true,
  },

  // ===== Illustrations =====
  {
    id: 9,
    title: 'Night',
    titleZh: '夜',
    category: 'Concept Art',
    categoryZh: '概念艺术',
    image: '/images/miku-city-night.jpg',
  },
  {
    id: 10,
    title: '18th',
    titleZh: '18th',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/hatsune-miku-18th-anniversary.jpg',
  },
  {
    id: 11,
    title: 'Autumn',
    titleZh: '秋',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/autumn-sunset-wish.jpg',
  },
  {
    id: 12,
    title: 'Magic Mirai',
    titleZh: 'マジカルミライ',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/magic-mirai-color-pop.jpg',
  },
  {
    id: 13,
    title: 'Magical Mirai 2023',
    titleZh: 'マジカルミライ2023',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/magical-mirai-2023.jpg',
  },
  {
    id: 14,
    title: 'Yuudami',
    titleZh: 'yuudami',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/violet-magic-duel.jpg',
  },
  {
    id: 15,
    title: 'I am Rain',
    titleZh: '私は雨',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/i-am-rain-stage.jpg',
  },
  {
    id: 16,
    title: 'Error',
    titleZh: 'Error',
    category: 'Concept Art',
    categoryZh: '概念艺术',
    image: '/images/cyber-error-commission.jpg',
  },

  // ===== Character Design =====
  {
    id: 17,
    title: 'Samaiichi',
    titleZh: 'サマイチ',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/black-haired-boy-chibi.jpg',
  },
  {
    id: 18,
    title: 'Samaiichi 2',
    titleZh: 'サマイチ 2',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/white-haired-boy-chibi.jpg',
  },
  {
    id: 19,
    title: 'Super Ten-chan',
    titleZh: '超てんちゃん',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/super-tenchan-pastel.jpg',
  },
  {
    id: 20,
    title: 'Vampire',
    titleZh: 'ヴァンパイア',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/vampire-miku-moonlight.jpg',
  },
  {
    id: 21,
    title: 'Tied Star',
    titleZh: '束星',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/starbound-miku.jpg',
  },
  {
    id: 22,
    title: 'Fz Illustration',
    titleZh: 'Fz 插画',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/sunset-schoolgirls-commission.webp',
  },
  {
    id: 23,
    title: 'Fz Illustration 2',
    titleZh: 'Fz 插画 2',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/silver-haired-streetwear-commission.webp',
  },
  {
    id: 24,
    title: 'Ashe',
    titleZh: 'Ashe',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/ashe-missing-poster.jfif',
  },
  {
    id: 25,
    title: 'Doraemon_3',
    titleZh: 'Doraemon_3',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/green-eyed-girl-commission.jpg',
  },
  {
    id: 26,
    title: 'A',
    titleZh: 'A',
    category: 'Character Design',
    categoryZh: '角色设计',
    image: '/images/miku-music-window.jpg',
  },

  // ===== Sketches =====
  {
    id: 27,
    title: 'Doodle 1',
    titleZh: '涂鸦 1',
    category: 'Sketch',
    categoryZh: '速写',
    image: '/images/doodle-catgirl-teacup.jpg',
  },
  {
    id: 28,
    title: 'Doodle 2',
    titleZh: '涂鸦 2',
    category: 'Sketch',
    categoryZh: '速写',
    image: '/images/doodle-glasses-boy.jpg',
  },
  {
    id: 29,
    title: 'Doodle 3',
    titleZh: '涂鸦 3',
    category: 'Sketch',
    categoryZh: '速写',
    image: '/images/doodle-maid-girl.jpg',
  },
  {
    id: 30,
    title: 'Doodle 4',
    titleZh: '涂鸦 4',
    category: 'Sketch',
    categoryZh: '速写',
    image: '/images/doodle-flower-girl.jpg',
  },
  {
    id: 31,
    title: 'Doodle 5',
    titleZh: '涂鸦 5',
    category: 'Sketch',
    categoryZh: '速写',
    image: '/images/doodle-blue-idol.jpg',
  },
  {
    id: 32,
    title: 'Doodle 6',
    titleZh: '涂鸦 6',
    category: 'Sketch',
    categoryZh: '速写',
    image: '/images/sketch-braided-girl.jpg',
  },
  {
    id: 33,
    title: 'Doodle 7',
    titleZh: '涂鸦 7',
    category: 'Sketch',
    categoryZh: '速写',
    image: '/images/sketch-witch-girl.jpg',
  },
  {
    id: 34,
    title: 'Doodle Web',
    titleZh: '涂鸦 Web',
    category: 'Sketch',
    categoryZh: '速写',
    image: '/images/doodle-red-hood.webp',
  },

  // ===== Additional =====
  {
    id: 35,
    title: 'Untitled 1',
    titleZh: '无题 1',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/miku-celestial-song.png',
  },
  {
    id: 36,
    title: 'Untitled 2',
    titleZh: '无题 2',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/sakura-miku-flight.jpg',
  },
  {
    id: 37,
    title: 'Untitled 3',
    titleZh: '无题 3',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/snow-miku-chibi-sheet.png',
  },
  {
    id: 38,
    title: 'Untitled 4',
    titleZh: '无题 4',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/panda-miku-character-sheet.jpg',
  },
  {
    id: 39,
    title: 'Untitled 5',
    titleZh: '无题 5',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/alyna-mint-character-sheet.jpg',
  },
  {
    id: 40,
    title: 'Untitled 6',
    titleZh: '无题 6',
    category: 'Illustration',
    categoryZh: '插画',
    image: '/images/twin-summer-idol-sheet.jpg',
  },
];

const ocIds = new Set([11, 16, 17, 18, 22, 23, 24, 25, 26, 37, 38, 39, 40]);
const doodleIds = new Set([27, 28, 29, 30, 31, 32, 33, 34]);
const landscapeIds = new Set([3, 4, 6, 8, 9, 10, 13, 14, 15, 21, 22, 35, 36, 37, 38, 39, 40]);
const squareIds = new Set([16, 25, 26, 27, 28, 29, 30, 31]);

const displayById: Record<number, Pick<Work, 'title' | 'titleZh' | 'image' | 'caption' | 'captionZh'>> = {
  1: {
    title: 'Sakura Miku in Bloom',
    titleZh: '樱花初音·盛放',
    image: '/images/sakura-miku-2023.jpg',
    caption: 'Spring arrived in a swirl of petals, cherries, and one very happy song. 🌸',
    captionZh: '春天随着花瓣、樱桃和一首快乐的歌一起降落了。🌸',
  },
  2: {
    title: 'Heartbeat Miku',
    titleZh: '心跳初音',
    image: '/images/miku-heart.jpg',
    caption: 'Holding one tiny heart like it contains the whole melody. ♡',
    captionZh: '把一颗小小的心捧在手里，像是捧住了整段旋律。♡',
  },
  3: {
    title: 'Ghost Tokyo',
    titleZh: '幽灵东京',
    image: '/images/ghost-tokyo-miku.jpg',
    caption: 'Neon windows, a quiet room, and a song still awake after midnight.',
    captionZh: '霓虹窗景、安静房间，以及午夜之后仍然醒着的一首歌。',
  },
  4: {
    title: 'Neon Angel Night',
    titleZh: '霓虹天使夜',
    image: '/images/neon-angel-night.jpg',
    caption: 'A blue-winged visitor crossing the city lights for just one night.',
    captionZh: '蓝色羽翼的访客，只在今夜掠过城市灯火。',
  },
  5: {
    title: 'Flowers, Candy & Last Train',
    titleZh: '花、水糖与末班车',
    image: '/images/flowers-candy-last-train.png',
    caption: 'Waiting for the last train with flowers in hand and a head full of soft thoughts.',
    captionZh: '抱着花等末班车，脑海里装满轻轻软软的心事。',
  },
  6: {
    title: 'Little Missing Stars',
    titleZh: '遗落的小星星',
    image: '/images/little-missing-stars.jpg',
    caption: 'Two silhouettes drifting through a sky made of starlight and memory.',
    captionZh: '两道身影漂进由星光和回忆织成的天空。',
  },
  7: {
    title: 'Miku 16th Anniversary',
    titleZh: '初音未来 16 周年',
    image: '/images/miku-16th-anniversary.jpg',
    caption: 'Sixteen years of songs, wishes, and a future colored in turquoise.',
    captionZh: '十六年的歌、愿望，以及被青绿色点亮的未来。',
  },
  8: {
    title: 'Blue Dream by the Sea',
    titleZh: '海边的蓝色梦',
    image: '/images/blue-dream-by-the-sea.jpg',
    caption: 'The sea tilted a little, but summer still felt perfectly calm.',
    captionZh: '海面悄悄倾斜了一点，夏天却依然安静得刚刚好。',
  },
  9: {
    title: 'Miku City Night',
    titleZh: '初音·城市夜色',
    image: '/images/miku-city-night.jpg',
    caption: 'Above the city, the night wind knows every song by heart.',
    captionZh: '城市之上，夜风早已记住了每一首歌。',
  },
  10: {
    title: 'Miku 18th Anniversary',
    titleZh: '初音未来 18 周年',
    image: '/images/hatsune-miku-18th-anniversary.jpg',
    caption: 'Eighteen candles, infinite colors, and the music keeps moving forward. ✦',
    captionZh: '十八支蜡烛、无限种颜色，音乐仍在向未来前进。✦',
  },
  11: {
    title: 'Autumn Sunset Wish',
    titleZh: '秋日夕阳愿望',
    image: '/images/autumn-sunset-wish.jpg',
    caption: 'A quiet wish caught between the tall grass and the last light of autumn.',
    captionZh: '一个安静的愿望，停在高草与秋日最后一束光之间。',
  },
  12: {
    title: 'Magic Mirai Color Pop',
    titleZh: '魔法未来·彩色节拍',
    image: '/images/magic-mirai-color-pop.jpg',
    caption: 'A bright outfit, a louder beat, and enough color for the whole day.',
    captionZh: '明亮的装束、更响的节拍，还有足够点亮一整天的颜色。',
  },
  13: {
    title: 'Magical Mirai 2023',
    titleZh: '魔法未来 2023',
    image: '/images/magical-mirai-2023.jpg',
    caption: 'Stage lights on—time to paint the night in red, blue, and electric teal.',
    captionZh: '舞台灯亮起——用红、蓝与电光青重新涂满这个夜晚。',
  },
  14: {
    title: 'Violet Magic Duel',
    titleZh: '紫罗兰魔法对决',
    image: '/images/violet-magic-duel.jpg',
    caption: 'One spell, one stare, and the whole scene crackles with violet light.',
    captionZh: '一道魔法、一个眼神，整幅画面都迸发出紫色电光。',
  },
  15: {
    title: 'I Am Rain: Stage Light',
    titleZh: '我是雨·舞台之光',
    image: '/images/i-am-rain-stage.jpg',
    caption: 'Even the rain gets a spotlight when the song reaches its brightest note.',
    captionZh: '当歌曲抵达最明亮的音符，连雨也拥有了自己的追光。',
  },
  16: {
    title: 'Cyber Error',
    titleZh: '赛博错误',
    image: '/images/cyber-error-commission.jpg',
    caption: 'System warning: too much purple energy for one screen to contain.',
    captionZh: '系统警告：一块屏幕已经装不下这么多紫色能量。',
  },
  17: {
    title: 'Black-haired Boy & Chibi',
    titleZh: '黑发少年与小小伙伴',
    image: '/images/black-haired-boy-chibi.jpg',
    caption: 'Cool expression, soft headphones, tiny companion—perfect balance.',
    captionZh: '冷静表情、柔软耳机、小小伙伴——刚刚好的反差。',
  },
  18: {
    title: 'White-haired Boy & Chibi',
    titleZh: '白发少年与小小伙伴',
    image: '/images/white-haired-boy-chibi.jpg',
    caption: 'A quiet portrait made warmer by the smallest friend in his hand.',
    captionZh: '安静的肖像，因为掌心里的小伙伴多了一点温度。',
  },
  19: {
    title: 'Super Ten-chan in Pastel',
    titleZh: '超天酱·粉彩日常',
    image: '/images/super-tenchan-pastel.jpg',
    caption: 'Pastel hoodie, sharp gaze, and exactly the right amount of internet angel energy.',
    captionZh: '粉彩外套、锐利眼神，以及刚刚好的网络天使能量。',
  },
  20: {
    title: 'Vampire Miku at Moonlight',
    titleZh: '月光下的吸血鬼初音',
    image: '/images/vampire-miku-moonlight.jpg',
    caption: 'A tiny bite of moonlight and a chorus that refuses to sleep.',
    captionZh: '轻轻咬下一口月光，再唱一段不肯入睡的副歌。',
  },
  21: {
    title: 'Starbound Miku',
    titleZh: '束星初音',
    image: '/images/starbound-miku.jpg',
    caption: 'Collecting loose stars in a room where every shelf remembers a song.',
    captionZh: '在每个书架都记得旋律的房间里，把散落的星星收集起来。',
  },
  22: {
    title: 'Sunset Schoolgirls',
    titleZh: '夕阳下的少女们',
    image: '/images/sunset-schoolgirls-commission.webp',
    caption: 'After class, the warmest light always finds the quietest conversation.',
    captionZh: '放学之后，最温柔的夕阳总会找到最安静的谈话。',
  },
  23: {
    title: 'Silver Streetwear',
    titleZh: '银发街头造型',
    image: '/images/silver-haired-streetwear-commission.webp',
    caption: 'Silver hair, oversized layers, and a city palette with a little bite.',
    captionZh: '银色长发、宽松叠穿，以及带一点锋芒的城市配色。',
  },
  24: {
    title: 'Ashe: Missing Poster',
    titleZh: 'Ashe·寻人海报',
    image: '/images/ashe-missing-poster.jfif',
    caption: 'A portrait that feels like a clue from a story just out of frame.',
    captionZh: '像是一条来自画面之外某个故事的线索。',
  },
  25: {
    title: 'Green-eyed Girl',
    titleZh: '绿眼少女',
    image: '/images/green-eyed-girl-commission.jpg',
    caption: 'A soft smile and spring-green eyes, captured in one gentle pause.',
    captionZh: '柔软的微笑与春绿色眼睛，被留在一个温和的停顿里。',
  },
  26: {
    title: 'Miku Music Window',
    titleZh: '初音·音乐窗口',
    image: '/images/miku-music-window.jpg',
    caption: 'A small melody window opens, and turquoise notes spill everywhere.',
    captionZh: '一扇小小的旋律窗口打开，青绿色音符洒得到处都是。',
  },
  27: {
    title: 'Tea Time Catgirl',
    titleZh: '猫耳少女的茶点时间',
    image: '/images/doodle-catgirl-teacup.jpg',
    caption: 'Just a quick doodle for the exact moment tea becomes a personality trait.',
    captionZh: '随手记录：当喝茶突然变成角色个性的一部分。',
  },
  28: {
    title: 'Soft Gaze',
    titleZh: '柔软目光',
    image: '/images/doodle-glasses-boy.jpg',
    caption: 'A gentle face study with watercolor edges and slightly messy thoughts.',
    captionZh: '一张带着水彩边缘与些许凌乱心绪的温柔头像练习。',
  },
  29: {
    title: 'Maid Daydream',
    titleZh: '女仆的白日梦',
    image: '/images/doodle-maid-girl.jpg',
    caption: 'A lace-filled little daydream drawn before the idea could disappear.',
    captionZh: '趁灵感消失之前，画下一场装满蕾丝的小小白日梦。',
  },
  30: {
    title: 'Flowers in Her Hair',
    titleZh: '发间花束',
    image: '/images/doodle-flower-girl.jpg',
    caption: 'Testing soft colors, tiny petals, and the feeling of early spring.',
    captionZh: '试试看柔和色彩、小小花瓣，以及初春刚到来的感觉。',
  },
  31: {
    title: 'Blue Idol',
    titleZh: '蓝色偶像',
    image: '/images/doodle-blue-idol.jpg',
    caption: 'A bright blue character doodle with a pocket-sized burst of energy.',
    captionZh: '一张明亮的蓝色角色涂鸦，装着口袋大小的活力。',
  },
  32: {
    title: 'Braided Girl Study',
    titleZh: '编发少女练习',
    image: '/images/sketch-braided-girl.jpg',
    caption: 'Keeping the lines loose and letting the braid find its own rhythm.',
    captionZh: '让线条保持松弛，也让辫子找到自己的节奏。',
  },
  33: {
    title: 'Little Witch Study',
    titleZh: '小魔女练习',
    image: '/images/sketch-witch-girl.jpg',
    caption: 'A red-line spell study: pointy hat, layered costume, instant story.',
    captionZh: '红线魔法练习：尖帽、层叠服装，以及立刻展开的小故事。',
  },
  34: {
    title: 'Red Hood Sketch',
    titleZh: '红帽速写',
    image: '/images/doodle-red-hood.webp',
    caption: 'One color, a few fast lines, and a character ready to wander off the page.',
    captionZh: '一种颜色、几笔快线，一个随时准备走出画面的角色。',
  },
  35: {
    title: 'Celestial Song Miku',
    titleZh: '星空歌姬初音',
    image: '/images/miku-celestial-song.png',
    caption: 'Singing through a blue constellation where every note becomes a star.',
    captionZh: '穿过蓝色星座歌唱，让每个音符都变成一颗星。',
  },
  36: {
    title: 'Sakura Flight',
    titleZh: '樱花飞行',
    image: '/images/sakura-miku-flight.jpg',
    caption: 'A ribbon of pink light, a sky full of petals, and nowhere else to be.',
    captionZh: '一缕粉色流光、满天花瓣，此刻不必去往别处。',
  },
  37: {
    title: 'Snow Miku Chibi Sheet',
    titleZh: '雪初音 Q 版设定',
    image: '/images/snow-miku-chibi-sheet.png',
    caption: 'Tiny expressions, tiny poses, and a whole winter world in one sheet.',
    captionZh: '小小表情、小小动作，一张设定里装下完整的冬日世界。',
  },
  38: {
    title: 'Panda Miku Character Sheet',
    titleZh: '熊猫初音角色设定',
    image: '/images/panda-miku-character-sheet.jpg',
    caption: 'Exploring every angle of a turquoise-and-panda character idea.',
    captionZh: '从每个角度展开一份青绿色与熊猫元素的角色灵感。',
  },
  39: {
    title: 'Alyna Mint Character Sheet',
    titleZh: 'Alyna 薄荷角色设定',
    image: '/images/alyna-mint-character-sheet.jpg',
    caption: 'Mint-green details, outfit notes, and a character slowly becoming real.',
    captionZh: '薄荷绿细节、服装笔记，一个角色正慢慢变得真实。',
  },
  40: {
    title: 'Twin Summer Idol Sheet',
    titleZh: '双子夏日偶像设定',
    image: '/images/twin-summer-idol-sheet.jpg',
    caption: 'Two summer looks, matching energy, and a splash of idol-stage color.',
    captionZh: '两套夏日造型、同频活力，再加一抹偶像舞台的颜色。',
  },
};

export const works: Work[] = rawWorks.map((work) => {
  const type = doodleIds.has(work.id)
    ? 'Doodle & Sketch'
    : ocIds.has(work.id)
      ? 'OC / Character Design'
      : 'Fanart';
  const format = squareIds.has(work.id)
    ? 'Square'
    : landscapeIds.has(work.id)
      ? 'Landscape'
      : 'Portrait';

  return {
    ...work,
    ...displayById[work.id],
    type,
    typeZh: type === 'Fanart' ? '同人作品' : type === 'OC / Character Design' ? 'OC / 角色设计' : '涂鸦与速写',
    format,
    formatZh: format === 'Landscape' ? '横版' : format === 'Portrait' ? '竖版' : '方形',
  };
});

export const featuredWorks = works.filter((w) => w.featured);
