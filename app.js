const DAY=new Date().toISOString().slice(0,10),$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const themes=[
 {title:'第一次见面 · 처음 뵙겠습니다',desc:'从“你好”和“我是……”开始。今天只掌握三句，也能完成一次真实的初次见面。',topic:'初次见面',tools:[['안녕하세요','annyeonghaseyo · 您好'],['저는 ___예요','jeoneun ___yeyo · 我是___'],['반가워요','bangawoyo · 很高兴见到你'],['네 / 아니요','ne / aniyo · 是 / 不是']],chips:[['안녕하세요!','您好！'],['저는 학생이에요.','我是学生。'],['반가워요!','很高兴见到您！']]},
 {title:'在咖啡馆点单 · 카페에서',desc:'认识咖啡、茶、水和“请给我”，用一个固定句型完成点单。',topic:'咖啡馆点单',tools:[['커피','keopi · 咖啡'],['물','mul · 水'],['주세요','juseyo · 请给我'],['감사합니다','gamsahamnida · 谢谢']],chips:[['커피 주세요.','请给我咖啡。'],['물 주세요.','请给我水。'],['감사합니다!','谢谢！']]},
 {title:'说喜欢什么 · 좋아해요',desc:'用“喜欢”和“不太喜欢”聊食物。先学整句，再慢慢认识助词。',topic:'喜好',tools:[['좋아해요','joahaeyo · 喜欢'],['안 좋아해요','an joahaeyo · 不喜欢'],['정말','jeongmal · 真的／非常'],['저도요','jeodoyo · 我也是']],chips:[['커피를 좋아해요.','我喜欢咖啡。'],['저도요!','我也是！'],['안 좋아해요.','我不喜欢。']]},
 {title:'问价格 · 얼마예요?',desc:'在商店看懂数字之前，先会问“多少钱”并听出常见回答。',topic:'购物',tools:[['이거','igeo · 这个'],['얼마예요?','eolmayeyo · 多少钱？'],['비싸요','bissayo · 贵'],['괜찮아요','gwaenchanayo · 没关系／不错']],chips:[['이거 얼마예요?','这个多少钱？'],['조금 비싸요.','有点贵。'],['괜찮아요.','没关系／还不错。']]},
 {title:'问路 · 어디예요?',desc:'用“在哪里”询问洗手间、地铁站和咖啡馆，认识最实用的位置词。',topic:'问路',tools:[['어디예요?','eodiyeyo · 在哪里？'],['여기','yeogi · 这里'],['저기','jeogi · 那里'],['화장실','hwajangsil · 洗手间']],chips:[['화장실이 어디예요?','洗手间在哪里？'],['여기예요?','是这里吗？'],['감사합니다.','谢谢。']]}
];
const seed=[...DAY].reduce((a,c)=>a+c.charCodeAt(0),0),theme=themes[seed%themes.length];
const sentenceData=[
 ['안녕하세요.','annyeonghaseyo','您好。','안-녕-하-세-요：五个音节块。녕的收音ㅇ不要单独加一个音。','HANGUL'],
 ['감사합니다.','gamsahamnida','谢谢。','实际听感接近“감사함니다”，ㅂ在ㄴ前鼻音化。','SOUND CHANGE'],
 ['저는 중국 사람이에요.','jeoneun jungguk saramieyo','我是中国人。','저는轻读，사람이에요连起来，不要每个字断开。','RHYTHM'],
 ['이름이 뭐예요?','ireumi mwoyeyo','您叫什么名字？','뭐是一个音节，嘴唇先圆；句尾轻轻上扬。','INTONATION'],
 ['반가워요.','bangawoyo','很高兴见到你。','가워连读，워发音时嘴唇圆，不读成中文“窝”。','LINKING'],
 ['네, 맞아요.','ne, majayo','是的，没错。','맞아요听起来接近“마자요”，ㅈ自然连到后一个元音。','LINKING'],
 ['아니요, 괜찮아요.','aniyo, gwaenchanayo','不用了，没关系。','괜是一个音节块，先慢读괜-찮-아-요。','HANGUL'],
 ['커피 주세요.','keopi juseyo','请给我咖啡。','커不是“科”，元音ㅓ更接近放松的 eo。','VOWEL'],
 ['물 주세요.','mul juseyo','请给我水。','물的末尾ㄹ是轻触音，舌尖碰一下上齿龈。','BATCHIM'],
 ['이거 얼마예요?','igeo eolmayeyo','这个多少钱？','이거和얼마之间不停太久，问句末尾上扬。','INTONATION'],
 ['저도 좋아해요.','jeodo joahaeyo','我也喜欢。','좋아的ㅎ很轻，整体接近“조아해요”。','SOUND CHANGE'],
 ['한국어를 공부해요.','hangugeoreul gongbuhaeyo','我学习韩语。','한국어中ㄱ连到어，听感是“한구거”。','LINKING'],
 ['천천히 말해 주세요.','cheoncheonhi malhae juseyo','请说慢一点。','천천히保持三个节拍；말해自然连读。','RHYTHM'],
 ['다시 말해 주세요.','dasi malhae juseyo','请再说一遍。','重音放在다시；其余平稳，不要像英语一样强弱过大。','RHYTHM'],
 ['잘 모르겠어요.','jal moreugesseoyo','我不太明白。','겠어요连成一个流畅尾巴，不逐字顿开。','ENDING'],
 ['화장실이 어디예요?','hwajangsiri eodiyeyo','洗手间在哪里？','실이发生连音，听起来接近“시리”。','LINKING'],
 ['여기 앉아도 돼요?','yeogi anjado dwaeyo','可以坐这里吗？','앉아连读近似“안자”；돼是一个音节。','SOUND CHANGE'],
 ['오늘 날씨가 좋아요.','oneul nalssiga joayo','今天天气很好。','좋아요听感接近“조아요”；날씨的ㅆ要紧音。','TENSE SOUND'],
 ['배가 고파요.','baega gopayo','我饿了。','고파요三个均匀音节，不要把고拖长。','RHYTHM'],
 ['맛있어요!','masisseoyo','很好吃！','常见自然读音接近“마시써요”，ㅆ要紧而短。','SOUND CHANGE'],
 ['물 좀 마실게요.','mul jom masilgeyo','我喝点水。','좀短而轻；실게요连成一组。','RHYTHM'],
 ['지금 가요.','jigeum gayo','现在走。','지금的收音ㅁ闭唇结束，再进入가。','BATCHIM'],
 ['내일 만나요.','naeil mannayo','明天见。','만나요中的ㄴㄴ稍微延长，但不要分开。','CONSONANT'],
 ['주말에 뭐 해요?','jumare mwo haeyo','周末做什么？','말에连读为“마레”；问句末尾上扬。','LINKING'],
 ['집에서 쉬어요.','jibeseo swieoyo','在家休息。','쉬是一个合成元音，嘴形从ㅜ滑向ㅣ。','VOWEL'],
 ['사진 찍어 주세요.','sajin jjigeo juseyo','请帮我拍照。','찍的ㅉ是紧音：短、紧、不送气。','TENSE SOUND'],
 ['카드로 결제할게요.','kadeuro gyeoljehalgeyo','我用卡付款。','결的收音ㄹ轻触；할게요连起来说。','BATCHIM'],
 ['현금이 없어요.','hyeongeumi eopseoyo','我没有现金。','금이连音；없어요常听作“업써요”。','SOUND CHANGE'],
 ['도와주세요.','dowajuseyo','请帮帮我。','도와是两个流畅音节，和주세요不断开。','LINKING'],
 ['괜찮으세요?','gwaenchaneuseyo','您还好吗？','찮으发生连音，慢练찮-으后再合并。','LINKING'],
 ['네, 괜찮아요.','ne, gwaenchanayo','嗯，我没事。','네短促回应，后半句语调自然下降。','INTONATION'],
 ['어디에서 왔어요?','eodieseo wasseoyo','您从哪里来？','왔어요听感接近“와써요”，ㅆ短而紧。','SOUND CHANGE'],
 ['저는 상하이에서 왔어요.','jeoneun sanghaieseo wasseoyo','我来自上海。','에서轻读；信息重心放在상하이。','RHYTHM'],
 ['한국은 처음이에요.','hangugeun cheoeumieyo','我是第一次来韩国。','국은连读；처음不要读成一个音节。','LINKING'],
 ['정말 재미있어요.','jeongmal jaemiisseoyo','真的很有意思。','재미있어요中미和있自然连接，结尾放松。','LINKING'],
 ['친구하고 같이 왔어요.','chingu-hago gachi wasseoyo','我和朋友一起来的。','같이固定读近似“가치”。','SOUND CHANGE'],
 ['시간이 있어요?','sigani isseoyo','您有时间吗？','간이连读；있어요读近似“이써요”。','LINKING'],
 ['지금은 조금 바빠요.','jigeumeun jogeum bappayo','现在有点忙。','바빠요的ㅃ是紧音，不要送气。','TENSE SOUND'],
 ['나중에 연락할게요.','najunge yeollakhalgeyo','晚点联系你。','연락中ㄴ+ㄹ常变为流畅的ㄹㄹ音。','SOUND CHANGE'],
 ['전화번호가 뭐예요?','jeonhwabeonhoga mwoyeyo','电话号码是多少？','전화不要按汉字音读；화要圆唇。','VOWEL'],
 ['잠시만 기다려 주세요.','jamsiman gidaryeo juseyo','请稍等。','잠시만作为一组，重心放在기다려。','RHYTHM'],
 ['버스가 언제 와요?','beoseuga eonje wayo','公交车什么时候来？','언제保持两拍，와요句尾上扬。','INTONATION'],
 ['지하철역이 멀어요?','jihacheolyeogi meoreoyo','地铁站远吗？','역이连读为“여기”；멀的ㄹ轻触。','LINKING'],
 ['왼쪽으로 가세요.','oenjjogeuro gaseyo','请往左走。','쪽的ㅉ紧而短；으로轻读。','TENSE SOUND'],
 ['오른쪽에 있어요.','oreunjjoge isseoyo','在右边。','른的收音ㄴ清楚闭合，再进入쪽。','BATCHIM'],
 ['똑바로 가세요.','ttokbaro gaseyo','请直走。','똑的ㄸ是紧音，末尾ㄱ只收住不爆破。','BATCHIM'],
 ['잘 먹겠습니다.','jal meokgetseumnida','我开动了。','먹的末尾ㄱ收住；습니다整体熟练成固定尾音。','BATCHIM'],
 ['잘 먹었습니다.','jal meogeotseumnida','我吃好了。','먹었连读，过去时었不要漏掉。','LINKING'],
 ['오늘도 수고했어요.','oneuldo sugohesseoyo','今天也辛苦了。','수고했어요自然连成两组：수고-했어요。','RHYTHM'],
 ['안녕히 가세요.','annyeonghi gaseyo','再见（对离开的人）。','녕히连读时ㅎ很轻；结尾礼貌下降。','ENDING']
];
const words=[
 ['안녕','annyeong · 你好／再见','안녕! 반가워요.','你好！很高兴见到你。'],['네','ne · 是／好的','네, 맞아요.','是的，没错。'],['아니요','aniyo · 不是／不用','아니요, 괜찮아요.','不用了，没关系。'],['사람','saram · 人','좋은 사람이에요.','是个好人。'],['친구','chingu · 朋友','제 친구예요.','这是我的朋友。'],['이름','ireum · 名字','이름이 뭐예요?','您叫什么名字？'],['한국','hanguk · 韩国','한국에 가요.','去韩国。'],['한국어','hangugeo · 韩语','한국어를 공부해요.','我学习韩语。'],['오늘','oneul · 今天','오늘 바빠요.','今天很忙。'],['내일','naeil · 明天','내일 만나요.','明天见。'],['지금','jigeum · 现在','지금 가요.','现在走。'],['여기','yeogi · 这里','여기 앉으세요.','请坐这里。'],['저기','jeogi · 那里','저기 보세요.','请看那里。'],['어디','eodi · 哪里','어디예요?','在哪里？'],['뭐','mwo · 什么','뭐 해요?','做什么？'],['물','mul · 水','물 주세요.','请给我水。'],['밥','bap · 饭／一餐','밥 먹었어요?','吃饭了吗？'],['커피','keopi · 咖啡','커피를 좋아해요.','我喜欢咖啡。'],['차','cha · 茶／车','차 한 잔 주세요.','请给我一杯茶。'],['우유','uyu · 牛奶','우유 있어요?','有牛奶吗？'],['집','jip · 家','집에 가요.','回家。'],['학교','hakgyo · 学校','학교에 있어요.','在学校。'],['회사','hoesa · 公司','회사에 가요.','去公司。'],['가게','gage · 商店','가게가 어디예요?','商店在哪里？'],['화장실','hwajangsil · 洗手间','화장실이 어디예요?','洗手间在哪里？'],['좋아요','joayo · 好／喜欢','네, 좋아요!','好呀！'],['싫어요','sireoyo · 不喜欢','매운 음식은 싫어요.','我不喜欢辣的食物。'],['괜찮아요','gwaenchanayo · 没关系／还好','저는 괜찮아요.','我没事。'],['맛있어요','masisseoyo · 好吃','정말 맛있어요.','真的很好吃。'],['비싸요','bissayo · 贵','조금 비싸요.','有点贵。'],['싸요','ssayo · 便宜','이거 싸요.','这个便宜。'],['커요','keoyo · 大','가방이 커요.','包很大。'],['작아요','jagayo · 小','조금 작아요.','有点小。'],['많아요','manayo · 多','사람이 많아요.','人很多。'],['없어요','eopseoyo · 没有','시간이 없어요.','没有时间。'],['있어요','isseoyo · 有／在','여기 있어요.','在这里。'],['가요','gayo · 去','같이 가요.','一起去吧。'],['와요','wayo · 来','친구가 와요.','朋友要来。'],['먹어요','meogeoyo · 吃','같이 먹어요.','一起吃吧。'],['마셔요','masyeoyo · 喝','물을 마셔요.','喝水。'],['봐요','bwayo · 看／见','내일 봐요.','明天见。'],['해요','haeyo · 做','뭐 해요?','做什么？'],['주세요','juseyo · 请给我','메뉴 주세요.','请给我菜单。'],['감사합니다','gamsahamnida · 谢谢','정말 감사합니다.','真的谢谢您。'],['미안해요','mianhaeyo · 对不起','늦어서 미안해요.','对不起，我迟到了。'],['잠깐만','jamkkanman · 等一下','잠깐만요!','请稍等！'],['다시','dasi · 再一次','다시 말해 주세요.','请再说一遍。'],['천천히','cheoncheonhi · 慢慢地','천천히 가세요.','请慢慢走。'],['같이','gachi · 一起','같이 공부해요.','一起学习吧。'],['정말','jeongmal · 真的／非常','정말 좋아요.','真的很好。']
];
const sentences=sentenceData.map(x=>({ko:x[0],roman:x[1],zh:x[2],tip:x[3],focus:x[4]}));
const cards=words.map(x=>({word:x[0],meaning:x[1],example:x[2],zh:x[3],hint:'先观察音节块，再试着读出来'}));
const vowels=[
 {letter:'ㅏ',syllable:'아',roman:'a',zh:'接近中文“啊”',mouth:'嘴巴自然张开，舌位低，声音明亮。',group:'基础元音'},
 {letter:'ㅑ',syllable:'야',roman:'ya',zh:'接近中文“呀”',mouth:'先快速带出 y，再进入 ㅏ；两条短线提示多一个 y 音。',group:'基础元音'},
 {letter:'ㅓ',syllable:'어',roman:'eo',zh:'中文没有完全相同的音',mouth:'嘴巴放松微张，舌位比 ㅏ 稍高；不要读成“哦”。',group:'基础元音'},
 {letter:'ㅕ',syllable:'여',roman:'yeo',zh:'在 ㅓ 前加入轻微 y 音',mouth:'先短促发 y，再进入放松的 ㅓ。',group:'基础元音'},
 {letter:'ㅗ',syllable:'오',roman:'o',zh:'接近中文“哦”，但更短',mouth:'双唇收圆向前，舌位较高。',group:'基础元音'},
 {letter:'ㅛ',syllable:'요',roman:'yo',zh:'接近中文“哟”',mouth:'双唇收圆，先带 y 再发 ㅗ。',group:'基础元音'},
 {letter:'ㅜ',syllable:'우',roman:'u',zh:'接近中文“乌”',mouth:'双唇收得更小并向前突出，声音短而集中。',group:'基础元音'},
 {letter:'ㅠ',syllable:'유',roman:'yu',zh:'接近中文“优”',mouth:'先带 y，再保持 ㅜ 的圆唇嘴形。',group:'基础元音'},
 {letter:'ㅡ',syllable:'으',roman:'eu',zh:'中文没有完全相同的音',mouth:'双唇向两侧放平，舌位居中偏后；不要读成“乌”。',group:'基础元音'},
 {letter:'ㅣ',syllable:'이',roman:'i',zh:'接近中文“衣”',mouth:'嘴角向两侧拉开，舌位高而靠前。',group:'基础元音'},
 {letter:'ㅐ',syllable:'애',roman:'ae',zh:'现代韩语中接近“诶”',mouth:'嘴巴比 ㅔ 张得略大；现代口语里常与 ㅔ 很接近。',group:'基础元音'},
 {letter:'ㅔ',syllable:'에',roman:'e',zh:'接近中文“诶”',mouth:'嘴巴微张、嘴角稍向两侧；与 ㅐ 的差异很小。',group:'基础元音'},
 {letter:'ㅒ',syllable:'얘',roman:'yae',zh:'在 ㅐ 前加入 y 音',mouth:'先发轻微 y，再进入 ㅐ；常见于 얘（这孩子／这个）。',group:'带 y 元音'},
 {letter:'ㅖ',syllable:'예',roman:'ye',zh:'接近中文“耶”',mouth:'先发 y，再进入 ㅔ；例如 예（是／好的）。',group:'带 y 元音'},
 {letter:'ㅘ',syllable:'와',roman:'wa',zh:'接近中文“哇”',mouth:'从 ㅗ 的圆唇快速滑向 ㅏ 的张口。',group:'复合元音'},
 {letter:'ㅙ',syllable:'왜',roman:'wae',zh:'接近中文“外／喂”之间',mouth:'从圆唇开始，快速滑向 ㅐ；例如 왜（为什么）。',group:'复合元音'},
 {letter:'ㅚ',syllable:'외',roman:'oe / we',zh:'现代口语常接近“we”',mouth:'先圆唇再向前元音滑动；实际常与 ㅙ、ㅞ 接近。',group:'复合元音'},
 {letter:'ㅝ',syllable:'워',roman:'wo',zh:'从“乌”滑向 ㅓ',mouth:'先发 ㅜ 的圆唇，再放松嘴巴进入 ㅓ。',group:'复合元音'},
 {letter:'ㅞ',syllable:'웨',roman:'we',zh:'接近英文 we 的元音开头',mouth:'先圆唇发 ㅜ，再滑向 ㅔ。',group:'复合元音'},
 {letter:'ㅟ',syllable:'위',roman:'wi',zh:'接近中文“威”',mouth:'先保持 ㅜ 的圆唇，再快速拉开到 ㅣ。',group:'复合元音'},
 {letter:'ㅢ',syllable:'의',roman:'ui',zh:'由 ㅡ 滑向 ㅣ',mouth:'先用平唇发 ㅡ，再滑向 ㅣ；作助词时有时读得接近“에”。',group:'复合元音'}
];
const foundationLessons=[
 {unit:'第 1 单元 · 韩文字母',title:'韩文像搭积木：一个方块是一个音节',type:'한글',explain:'韩文不是图画。每个方块由“辅音 + 元音”拼成，从左到右或从上到下读。例如 ㄱ(g/k) 和 ㅏ(a) 合在一起就是 가(ga)。先认部件，再拼方块。',examples:[['ㄱ + ㅏ','가 · ga，读作“嘎”'],['ㄴ + ㅏ','나 · na，读作“那”'],['ㅁ + ㅏ','마 · ma，读作“妈”']],q:'ㄴ 和 ㅏ 合起来是哪一个音节？',opts:['가','나','마'],ans:1,why:'ㄴ(n) + ㅏ(a) = 나(na)，所以答案是 나。'},
 {unit:'第 2 单元 · 基本元音',title:'ㅏ、ㅓ、ㅗ、ㅜ：看“小短线”的方向',type:'元音',explain:'ㅏ(a) 的短线向右，ㅓ(eo) 向左；ㅗ(o) 的短线向上，ㅜ(u) 向下。把形状和嘴形一起记，比只背罗马音更牢。',examples:[['ㅏ','a · 发“啊”音'],['ㅓ','eo · 发放松的“哦”音'],['ㅗ / ㅜ','o / u · 圆唇发音']],q:'短线向下的元音是哪一个？',opts:['ㅏ','ㅗ','ㅜ'],ans:2,why:'ㅜ 的短线向下，读作 u。'},
 {unit:'第 3 单元 · 基本辅音',title:'先认识最常用的 ㄱ、ㄴ、ㄷ、ㄹ、ㅁ',type:'辅音',explain:'ㄱ像舌根挡住气流，ㄴ像舌尖抬起，ㅁ像嘴巴的方框。韩语辅音会随位置略微变音，初学时先能认、能拼，不必追求一次完美。',examples:[['ㄱ','近似 g/k 音'],['ㄴ','近似 n 音'],['ㅁ','近似 m 音']],q:'哪个辅音的声音最接近 m？',opts:['ㄱ','ㄴ','ㅁ'],ans:2,why:'ㅁ 双唇闭合，声音接近 m。'},
 {unit:'第 4 单元 · 收音',title:'音节下面的小尾巴：받침（收音）',type:'发音',explain:'像 밥、물、집 下面都有收音。收音要短短地“收住”，不要另加一个元音。밥 的 ㅂ 收住双唇，不读成“ba-bu”。',examples:[['밥','bap · 饭'],['물','mul · 水'],['집','jip · 家']],q:'下面哪个词有收音？',opts:['가','나','밥'],ans:2,why:'밥 的下方 ㅂ 就是收音。'},
 {unit:'第 5 单元 · 基础句子',title:'“A 是 B”：A는 B예요 / 이에요',type:'句型',explain:'介绍自己时说“저는 학생이에요”（我是学生）。名词以元音结尾常接 예요，以辅音结尾常接 이에요。初学先把整句当成积木使用。',examples:[['저는','我 + 主题'],['학생이에요','是学生'],['친구예요','是朋友']],q:'“我是学生”是哪一句？',opts:['저는 학생이에요.','저는 물이에요.','학생은 어디예요?'],ans:0,why:'저는 학생이에요 = 我是学生。'},
 {unit:'第 6 单元 · 助词',title:'은/는：告诉别人“我要说的是……”',type:'语法',explain:'은/는 放在话题后面。저는 表示“说到我呢……”。前一个词有收音用 은，没有收音用 는。它像一个小路标，不需要逐字翻译。',examples:[['저 + 는','저는 · 我呢'],['오늘 + 은','오늘은 · 今天呢'],['한국 + 은','한국은 · 韩国呢']],q:'저 后面应该接哪一个？',opts:['은','는','을'],ans:1,why:'저 没有收音，所以接 는：저는。'},
 {unit:'第 7 单元 · 礼貌表达',title:'句尾加 요，说话更有礼貌',type:'礼貌语',explain:'与不熟悉的人、老师、店员说话时，常用 요 结尾：가요、먹어요、좋아요。요 不等于某个中文词，它让整句话听起来礼貌柔和。',examples:[['가요','去'],['먹어요','吃'],['좋아요','好／喜欢']],q:'对店员说话，哪一句更合适？',opts:['물 줘.','물 주세요.','물!'],ans:1,why:'주세요 是礼貌的“请给我”。'},
 {unit:'第 8 单元 · 疑问句',title:'不用换词序，语调上扬就能提问',type:'句型',explain:'韩语常在同一个句子末尾把语调抬高来提问：학생이에요.（是学生。）→ 학생이에요?（是学生吗？）书写时别忘了问号。',examples:[['뭐예요?','是什么？'],['어디예요?','在哪里？'],['학생이에요?','是学生吗？']],q:'“在哪里？”是哪一句？',opts:['뭐예요?','어디예요?','좋아요?'],ans:1,why:'어디 是“哪里”，어디예요? 就是“在哪里？”'},
 {unit:'第 9 单元 · 否定',title:'在动词前放 안：简单说“不”',type:'语法',explain:'안 放在动词或形容词前面，表示“不”：가요（去）→ 안 가요（不去），좋아해요（喜欢）→ 안 좋아해요（不喜欢）。',examples:[['안 가요','不去'],['안 먹어요','不吃'],['안 비싸요','不贵']],q:'“不吃”应该怎么说？',opts:['먹어요','안 먹어요','안 가요'],ans:1,why:'안 + 먹어요 = 안 먹어요（不吃）。'},
 {unit:'第 10 单元 · 小学生阅读',title:'读一个三句小故事',type:'阅读',explain:'민수는 학생이에요. 오늘 학교에 가요. 친구를 만나요. 不需要分析所有语法，先找认识的词：학생（学生）、오늘（今天）、학교（学校）、친구（朋友）。',examples:[['민수는 학생이에요.','民秀是学生。'],['학교에 가요.','去学校。'],['친구를 만나요.','见朋友。']],q:'民秀今天去哪里？',opts:['咖啡馆','学校','家'],ans:1,why:'故事里说“학교에 가요”，意思是去学校。'}
];
const foundation=foundationLessons[seed%foundationLessons.length];
const key='haru-korean-'+DAY;let state=JSON.parse(localStorage.getItem(key)||'null')||{chat:[],chatSec:0,pronDone:[],vowelDone:[],cardIndex:0,cardRatings:[],foundationDone:false};if(typeof state.foundationDone!=='boolean')state.foundationDone=false;if(!Array.isArray(state.vowelDone))state.vowelDone=[];const save=()=>{localStorage.setItem(key,JSON.stringify(state));updateHome()};
function show(view){$$('.view,.nav').forEach(x=>x.classList.remove('active'));$('#'+view).classList.add('active');$(`.nav[data-view="${view}"]`).classList.add('active');$('#pageTitle').textContent={home:'안녕하세요, learner.',chat:'천천히 말해도 괜찮아요.',pronunciation:'한글을 소리로 연결해요.',vowels:'모음을 정확하게 들어요.',foundation:'기초부터 차근차근 배워요.',cards:'한 단어씩 기억해요.'}[view];scrollTo(0,0)}
$$('.nav').forEach(b=>b.onclick=()=>show(b.dataset.view));$$('.go').forEach(b=>b.onclick=()=>show(b.dataset.go));
$('#dateLine').textContent=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'long'}).format(new Date()).toUpperCase();$('#themeTitle').textContent=theme.title;$('#themeDesc').textContent=theme.desc;$('#lessonTopic').textContent=theme.topic;$('#toolkit').innerHTML=theme.tools.map(x=>`<div class="tool-item"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');$('#replyChips').innerHTML=theme.chips.map(x=>`<button class="reply-chip" data-ko="${x[0]}"><b>${x[0]}</b><small>${x[1]}</small></button>`).join('');
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),1800)}
function updateHome(){let cp=Math.min(100,state.chatSec/12),pp=state.pronDone.length*2,vp=Math.round(state.vowelDone.length/21*100),fp=state.foundationDone?100:0,ap=state.cardRatings.length*2;$('#chatProgress').style.width=cp+'%';$('#pronProgress').style.width=pp+'%';$('#vowelProgress').style.width=vp+'%';$('#foundationProgress').style.width=fp+'%';$('#cardProgress').style.width=ap+'%';$('#doneCount').textContent=`${[cp>=100,pp>=100,vp>=100,fp>=100,ap>=100].filter(Boolean).length} / 5 完成`}
$('#week').innerHTML=Array.from({length:7},(_,i)=>`<i class="${i<Math.min(7,Number(localStorage.getItem('haru-streak')||1))?'done':''}"></i>`).join('');$('#streak').textContent=localStorage.getItem('haru-streak')||1;
const replies=[['아주 좋아요! 이름이 뭐예요?','非常好！你叫什么名字？'],['반가워요! 오늘 기분이 어때요?','很高兴认识你！今天心情怎么样？'],['네, 잘했어요. 커피를 좋아해요?','对，说得很好。你喜欢咖啡吗？'],['저도요! 오늘 뭐 해요?','我也是！今天做什么？'],['좋아요. 천천히 말해도 괜찮아요.','很好。慢慢说也没关系。']];
const jiminTranslations=new Map(replies.map(x=>x));
function completeJiminTranslation(text,note=''){
 if(jiminTranslations.has(text))return jiminTranslations.get(text);
 let current=text.match(/^안녕하세요! 오늘은 “(.+)”을 배워요\. 😊$/);if(current)return `你好！今天学习“${current[1]}”。可以点击下方提示回答。`;
 let legacy=text.match(/^안녕하세요!\s*(안녕하세요|커피|좋아해요|이거|어디예요\?)\s*😊$/);if(legacy){let meaning={'안녕하세요':'您好','커피':'咖啡','좋아해요':'喜欢','이거':'这个','어디예요?':'在哪里？'}[legacy[1]];return `您好！“${legacy[1]}”的意思是“${meaning}”。可以点击下方提示回答。`}
 return /[\u4e00-\u9fff]/.test(note)?note:'这是一句韩语练习句，请结合今日工具箱理解。';
}
function addMsg(text,who='jimin',note=''){let d=document.createElement('div');d.className='msg '+(who==='user'?'user':'');let fullNote=who==='jimin'?completeJiminTranslation(text,note):'';let translated=who==='jimin'?`<small class="translation-note">中文：${fullNote}</small>`:'';d.innerHTML=`<div class="bubble">${text.replace(/[<>]/g,'')}${translated}</div><small>${new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</small>`;$('#messages').append(d);$('#messages').scrollTop=9999}
if(!state.chat.length){state.chat.push({who:'jimin',text:`안녕하세요! 오늘은 “${theme.topic}”을 배워요. 😊`,note:`你好！今天学习“${theme.topic}”。可以点击下方提示回答。`});save()}
let chatMigrated=false;state.chat.forEach(m=>{if(m.who==='jimin'){let fixed=completeJiminTranslation(m.text,m.note);if(fixed!==m.note){m.note=fixed;chatMigrated=true}}addMsg(m.text,m.who,m.note)});if(chatMigrated)save();
let timerId=null;function startTimer(){if(timerId)return;timerId=setInterval(()=>{state.chatSec=Math.min(1200,state.chatSec+1);let left=1200-state.chatSec;$('#timer').textContent=`${String(Math.floor(left/60)).padStart(2,'0')}:${String(left%60).padStart(2,'0')}`;if(state.chatSec%10===0)save();if(!left)finishChat()},1000)}$('#timer').textContent=`${String(Math.floor((1200-state.chatSec)/60)).padStart(2,'0')}:${String((1200-state.chatSec)%60).padStart(2,'0')}`;
function sendChat(){let t=$('#chatText').value.trim();if(!t)return;startTimer();addMsg(t,'user');state.chat.push({who:'user',text:t});$('#chatText').value='';setTimeout(()=>{let r=replies[state.chat.filter(x=>x.who==='user').length%replies.length];addMsg(r[0],'jimin',r[1]);state.chat.push({who:'jimin',text:r[0],note:r[1]});save();speak(r[0])},350);save()}
$('#sendChat').onclick=sendChat;$('#chatText').onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||!e.shiftKey)){e.preventDefault();sendChat()}};$$('.reply-chip').forEach(b=>b.onclick=()=>{$('#chatText').value=b.dataset.ko;sendChat()});
let koreanVoices=[];
function voiceQualityScore(v){let n=(v.name+' '+v.voiceURI).toLowerCase(),score=0;if(/^ko([-_]|$)/i.test(v.lang))score+=100;if(/natural|neural|premium|enhanced|online/.test(n))score+=60;if(/sunhi|yuna|heami|google.*korean|한국/.test(n))score+=25;if(v.localService)score+=5;return score}
function loadKoreanVoices(){
 koreanVoices=speechSynthesis.getVoices().filter(v=>/^ko([-_]|$)/i.test(v.lang)).sort((a,b)=>voiceQualityScore(b)-voiceQualityScore(a));let saved=localStorage.getItem('haru-korean-voice'),select=$('#koreanVoice');
 if(!koreanVoices.length){select.innerHTML='<option value="">使用系统韩语音色</option>';return}
 select.innerHTML=koreanVoices.map((v,i)=>`<option value="${v.voiceURI}" ${saved===v.voiceURI||(!saved&&i===0)?'selected':''}>${/natural|neural|premium|enhanced|online/i.test(v.name)?'★ ':''}${v.name}</option>`).join('');
}
function speak(t){if(!('speechSynthesis'in window)){toast('当前浏览器没有语音朗读功能');return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(String(t).replace(/\s+/g,' ').trim()),chosen=koreanVoices.find(v=>v.voiceURI===$('#koreanVoice').value)||koreanVoices[0];u.lang='ko-KR';if(chosen)u.voice=chosen;u.rate=Number($('#voiceRate').value||.92);u.pitch=.98;u.volume=1;setTimeout(()=>speechSynthesis.speak(u),35)}
speechSynthesis.onvoiceschanged=loadKoreanVoices;loadKoreanVoices();$('#koreanVoice').onchange=e=>{localStorage.setItem('haru-korean-voice',e.target.value);speak('안녕하세요. 만나서 반가워요.')};$('#voiceRate').value=localStorage.getItem('haru-voice-rate')||'0.92';$('#voiceRate').onchange=e=>{localStorage.setItem('haru-voice-rate',e.target.value);speak('천천히, 자연스럽게 말해 볼게요.')};$('#testVoice').onclick=()=>speak('안녕하세요. 오늘도 즐겁게 한국어를 공부해요.');
$('#speakLast').onclick=()=>{let m=[...state.chat].reverse().find(x=>x.who==='jimin');if(m)speak(m.text)};
function finishChat(){clearInterval(timerId);timerId=null;let us=state.chat.filter(x=>x.who==='user').map(x=>x.text),fb=[];us.forEach(t=>{if(/안녕하새요/.test(t))fb.push(['안녕하새요','안녕하세요','세요 固定写作 세요，不是 새요。']);if(/감사함니다/.test(t))fb.push(['감사함니다','감사합니다','听起来像 함니다，但标准拼写保留 합。']);if(/저는.*(이예요)/.test(t))fb.push(['名词 + 이예요','辅音后 이에요；元音后 예요','例如 학생이에요、친구예요。'])});if(!fb.length)fb.push(['今天的开口很成功','把学过的整句再说一遍','零基础阶段先形成声音记忆，比一次理解全部语法更重要。'],['下一步','尝试不看罗马音读韩文','罗马音只是扶手，韩文字母才最接近真实发音。']);$('#feedbackBody').innerHTML=`<div class="feedback-grid">${fb.map(x=>`<div class="feedback-card"><b class="fix">${x[0]}</b><p><strong>建议：</strong>${x[1]}</p><p>${x[2]}</p></div>`).join('')}</div>`;$('#feedback').classList.remove('hidden');$('#feedback').scrollIntoView({behavior:'smooth'});state.chatSec=Math.max(1200,state.chatSec);save()}
$('#finishChat').onclick=finishChat;$('#closeFeedback').onclick=()=>$('#feedback').classList.add('hidden');
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;function recognize(button,done){if(!SR){toast('请使用 Edge 或 Chrome 开启语音识别');return}let r=new SR();r.lang='ko-KR';r.interimResults=false;button.classList.add(button.id==='chatMic'?'listening':'recording');r.onresult=e=>done(e.results[0][0].transcript,e.results[0][0].confidence);r.onend=()=>button.classList.remove('listening','recording');r.onerror=()=>toast('没有听清，请靠近麦克风慢慢再读一次');r.start()}$('#chatMic').onclick=()=>recognize($('#chatMic'),t=>{$('#chatText').value=t;sendChat()});
let si=0;function renderSentenceList(){$('#sentenceList').innerHTML=sentences.map((s,i)=>`<button class="sentence-item ${i===si?'active':''} ${state.pronDone.includes(i)?'done':''}" data-i="${i}"><b>${String(i+1).padStart(2,'0')}</b><span>${s.ko}</span></button>`).join('');$$('.sentence-item').forEach(b=>b.onclick=()=>{si=+b.dataset.i;renderSentence()})}
function renderSentence(){let s=sentences[si];$('#sentenceNo').textContent=String(si+1).padStart(2,'0');$('#sentenceText').textContent=s.ko;$('#sentenceZh').textContent=s.zh;$('#pronTip').textContent=s.tip;$('#focusTag').textContent=s.focus;$('#soundMap').innerHTML=`<strong>${s.roman}</strong><br><small>罗马音仅用于起步。先听一遍，再看韩文音节块跟读。</small>`;$('#pronResult').classList.add('hidden');renderSentenceList()}
$('#listenSentence').onclick=()=>speak(sentences[si].ko);$('#recordSentence').onclick=()=>recognize($('#recordSentence'),(t,c)=>{let target=[...sentences[si].ko.replace(/[^가-힣]/g,'')],heard=[...t.replace(/[^가-힣]/g,'')],match=target.filter(ch=>heard.includes(ch)).length,score=Math.max(40,Math.min(98,Math.round(match/Math.max(1,target.length)*75+(c||.65)*25)));$('#pronResult').innerHTML=`<strong>${score} 分</strong><p>识别到：“${t}”</p><p>${score>82?'音节清晰。下一遍请少看罗马音，保持句尾自然。':'先逐个音节块读清楚，再按示范速度连接起来。'}</p>`;$('#pronResult').classList.remove('hidden');if(!state.pronDone.includes(si))state.pronDone.push(si);save();renderSentenceList()});$('#prevSentence').onclick=()=>{si=(si+49)%50;renderSentence()};$('#nextSentence').onclick=()=>{if(!state.pronDone.includes(si))state.pronDone.push(si);si=(si+1)%50;save();renderSentence()};renderSentence();
let vi=0,vowelFlipped=false;
function renderVowel(){let v=vowels[vi];$('#vowelNo').textContent=String(vi+1).padStart(2,'0');$('#vowelGroup').textContent=v.group;$('#vowelLetter').textContent=v.letter;$('#vowelSyllable').textContent=v.syllable;$('#vowelRoman').textContent=v.roman;$('#vowelChinese').textContent=v.zh;$('#vowelMouth').textContent='嘴形提示：'+v.mouth;$('#vowelCard').classList.remove('flipped');vowelFlipped=false;$('#vowelGrid').innerHTML=vowels.map((x,i)=>`<button class="vowel-tile ${i===vi?'active':''} ${state.vowelDone.includes(i)?'done':''}" data-vowel="${i}" title="${x.zh}">${x.letter}</button>`).join('');$$('[data-vowel]').forEach(b=>b.onclick=()=>{vi=+b.dataset.vowel;renderVowel()})}
$('#vowelCard').onclick=()=>{vowelFlipped=!vowelFlipped;$('#vowelCard').classList.toggle('flipped',vowelFlipped)};$('#listenVowel').onclick=()=>speak(vowels[vi].syllable);$('#markVowel').onclick=()=>{if(!state.vowelDone.includes(vi))state.vowelDone.push(vi);save();renderVowel();toast(`${vowels[vi].letter} 已加入“掌握”列表`)};$('#prevVowel').onclick=()=>{vi=(vi+20)%21;renderVowel()};$('#nextVowel').onclick=()=>{vi=(vi+1)%21;renderVowel()};renderVowel();
let flipped=false;function renderCard(){let i=state.cardIndex%50,c=cards[i];$('#flashcard').classList.remove('flipped');flipped=false;$('#rating').classList.add('hidden');$('#cardNo').textContent=String(i+1).padStart(2,'0');$('#cardWord').textContent=c.word;$('#cardHint').textContent=c.hint;$('#cardMeaning').textContent=c.meaning;$('#cardExample').textContent=c.example;$('#cardExampleZh').textContent=c.zh;updateCardStats()}$('#flashcard').onclick=()=>{flipped=!flipped;$('#flashcard').classList.toggle('flipped',flipped);$('#rating').classList.toggle('hidden',!flipped);if(flipped)speak(cards[state.cardIndex%50].word)};
$$('[data-rate]').forEach(b=>b.onclick=()=>{state.cardRatings.push({word:cards[state.cardIndex%50].word,rate:b.dataset.rate,date:DAY,next:{again:0,hard:1,good:3,easy:7}[b.dataset.rate]});state.cardIndex=Math.min(50,state.cardIndex+1);save();if(state.cardIndex>=50){toast('오늘 공부 끝! 今日 50 张完成。');state.cardIndex=0}renderCard()});function updateCardStats(){let n=state.cardRatings.length,g=state.cardRatings.filter(x=>['good','easy'].includes(x.rate)).length,h=n-g;$('#cardsLeft').textContent=Math.max(0,50-n);$('#cardsGood').textContent=g;$('#cardsHard').textContent=h;$('#cardRing').style.setProperty('--pct',Math.min(100,n*2));$('#cardRing strong').textContent=n}
function renderFoundation(){
 const idx=seed%foundationLessons.length;
 $('#foundationDay').textContent=String(idx+1).padStart(2,'0');$('#foundationType').textContent=foundation.type;$('#foundationUnit').textContent=foundation.unit;$('#foundationTitle').textContent=foundation.title;$('#foundationExplain').textContent=foundation.explain;
 $('#foundationExamples').innerHTML=foundation.examples.map(x=>`<div class="foundation-example"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');
 $('#foundationSteps').innerHTML=foundationLessons.map((x,i)=>`<div class="foundation-step ${i===idx?'active':''}">${String(i+1).padStart(2,'0')} · ${x.title}</div>`).join('');
 $('#quizQuestion').textContent=foundation.q;$('#quizOptions').innerHTML=foundation.opts.map((x,i)=>`<button data-answer="${i}">${x}</button>`).join('');
 $('#quizResult').classList.add('hidden');
 $$('[data-answer]').forEach(b=>b.onclick=()=>{let ok=+b.dataset.answer===foundation.ans;$('#quizResult').innerHTML=`<strong>${ok?'答对了！ 잘했어요!':'再想一想'}</strong><p>${foundation.why}</p>`;$('#quizResult').classList.remove('hidden');if(ok){state.foundationDone=true;save();toast('基础课完成，今天又前进了一步！')}})
}
function auditAllTranslations(){
 const hasZh=v=>typeof v==='string'&&/[\u4e00-\u9fff]/.test(v),issues=[];
 themes.forEach((t,ti)=>{t.tools.forEach((x,i)=>{if(!hasZh(x[1]))issues.push(`主题${ti+1}工具${i+1}`)});t.chips.forEach((x,i)=>{if(!hasZh(x[1]))issues.push(`主题${ti+1}提示${i+1}`)})});
 replies.forEach((x,i)=>{if(!hasZh(x[1]))issues.push(`伙伴回复${i+1}`)});
 sentences.forEach((x,i)=>{if(!hasZh(x.zh)||!hasZh(x.tip))issues.push(`发音句${i+1}`)});
 cards.forEach((x,i)=>{if(!hasZh(x.meaning)||!hasZh(x.zh)||!hasZh(x.hint))issues.push(`记忆卡${i+1}`)});
 vowels.forEach((x,i)=>{if(!hasZh(x.zh)||!hasZh(x.mouth))issues.push(`元音卡${i+1}`)});
 foundationLessons.forEach((x,i)=>{if(!hasZh(x.title)||!hasZh(x.explain)||!hasZh(x.q)||!hasZh(x.why)||x.examples.some(e=>!hasZh(e[1])))issues.push(`基础课${i+1}`)});
 state.chat.filter(x=>x.who==='jimin').forEach((x,i)=>{if(!hasZh(completeJiminTranslation(x.text,x.note)))issues.push(`历史对话${i+1}`)});
 if(issues.length)console.error('中文翻译完整性检查未通过：',issues);else console.info('中文翻译完整性检查通过：对话、提示、发音、记忆卡、基础课均完整。');return issues;
}
$('#resetDay').onclick=()=>{if(confirm('要清空今天的全部学习记录吗？')){localStorage.removeItem(key);location.reload()}};renderFoundation();updateHome();renderCard();auditAllTranslations();
if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(err=>console.warn('离线缓存未启用：',err)));
