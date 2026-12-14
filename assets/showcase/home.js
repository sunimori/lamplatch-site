(()=>{
'use strict';
const app={"id":"lamplatch","name":"Lamp & Latch","frames":["1.webp","2.webp","3.webp","4.webp"],"platforms":["iPhone"],"studio":"https://sunimori.com/","appStore":"https://apps.apple.com/app/id6819733922","folder":"/assets/shots/","localized":true,"shots":["de","en","es","fr","it","ja","ko","pt-BR","ru","zh-Hans","zh-Hant"]};
const labels={"en":{"label":"English","short":"EN","language":"Language","skip":"Skip to content","appStore":"Download on the App Store","support":"Support","privacy":"Privacy","sitePrivacy":"Website privacy","top":"Back to top","scroll":"Scroll to explore","play":"Resume animation","pause":"Pause animation","close":"Close","words":{"Overview":"Overview","Features":"Features","Gameplay":"Gameplay","Watch trailer":"Watch trailer","App preview":"App preview","Screenshots":"Screenshots","Try the basics":"Try the basics","Free download":"Free download","Next image":"Next image","Previous image":"Previous image","Sunlight through leaves":"Sunlight through leaves","The surface of the water":"The surface of the water","Fresh green leaves":"Fresh green leaves","Explore":"Explore"}},"zh-Hans":{"label":"简体中文","short":"简中","language":"语言","skip":"跳至正文","appStore":"在 App Store 下载","support":"支持","privacy":"隐私","sitePrivacy":"网站隐私","top":"回到顶部","scroll":"向下滚动探索","play":"继续动画","pause":"暂停动画","close":"关闭","words":{"Overview":"Overview","Features":"Features","Gameplay":"Gameplay","Watch trailer":"Watch trailer","App preview":"App preview","Screenshots":"Screenshots","Try the basics":"Try the basics","Free download":"Free download","Next image":"Next image","Previous image":"Previous image","Sunlight through leaves":"Sunlight through leaves","The surface of the water":"The surface of the water","Fresh green leaves":"Fresh green leaves","Explore":"Explore"}},"zh-Hant":{"label":"繁體中文","short":"繁中","language":"語言","skip":"跳至正文","appStore":"在 App Store 下載","support":"支援","privacy":"隱私","sitePrivacy":"網站隱私權","top":"回到頂端","scroll":"向下捲動探索","play":"繼續動畫","pause":"暫停動畫","close":"關閉","words":{"Overview":"概覽","Features":"學習體驗","Gameplay":"遊戲玩法","Watch trailer":"實機短片","App preview":"介面預覽","Screenshots":"實機畫面","Try the basics":"可試用","Free download":"免費下載","Next image":"下一張","Previous image":"上一張","Sunlight through leaves":"從樹葉間灑下的陽光","The surface of the water":"水面","Fresh green leaves":"初夏的綠葉","Explore":"探索"}},"ja":{"label":"日本語","short":"JA","language":"言語","skip":"本文へ移動","appStore":"App Store でダウンロード","support":"サポート","privacy":"プライバシー","sitePrivacy":"ウェブサイトのプライバシー","top":"ページ上部へ","scroll":"スクロールして探索","play":"アニメーションを再開","pause":"アニメーションを一時停止","close":"閉じる","words":{"Overview":"概要","Features":"特長","Gameplay":"遊び方","Watch trailer":"動画を見る","App preview":"プレビュー","Screenshots":"画面を見る","Try the basics":"お試し","Free download":"無料ダウンロード","Next image":"次の画像","Previous image":"前の画像","Sunlight through leaves":"木の葉の間から差す光","The surface of the water":"水の表面","Fresh green leaves":"新緑の葉","Explore":"体験する"}},"ko":{"label":"한국어","short":"KO","language":"언어","skip":"본문으로 이동","appStore":"App Store에서 다운로드","support":"지원","privacy":"개인정보","sitePrivacy":"웹사이트 개인정보 처리방침","top":"맨 위로","scroll":"스크롤하여 둘러보기","play":"애니메이션 재개","pause":"애니메이션 일시 정지","close":"닫기","words":{"Overview":"개요","Features":"기능","Gameplay":"게임 방법","Watch trailer":"영상 보기","App preview":"앱 미리보기","Screenshots":"스크린샷","Try the basics":"체험하기","Free download":"무료 다운로드","Next image":"다음 이미지","Previous image":"이전 이미지","Sunlight through leaves":"나뭇잎 사이로 비치는 햇살","The surface of the water":"수면","Fresh green leaves":"푸른 잎","Explore":"체험하기"}},"es":{"label":"Español","short":"ES","language":"Idioma","skip":"Ir al contenido","appStore":"Descárgalo en el App Store","support":"Ayuda","privacy":"Privacidad","sitePrivacy":"Privacidad del sitio web","top":"Volver arriba","scroll":"Desplázate para explorar","play":"Reanudar animación","pause":"Pausar animación","close":"Cerrar","words":{"Overview":"Inicio","Features":"Funciones","Gameplay":"Cómo jugar","Watch trailer":"Ver vídeo","App preview":"Vista previa","Screenshots":"Capturas","Try the basics":"Pruébala","Free download":"Descarga gratuita","Next image":"Siguiente imagen","Previous image":"Imagen anterior","Sunlight through leaves":"Luz entre las hojas","The surface of the water":"Superficie del agua","Fresh green leaves":"Hojas verdes","Explore":"Explorar"}},"fr":{"label":"Français","short":"FR","language":"Langue","skip":"Aller au contenu","appStore":"Télécharger dans l’App Store","support":"Assistance","privacy":"Confidentialité","sitePrivacy":"Confidentialité du site","top":"Retour en haut","scroll":"Défilez pour explorer","play":"Reprendre l’animation","pause":"Mettre l’animation en pause","close":"Fermer","words":{"Overview":"Aperçu","Features":"Fonctions","Gameplay":"Comment jouer","Watch trailer":"Voir la vidéo","App preview":"Aperçu","Screenshots":"Captures","Try the basics":"Essai","Free download":"Gratuit","Next image":"Image suivante","Previous image":"Image précédente","Sunlight through leaves":"Soleil entre les feuilles","The surface of the water":"Surface de l’eau","Fresh green leaves":"Feuilles vertes","Explore":"Découvrir"}},"de":{"label":"Deutsch","short":"DE","language":"Sprache","skip":"Zum Inhalt","appStore":"Laden im App Store","support":"Hilfe","privacy":"Datenschutz","sitePrivacy":"Website-Datenschutz","top":"Nach oben","scroll":"Zum Erkunden scrollen","play":"Animation fortsetzen","pause":"Animation anhalten","close":"Schließen","words":{"Overview":"Übersicht","Features":"Funktionen","Gameplay":"Spielweise","Watch trailer":"Trailer ansehen","App preview":"Vorschau","Screenshots":"Screenshots","Try the basics":"Ausprobieren","Free download":"Kostenlos","Next image":"Nächstes Bild","Previous image":"Vorheriges Bild","Sunlight through leaves":"Licht zwischen Blättern","The surface of the water":"Wasseroberfläche","Fresh green leaves":"Frische Blätter","Explore":"Entdecken"}},"pt-BR":{"label":"Português (Brasil)","short":"PT","language":"Idioma","skip":"Ir para o conteúdo","appStore":"Baixar na App Store","support":"Suporte","privacy":"Privacidade","sitePrivacy":"Privacidade do site","top":"Voltar ao topo","scroll":"Role para explorar","play":"Retomar animação","pause":"Pausar animação","close":"Fechar","words":{"Overview":"Início","Features":"Recursos","Gameplay":"Como jogar","Watch trailer":"Ver vídeo","App preview":"Prévia","Screenshots":"Capturas","Try the basics":"Experimente","Free download":"Download grátis","Next image":"Próxima imagem","Previous image":"Imagem anterior","Sunlight through leaves":"Sol entre as folhas","The surface of the water":"Superfície da água","Fresh green leaves":"Folhas verdes","Explore":"Explorar"}},"it":{"label":"Italiano","short":"IT","language":"Lingua","skip":"Vai al contenuto","appStore":"Scarica su App Store","support":"Assistenza","privacy":"Privacy","sitePrivacy":"Privacy del sito","top":"Torna in alto","scroll":"Scorri per esplorare","play":"Riprendi l’animazione","pause":"Metti in pausa l’animazione","close":"Chiudi","words":{"Overview":"Panoramica","Features":"Funzioni","Gameplay":"Come si gioca","Watch trailer":"Guarda il video","App preview":"Anteprima","Screenshots":"Schermate","Try the basics":"Prova","Free download":"Download gratuito","Next image":"Immagine successiva","Previous image":"Immagine precedente","Sunlight through leaves":"Sole tra le foglie","The surface of the water":"Superficie dell’acqua","Fresh green leaves":"Foglie verdi","Explore":"Esplora"}},"ru":{"label":"Русский","short":"RU","language":"Язык","skip":"Перейти к содержимому","appStore":"Загрузите в App Store","support":"Поддержка","privacy":"Конфиденциальность","sitePrivacy":"Конфиденциальность сайта","top":"Наверх","scroll":"Прокрутите вниз","play":"Возобновить анимацию","pause":"Приостановить анимацию","close":"Закрыть","words":{"Overview":"Обзор","Features":"Возможности","Gameplay":"Как играть","Watch trailer":"Смотреть ролик","App preview":"Обзор","Screenshots":"Скриншоты","Try the basics":"Попробовать","Free download":"Бесплатно","Next image":"Следующее фото","Previous image":"Предыдущее фото","Sunlight through leaves":"Свет сквозь листву","The surface of the water":"Поверхность воды","Fresh green leaves":"Свежая листва","Explore":"Открыть"}},"ar":{"label":"العربية","short":"AR","language":"اللغة","skip":"الانتقال إلى المحتوى","appStore":"تنزيل من App Store","support":"الدعم","privacy":"الخصوصية","sitePrivacy":"خصوصية الموقع","top":"العودة إلى الأعلى","scroll":"مرّر للاستكشاف","play":"استئناف الحركة","pause":"إيقاف الحركة مؤقتًا","close":"إغلاق","words":{"Overview":"نظرة عامة","Features":"المزايا","Gameplay":"طريقة اللعب","Watch trailer":"شاهد الفيديو","App preview":"معاينة","Screenshots":"لقطات الشاشة","Try the basics":"جرّب الأساسيات","Free download":"تنزيل مجاني","Next image":"الصورة التالية","Previous image":"الصورة السابقة","Sunlight through leaves":"ضوء الشمس بين الأوراق","The surface of the water":"سطح الماء","Fresh green leaves":"أوراق خضراء","Explore":"استكشف"}}};
const stories={"en":["Dark fairytale · Deduction","Another knock. Another familiar face.\nWho will you let through the door tonight?","Lift the lamp","Look for a shadow, a breath, a flicker of flame.","Every visitor leaves a trace","The first three nights and the daily challenge are free. One purchase opens the remaining nights and the gatekeeper’s lodge.",[["A knock in the dark","Listen at the bars. You know the face, but do you know who is wearing it?"],["Open the register","Keep track of the villagers. Does tonight’s story agree with yesterday’s entry?"],["In the morning light","Dawn reveals the consequences of your decisions. Twelve nights lead to eight endings."],["Save a little oil","It is a long watch. Make a plan for the supplies you have before the next knock."]]],"zh-Hans":["灯下无影 · 暗黑童话推理","又有人敲门了。\n门外那张熟悉的脸，今晚该不该放进来？","提灯细看","留意影子、呼吸，还有烛火的方向。","每一次开门，都有后果","前三夜和每日挑战「今夜的门」免费。一次购买解锁后续夜晚和门房小屋。",[["第一声叩门","隔着铁栏，看看影子，听听敲门声。你认得这张脸，可你认得这个人吗？"],["翻开名册","记下村民的去向。门外的说辞，能和昨晚的记录对得上吗？"],["天亮以后","晨光带来每次决定的后果。十二个夜晚，通往八种结局。"],["留一点灯油","夜还很长。安排好手边的物资，再迎接下一位访客。"]]],"zh-Hant":["暗黑童話推理","十二夜門房推理，辨認熟悉面孔後的影子","探索","暗黑童話推理","暗黑童話推理","前 3 夜和每天的「今夜的門」免費。一次非消耗型 App 內購買可解鎖第 4–12 夜、夜深 1–5 的挑戰資格和門房小屋；更高夜深仍須按正常進度逐級開啟。沒有訂閱，不販售燈油、提示或遊戲貨幣。",[["每次叩門，都是熟悉的臉","看燈下的影子、呼出的白霧、窗台的燭火，聽叩門的暗號，查問答和憑證。一盞燈、一隻紙狗，幫你找出不對勁的地方。"],["記下每位村民的去向","不可能把每個人都查個遍。先想好查什麼，再做決定。"],["黎明揭曉昨夜的後果","放行、留到天亮，還是閉門？村民的信任、影子學去的秘密、鐘上的裂紋，會改變接下來的夜晚。"],["為每一夜的守門做準備","墨繪風格的黑暗童話，彼此有牽絆的村民，每局變化的來客。"]]],"ja":["ダークメルヘン推理","その顔を、信じますか。","体験する","暗いおとぎ話の推理ゲーム","暗いおとぎ話の推理ゲーム","物語の最初の三夜と毎日の課題は無料です。買い切りのアプリ内課金で、第四〜第十二夜、難易度1〜5への挑戦、門番小屋が利用可能になります。上位の難易度は購入後もゲームの進行に応じて開放されます。定期購入はなく、油・ヒント・ゲーム内通貨の販売もありません。",[["扉を叩くのは見覚えのある顔","影、白い息、ろうそくの揺れ、戸を叩く合図、返答、書類。ランプと小さな紙の犬を頼りに、わずかな矛盾を見つけましょう。"],["村人一人ひとりの行方を追う","すべてを調べることはできません。何を確かめるかを選んでから決断を。"],["夜明けに結果が明らかになる","中へ通すか、夜明けまで留め置くか、扉を閉ざすか。村人の信頼、影に知られた秘密、鐘のひびが次の夜を変えていきます。"],["毎夜の見張りに備える","インクで描かれたような暗いおとぎ話。つながりを持つ村人たちと、遊ぶたびに変わる出会い。"]]],"ko":["다크 동화 추리","익숙한 얼굴을 믿을 수 있나요?","체험하기","어두운 동화 속 추리 게임","어두운 동화 속 추리 게임","이야기의 첫 세 밤과 매일의 도전은 무료입니다. 비소모성 앱 내 구매 한 번으로 4~12번째 밤, 난이도 1~5에 도전할 자격, 문지기 오두막을 이용할 수 있습니다. 상위 난이도는 구매 후에도 게임 진행에 따라 열립니다. 구독이 없으며 기름, 힌트, 게임 내 화폐를 판매하지 않습니다.",[["문을 두드리는 낯익은 얼굴","그림자와 입김, 촛불의 움직임, 두드리는 신호, 대답과 서류. 등불과 작은 종이 개가 모순을 찾도록 도와줍니다."],["마을 사람들의 행방을 기록하세요","모든 것을 확인할 수는 없습니다. 무엇을 살필지 고른 뒤 결정하세요."],["새벽이 되면 결과가 드러납니다","들여보낼지, 새벽까지 붙잡아 둘지, 문을 닫을지. 마을 사람들의 신뢰, 그림자가 알아낸 비밀, 종의 균열이 다음 밤을 바꿉니다."],["매일 밤의 근무를 준비하세요","잉크로 그린 듯한 어두운 동화, 서로 얽힌 마을 사람들, 매번 달라지는 만남."]]],"es":["Deducción en un cuento oscuro","¿A quién abrirás la puerta?","Explorar","Deducción en un cuento oscuro","Deducción en un cuento oscuro","Las tres primeras noches de la campaña y el desafío diario son gratuitos. Una única compra integrada no consumible desbloquea las noches 4–12, el acceso a las dificultades 1–5 y la cabaña del guardián; las dificultades superiores se abren al progresar en el juego. Sin suscripciones ni venta de aceite, pistas o moneda del juego.",[["Cada visitante, un rostro conocido","Sombras, aliento y la vela; golpes, respuestas y documentos. Una lámpara y un pequeño perro de papel te ayudan a encontrar lo que no encaja."],["Sigue la pista a cada aldeano","No puedes comprobarlo todo. Elige qué examinar antes de decidir."],["El amanecer revela las consecuencias","Deja entrar, retén hasta el amanecer o cierra la puerta. La confianza, los secretos de las sombras y las grietas de la campana cambian las noches siguientes."],["Prepara la guardia de cada noche","Un cuento oscuro con estética de tinta pintada, aldeanos con historias entrelazadas y encuentros variados en cada partida."]]],"fr":["Déduction dans un conte sombre","Qui laisseras-tu entrer ?","Découvrir","Un jeu de déduction dans un conte sombre","Un jeu de déduction dans un conte sombre","Les trois premières nuits de la campagne et le défi quotidien sont gratuits. Un achat intégré unique et non consommable déverrouille les nuits 4 à 12, l'accès aux difficultés 1 à 5 et la loge du gardien ; les difficultés supérieures restent liées à la progression. Aucun abonnement, ni vente d'huile, d'indices ou de monnaie de jeu.",[["Chaque visiteur a un visage familier","Ombres, souffle et flamme ; coups frappés, réponses et papiers. Une lampe et un petit chien de papier t'aident à repérer les incohérences."],["Suis le sort de chaque villageois","Impossible de tout vérifier. Choisis quoi examiner avant de décider."],["L'aube révèle les conséquences","Laisse entrer, retiens jusqu'à l'aube ou ferme la porte. La confiance, les secrets appris par les ombres et les fissures de la cloche influencent les nuits suivantes."],["Prépare la garde de chaque nuit","Un conte sombre aux illustrations à l'encre, des villageois aux histoires liées et des rencontres variées à chaque partie."]]],"de":["Deduktion im düsteren Märchen","Wem öffnest du die Tür?","Entdecken","Ein düsteres Märchen voller Rätsel","Ein düsteres Märchen voller Rätsel","Die ersten drei Kampagnennächte und das tägliche Rätsel sind kostenlos. Ein einmaliger In-App-Kauf schaltet die Nächte 4–12, den Zugang zu den Schwierigkeitsstufen 1–5 und die Torwächterhütte frei; höhere Stufen werden weiterhin durch Spielfortschritt geöffnet. Keine Abos und keine Käufe von Öl, Hinweisen oder Spielwährung.",[["Jedes Klopfen hat ein vertrautes Gesicht","Schatten und Atem, die Kerze, Klopfzeichen, Antworten und Papiere. Eine Lampe und ein kleiner Papierhund helfen dir, Widersprüche zu entdecken."],["Behalte alle Dorfbewohner im Blick","Du kannst nicht alles prüfen. Wähle, was du untersuchst, bevor du entscheidest."],["Am Morgen siehst du die Folgen","Einlassen, bis zum Morgengrauen festhalten oder die Tür verschließen. Vertrauen, verlorenes Wissen und die Risse in der Glocke prägen die nächsten Nächte."],["Plane die Wache jeder Nacht","Eine düstere Märchenwelt in gemalter Tuscheoptik, verknüpfte Dorfbewohner und neu zusammengestellte Begegnungen."]]],"pt-BR":["Dedução em um conto sombrio","Para quem você abre a porta?","Explorar","Um jogo de dedução em um conto sombrio","Um jogo de dedução em um conto sombrio","As três primeiras noites da campanha e o desafio diário são gratuitos. Uma única compra não consumível no app libera as noites 4–12, o acesso às dificuldades 1–5 e a cabana do guardião; as dificuldades mais altas continuam sendo abertas pelo progresso no jogo. Sem assinaturas e sem venda de óleo, dicas ou moeda do jogo.",[["Cada visitante, um rosto conhecido","Sombras, respiração e a chama da vela; batidas, respostas e documentos. Uma lamparina e um pequeno cão de papel ajudam a achar o que não combina."],["Acompanhe o destino dos moradores","Não dá para verificar tudo. Escolha o que examinar antes de decidir."],["O amanhecer revela as consequências","Deixe entrar, retenha até o amanhecer ou feche a porta. A confiança, os segredos das sombras e as rachaduras no sino mudam as próximas noites."],["Prepare a vigília de cada noite","Um conto sombrio com visual de pintura a tinta, moradores com histórias interligadas e encontros variados a cada partida."]]],"it":["Deduzione in una fiaba oscura","A chi aprirai la porta?","Esplora","Deduzione in una fiaba oscura","Deduzione in una fiaba oscura","Le prime tre notti della campagna e la sfida quotidiana sono gratuite. Un solo acquisto in-app non consumabile sblocca le notti 4–12, l'accesso alle difficoltà 1–5 e la casetta del guardiano; le difficoltà superiori si aprono comunque avanzando nel gioco. Niente abbonamenti e nessuna vendita di olio, suggerimenti o valuta di gioco.",[["Ogni visitatore ha un volto noto","Ombre, respiro e fiamma; colpi alla porta, risposte e documenti. Una lampada e un piccolo cane di carta ti aiutano a trovare ciò che non torna."],["Segui il destino di ogni abitante","Non puoi verificare tutto. Scegli cosa esaminare prima di decidere."],["L'alba rivela le conseguenze","Fai entrare, trattieni fino all'alba o chiudi la porta. La fiducia, i segreti appresi dalle ombre e le crepe nella campana cambiano le notti successive."],["Prepara la veglia di ogni notte","Una fiaba oscura dipinta a inchiostro, abitanti con storie intrecciate e incontri diversi a ogni partita."]]],"ru":["Детектив в мрачной сказке","Кому ты откроешь дверь?","Открыть","Детективная игра в мире мрачной сказки","Детективная игра в мире мрачной сказки","Первые три ночи кампании и ежедневная загадка бесплатны. Одна разовая встроенная покупка открывает ночи 4–12, доступ к уровням сложности 1–5 и домику привратника; более высокие уровни по-прежнему открываются по мере прохождения. Никаких подписок и продажи масла, подсказок или игровой валюты.",[["За каждым стуком — знакомое лицо","Тени, дыхание и пламя свечи; условный стук, ответы и бумаги. Лампа и маленькая бумажная собака помогут заметить несоответствия."],["Следи за судьбой каждого жителя","Проверить всё невозможно. Выбирай, что изучить, прежде чем решать."],["Рассвет покажет последствия","Впусти гостя, задержи до рассвета или закрой дверь. Доверие жителей, секреты теней и трещины в колоколе меняют следующие ночи."],["Готовься к каждой ночной вахте","Мрачная сказка в стиле рисунка тушью, связанные судьбы жителей и разные встречи в каждом прохождении."]]],"ar":["استنتاج في حكاية خرافية مظلمة","من ستسمح له بالدخول؟","استكشف","لعبة استنتاج في حكاية خرافية مظلمة","لعبة استنتاج في حكاية خرافية مظلمة","الليالي الثلاث الأولى من الحملة وجميع التحديات اليومية مجانية. وتفتح عملية شراء واحدة غير استهلاكية داخل التطبيق الليالي من 4 إلى 12، ومستويات الصعوبة من 1 إلى 5، وكوخ حارس البوابة، أما مستويات الصعوبة الأعلى فتُفتح بالتقدم المعتاد في اللعب. لا اشتراكات، ولا يُباع الزيت أو التلميحات أو عملة اللعبة مقابل المال.",[["خلف كل طرقة وجه مألوف","تفحّص الظلال والأنفاس وضوء الشموع والطرقات والإجابات والأوراق. ويساعدك مصباح وكلب ورقي صغير على كشف ما لا يستقيم."],["تابع أحوال كل قروي","لا يمكنك التحقق من كل شيء، فاختر ما ستفحصه قبل أن تحسم قرارك."],["الفجر يكشف العواقب","أدخِل الزائر، أو احتجزه حتى الفجر، أو أغلق الباب في وجهه. فالثقة، والأسرار التي تعرفها الظلال، والشقوق في الجرس، كلها ترسم ملامح الليالي المقبلة."],["خطّط لحراسة كل ليلة","حكاية خرافية مظلمة بأسلوب الرسم بالحبر، وقرويون تتشابك مصائرهم، ولقاءات متنوعة في كل نوبة حراسة."]]]};
const sprite="<svg class=\"symbols\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n<symbol id=\"logo-lockup\" viewBox=\"0 1 247.5 40.5\"><g shape-rendering=\"geometricPrecision\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M18 20.5H0A18 18 0 0 1 18 2.5Z M19.5 22H37.5A18 18 0 0 1 19.5 40Z M0 31.75H18V40H0Z\"/><path class=\"sun-ink\" fill=\"#FFB938\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M19.5 2.5H37.5V10.75H19.5Z\"/><g transform=\"translate(48 0)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M16.7 16.15C14.88 14.78 12.35 14.04 9.38 14.04C4.1 14.04 0.33 16.98 0.33 21.55C0.33 25.89 3.19 28.1 8.62 29.59C12.19 30.57 13.09 31.46 13.09 32.95C13.09 34.63 11.55 35.67 9.14 35.67C7.5 35.67 6.03 35.08 4.8 34L1.9 38.35C3.72 39.72 6.25 40.46 9.22 40.46C14.5 40.46 18.27 37.52 18.27 32.95C18.27 28.61 15.41 26.4 9.98 24.91C6.41 23.93 5.51 23.04 5.51 21.55C5.51 19.87 7.05 18.83 9.46 18.83C11.1 18.83 12.57 19.42 13.8 20.5L16.7 16.15ZM24 14.5H29.2V29.55C29.2 33.28 31.23 35.56 34.63 35.56C38.34 35.56 40.8 32.83 40.8 28.96V14.5H46V40H40.95V37.02C39.27 39.2 36.7 40.46 33.52 40.46C27.7 40.46 24 36.58 24 30.12ZM52.5 40V14.5H57.55V17.48C59.23 15.3 61.8 14.04 64.98 14.04C70.8 14.04 74.5 17.92 74.5 24.38V40H69.3V24.95C69.3 21.22 67.27 18.94 63.87 18.94C60.16 18.94 57.7 21.67 57.7 25.54V40ZM81 14.5H86.2V40H81ZM93 40V14.5H98.2V15.47C99.57 14.73 101 14.4 102.6 14.4C105.48 14.4 107.93 15.54 109.6 17.43C111.27 15.54 113.72 14.4 116.6 14.4C121.9 14.4 126.2 18.7 126.2 24V40H121V24C121 21.57 119.03 19.6 116.6 19.6C114.17 19.6 112.2 21.57 112.2 24V40H107V24C107 21.57 105.03 19.6 102.6 19.6C100.17 19.6 98.2 21.57 98.2 24V40ZM163.5 40V14.5H168.7V15.75C170.37 14.68 172.39 14.1 174.5 14.1H176.4V19.3H174.5C171.3 19.3 168.7 21.9 168.7 25.1V40Z\"/><circle cx=\"144.8\" cy=\"27.25\" r=\"11.85\" stroke=\"currentColor\" stroke-width=\"2.8\" fill=\"none\"/><g transform=\"translate(144.8 27.25)\"><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M-11.43 -2.91C-10.9 -6.91 -7.7 -10.24 -3.63 -11.08L-2.12 -8.88L-4.59 -6.23L-4.23 -4.44L-6.88 -3.11L-7.79 -1.07L-5.77 0.83L-4.18 0.48L-1.62 3.31L-2.35 5.78L-4.19 6.97L-4.07 8.76Q-6.49 8.35 -6.17 5.16L-8.04 3.12L-7.79 1.6L-10.19 -0.39ZM3.98 -10.87Q9.64 -9.13 11.49 -3.29L11.69 0.98L8.72 0.38L7.82 2.99L6.47 4.17L5.94 6.41L3.65 8.49L2.56 7.12L2.42 3.09L0.13 1.65L-0.61 -0.8L0.9 -3.76L4 -3.65L5.58 -2.6L7.02 -3.65L5.39 -4.85L2.27 -5.04L1.57 -6.41L4.64 -8.48Z\"/></g><circle cx=\"83.6\" cy=\"6.25\" r=\"3.75\" stroke=\"none\" class=\"sun-ink\" fill=\"#FFB938\"/><path fill=\"currentColor\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M185.3 40V23.6H190.5V40Z\"/><path class=\"sun-ink\" fill=\"#FFB938\" fill-rule=\"evenodd\" stroke=\"none\" d=\"M187.9 1.55L194.62 11.5H191.15L197.96 20.9H177.84L184.65 11.5H181.18Z\"/></g></g></symbol>\n<symbol id=\"logo-mark\" viewBox=\"8 8 48 48\"><path stroke=\"none\" fill=\"currentColor\" d=\"M31 31H8A23 23 0 0 1 31 8Z\"/><path stroke=\"none\" class=\"sun-ink\" fill=\"#FFB938\" d=\"M33 8H56V18.6H33Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M33 33H56A23 23 0 0 1 33 56Z\"/><path stroke=\"none\" fill=\"currentColor\" d=\"M8 45.4H31V56H8Z\"/></symbol>\n\n  <symbol id=\"apple\" viewBox=\"0 0 24 24\"><path fill=\"currentColor\" stroke=\"none\" d=\"M17.4 12.8c0-2.1 1.7-3.5 2.5-4-1.4-2-3.5-2.4-4.2-2.4-1.8-.2-3.3 1-4.2 1-.8 0-2.2-.9-3.6-.9-2.4 0-4.7 1.6-5.5 4-1.6 4.8 2 12 4.8 12 1.3 0 2.1-1 4.1-1 2 0 2.6 1 4.2 1 2.4 0 4.4-4 5-5.5-1.4-.6-3.1-2-3.1-4.2ZM15.9 1c-2.4.2-4.8 2.7-4.5 5.1 2.6.2 4.8-2.3 4.5-5.1Z\"/></symbol>\n<symbol id=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M3 12h18m-7-7 7 7-7 7\"/></symbol>\n<symbol id=\"down\" viewBox=\"0 0 24 24\"><path d=\"M12 3v18m-7-7 7 7 7-7\"/></symbol>\n<symbol id=\"out\" viewBox=\"0 0 24 24\"><path d=\"M5 19 19 5M5 5h14v14\"/></symbol>\n<symbol id=\"close\" viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M5 19 19 5\"/></symbol>\n<symbol id=\"globe\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4.5\" ry=\"10\"/><path d=\"M2 12h20\"/></symbol>\n<symbol id=\"pause\" viewBox=\"0 0 24 24\"><path stroke-width=\"3.5\" d=\"M8 6v12M16 6v12\"/></symbol>\n<symbol id=\"play\" viewBox=\"0 0 24 24\"><path d=\"M7 4.5 19.5 12 7 19.5Z\" fill=\"currentColor\"/></symbol>\n<symbol id=\"grid\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.4\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.4\"/></symbol>\n<symbol id=\"media\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"m3 16 5.6-5.5 5.6 5.5 3-3 3.8 3.5\"/><circle cx=\"15.5\" cy=\"9\" r=\"1\"/></symbol>\n<symbol id=\"expand\" viewBox=\"0 0 24 24\"><path d=\"M9 4H4v5M4 15v5h5m6 0h5v-5m0-6V4h-5\"/></symbol>\n<symbol id=\"spark\" viewBox=\"0 0 24 24\"><path d=\"M10 4Q10.5 12 18 13Q11 14 10 22Q9 14 2 13Q9 12 10 4Z\" fill=\"currentColor\"/><path d=\"M19 2v6m-3-3h6\"/></symbol>\n</svg>";
const $=s=>document.querySelector(s);
const codes=Object.keys(labels);
const key=(app.id==='countdrop'?'sunimori':app.id)+'.language';
const normalize=value=>{
  const v=value?.toLowerCase().replace('_','-')||'';
  if(v.startsWith('zh'))return /hant|tw|hk|mo/.test(v)?'zh-Hant':'zh-Hans';
  if(v.startsWith('pt'))return 'pt-BR';
  return codes.find(k=>k===v.split('-')[0]);
};
const url=new URL(location.href);
let saved;
if(!app.localized)try{saved=localStorage.getItem(key)}catch{}
const locale=app.localized?document.documentElement.lang:normalize(url.searchParams.get('lang'))||normalize(saved)||'en';
const ui=labels[locale],copy=stories[locale];
const tr=(zh,en)=>locale==='zh-Hans'?zh:ui.words[en]||en;
const rootURL=()=>app.studio+'?lang='+locale;
const route=code=>code==='en'?'/':'/'+code+'/';
const other=path=>app.localized?route(locale)+path:'/'+path+'?lang='+locale;
const shotLink=i=>app.folder+(app.localized?(app.shots.includes(locale)?locale:'en')+'/':'')+app.frames[i];
const brand=()=>`<a class="brand" aria-label="Sunimori" href="${rootURL()}">${icon('logo-lockup')}</a>`;
const page=document.createElement('main'),dialog=document.createElement('dialog');
page.id='main';dialog.id='dialog';
let chapter=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,mode='',cycle=0,timer,turn;
function languageMenu(){
  return `<div class="picker" dir="ltr"><button class="lang" aria-label="${ui.language}" aria-expanded="false" aria-controls="locales">${icon('globe')}${ui.short} ▾</button>
  <div id="locales" hidden>${codes.map(code=>`<a lang="${code}" dir="auto" href="${app.localized?route(code):'?lang='+code}" aria-current="${code===locale}">${labels[code].label}</a>`).join('')}</div></div>`;
}
function bindMenu(){
  const trigger=$('.lang'),menu=$('#locales'),links=[...menu.children];
  function open(show,focus=false){
    menu.hidden=!show;trigger.setAttribute('aria-expanded',show);
    if(focus)(show?links[codes.indexOf(locale)]:trigger).focus();
  }
  trigger.onclick=()=>open(menu.hidden,true);
  document.addEventListener('click',e=>{if(!e.target.closest('.picker'))open(false)});
  document.addEventListener('focusin',e=>{if(!e.target.closest('.picker'))open(false)});
  menu.onkeydown=e=>{
    if(e.key==='Escape')return open(false,true);
    const index=links.indexOf(e.target);
    const target={ArrowDown:index+1,ArrowUp:index-1,ArrowLeft:index-6,ArrowRight:index+6,Home:0,End:11}[e.key];
    if(target!==undefined){e.preventDefault();links[(target+12)%12].focus()}
  };
  if(!app.localized)for(const item of links)item.onclick=()=>{try{localStorage.setItem(key,item.lang)}catch{}};
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const icon=(name,cls='')=>`<svg class="${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;
const num=n=>String(n).padStart(2,'0');
function link(href,content,cls=''){return `<a class="${cls}" target="_blank" rel="noopener" href="${href}">${content}</a>`}
function button(act,content,label,cls=''){
  return `<button type="button" data-act="${act}" class="${cls}" aria-label="${label}" title="${label}">${content}</button>`
}
function store(){
  return link(app.appStore,icon('apple')+'<span>'+ui.appStore+'</span>','download')
}
function scene(id){
  const lumi= `<div class="garden">
     <img class="egg" src="/assets/egg.webp" alt="">
     <img class="friend" src="/assets/pet-xingpao.webp" alt="">
     <img class="pet" src="/assets/pet-bobo.webp" alt="">
     <img class="berry one" src="/assets/tile-0.webp" alt="">
     <img class="berry two" src="/assets/tile-0.webp" alt="">
    </div>`;
  const gold=`<svg class="seams" viewBox="0 0 768 432" preserveAspectRatio="none"><g>
    <path pathLength="1" d="M455 153l6 17 2 12 12 20 13 19 10 9 3 8-1 15-3 5 1 8-7 8 4 15 6 6"/>
    <path pathLength="1" d="M501 237l13-8 3 2 11-4 7-5 9 3 14-11 8-2 6-7 10-3 7 2 6-10 12-1 5-3 11 2 16-14 8-18"/>
  </g></svg>`;
  return `<div class="scene">
    <div class="painting" aria-hidden="true"><img class="cover" src="/assets/showcase/cover.webp" fetchpriority="high" alt="">
      ${id==='lumipom'?lumi:id==='kintsugi'?gold:''}
      <div class="glow"></div><div class="wave"></div>
    </div><div class="shading"></div><canvas aria-hidden="true"></canvas>
    ${id==='kotobaia'?'<button data-act="effect" class="word"></button>':''}
    <div class="action">
      ${button('effect','<i></i><span>'+copy[2]+'</span>',copy[2],'trigger')}
      <div class="response" aria-live="polite"></div>
    </div>
  </div>`;
}
function render(id){

  const language=id==='kotobaia',movie=id==='countdrop';
  const inside=language?tr('学习体验','Features'):tr('游戏玩法','Gameplay');
  const title=tr('实机画面','Screenshots');
  const header=`<header class="wrap">
    ${brand()}
    <nav class="links">
      <a href="#intro" class="here">${tr('概览','Overview')}</a>
      <a href="#inside">${inside}</a>
      ${link(other('support/'),ui.support+icon('out'))}
    </nav>
    <div class="utilities">${languageMenu()}</div>
  </header>`;
  document.body.dataset.id=id;
  document.body.classList.toggle('light',language||id==='lumipom');

  page.innerHTML=`<section id="intro" class="hero" aria-label="${app.name}">
    ${scene(id)}${header}
    <div class="lead wrap"><div class="copy">
      <p class="kicker"><i></i>${copy[0]}</p>
      <h1>${app.name.replace('&','<em>&amp;</em>')}</h1>
      <p class="pitch">${copy[1]}</p>
      <div class="ctas">${store()}${button(movie?'movie':'gallery',icon(movie?'play':'media')+tr(movie?'实机短片':language?'界面预览':'实机画面',movie?'Watch trailer':language?'App preview':'Screenshots'),movie?tr('实机短片','Watch trailer'):title,'secondary')}</div>
      <div class="availability">${app.platforms.join(' &nbsp; · &nbsp; ')}<span></span>${language?tr('可试用','Try the basics'):tr('免费下载','Free download')}</div>
    </div></div>
    <div class="base wrap">
      <a class="scroll" href="#inside">${icon('down')}${ui.scroll}</a>

      <div class="tools">${button('pause','','','round motion')}</div>
    </div>
  </section>
  <section id="inside" class="inside wrap">
    <div class="features">
      <p class="kicker"><i></i>${inside}</p>
      <h2>${copy[4]}</h2>
      <div class="chapters">${copy[6].map(([label,info],i)=>`<div class="part">
        <button data-chapter="${i}" aria-controls="part-${i}"><small>${num(i+1)}</small>${label}${icon('arrow')}</button>
        <p id="part-${i}">${info}</p>
        </div>`).join('')}</div>
    </div>
    <div class="captures"><div class="device-area" data-swipe>
      <div class="orbit"></div>
      <button data-act="gallery" class="device" aria-label="${title}"><img alt="" loading="lazy"></button>
    </div>
    <div class="step-controls">${stepper()}<span class="step-num"></span>${stepper(true)}</div></div>
  </section>
  <section class="release"><div class="wrap">
    <img loading="lazy" src="/assets/showcase/icon.webp" alt="">
    <div><h2>${app.name}</h2><p>${copy[5]}</p></div>
    ${store()}
  </div></section>
  <footer class="wrap">${brand()}
   <div>${link(other('support/'),ui.support)}${link(other('privacy/'),ui.privacy)}
   ${language?link(other('terms/'),ui.terms)+link(other('website-privacy/'),ui.sitePrivacy):''}
   ${link(rootURL(),'Sunimori'+icon('out'))}</div>
   <a href="#intro">${ui.top}${icon('down','flip')}</a></footer>`;
  if(language)word();
  setChapter(0);
  effects();
  updateControls();
}
function updateControls(){
  const set=(s,name)=>{const b=$(s);b.title=name;b.setAttribute('aria-label',name)};
  document.body.classList.toggle('paused',paused);

  $('.motion').innerHTML=icon(paused?'play':'pause');
  set('.motion',paused?ui.play:ui.pause);
}
function stepper(right=false){
  return button(right?'forward':'back',icon('arrow',right?'':'flip'),right?tr('下一张','Next image'):tr('上一张','Previous image'),'round')
}
function setChapter(n){
  const len=app.frames.length;
  chapter=(n+len)%len;
  const [name,info]=copy[6][chapter];
  for(const [i,el] of [...document.querySelectorAll('.part')].entries()){
    el.querySelector('button').setAttribute('aria-expanded',i===chapter);
    el.querySelector('p').hidden=i!==chapter;
  }
  for(const el of document.querySelectorAll('.device img, .large-shot')){
    el.src=shotLink(chapter);el.alt=app.name+' · '+name;
    if(!paused)el.animate([{opacity:.25,transform:'scale(.975)'},{opacity:1,transform:'none'}],{duration:300});
  }
  for(const el of document.querySelectorAll('.step-num'))el.textContent=num(chapter+1)+'  /  '+num(len);
  if(mode==='gallery'){
    $('.caption h2').textContent=name;$('.caption p').textContent=info;
  }
}
function show(kind){
  mode=kind;
  const label=app.name;
  let content='';
  if(kind==='gallery'){
    content=`<div class="lightbox" data-swipe>
      <img class="large-shot" alt="">
      <div class="caption" aria-live="polite"><h2></h2><p></p>
      <div class="step-controls">${stepper()}<span class="step-num"></span>${stepper(true)}</div></div>
    </div>`;
  }else{
    content=`<video controls playsinline autoplay muted src="/assets/video/countdrop-preview.mp4"></video>`
  }
  dialog.className=kind;
  dialog.setAttribute('aria-label',label);
  dialog.innerHTML=`<div class="modal-inner"><div class="modal-top"><strong>${label}</strong>

     ${button('close',icon('close'),ui.close,'round')}</div>${content}</div>`;
  if(kind==='gallery')setChapter(chapter);
  dialog.showModal();
  dialog.querySelector('[data-act="close"]').focus({preventScroll:true});
}
function dismiss(){
  if(dialog.open)dialog.close();
  dialog.replaceChildren();mode='';
}
dialog.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dismiss()});
const actions={
  close:dismiss,gallery:()=>show('gallery'),movie:()=>show('movie'),
  back:()=>setChapter(chapter-1),forward:()=>setChapter(chapter+1),
  pause(){paused=!paused;updateControls()},
  effect:activate
};
document.addEventListener('click',e=>{
  const target=e.target.closest('button');if(!target)return;
  const {act,chapter:n}=target.dataset;
  if(act)actions[act]();

  else if(n!==undefined)setChapter(Number(n));
});
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  if(mode!=='gallery'&&!e.target.closest('.inside'))return;
  e.preventDefault();
  const d=e.key==='ArrowLeft'?-1:1;
  setChapter(chapter+d);
});
let touch;
document.addEventListener('touchstart',e=>{
  const box=e.target.closest('[data-swipe]');
  touch=box&&e.touches.length===1?{box,x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
},{passive:true});
document.addEventListener('touchend',e=>{
  if(!touch)return;
  const dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6){
    const dir=dx<0?1:-1;
    setChapter(chapter+dir);
  }
  touch=null;
},{passive:true});
reduced.addEventListener('change',e=>{paused=e.matches;updateControls()});

function word(){
  const words=[['木漏れ日','こもれび','从树叶间洒下的阳光','Sunlight through leaves'],['水面','みなも','水面','The surface of the water'],['青葉','あおば','初夏的绿叶','Fresh green leaves']];
  const [jp,kana,zh,en]=words[cycle%words.length];
  $('.word').innerHTML='<span lang="ja">'+jp+'</span><small>'+kana+'</small><i></i>'+tr(zh,en);
  $('.word').title=copy[2];
}
function activate(){
  const hero=$('.hero'),id=app.id,notice=$('.response');
  clearTimeout(timer);hero.classList.remove('engaged');void hero.offsetWidth;
  ++cycle;
  if(id==='kotobaia')word();
  if(id==='lumipom'){
    const name=['bobo','bobo-evolved','mimi','chacha'][cycle%4];
    $('.pet').src='/assets/pet-'+name+'.webp';
  }
  notice.textContent=copy[3];
  if(id==='knellpack'){
    notice.innerHTML=Array.from({length:6},(_,i)=>'<b>'+(i+1)+'</b>').join('');
    notice.setAttribute('aria-label',copy[3]);
  }
  hero.classList.add('engaged');
  if(!paused)turn();
  timer=setTimeout(()=>hero.classList.remove('engaged'),id==='knellpack'?3400:4300);
}
// One frame loop per active scene. The text and the source illustration stay sharp.
function effects(){
  const hero=$('.hero'),canvas=$('canvas'),ctx=canvas.getContext('2d'),plane=$('.painting');
  const id=app.id,wind=id==='nightround';
  const ink=getComputedStyle(hero).getPropertyValue('--fleck').trim();
  let w,h,raf,active=true,prev=0,t=0,x=0,y=0,tx=0,ty=0;
  const dots=Array.from({length:wind?98:63},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
  const burst=[];
  function size(){
    const r=Math.min(devicePixelRatio||1,1.8);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
  }
  function pointer(e){
    if(e.pointerType!=='mouse'||paused)return;
    tx=e.clientX/hero.clientWidth-.5;ty=e.clientY/hero.clientHeight-.5;
  }
  function run(){
    if(active&&!paused&&!document.hidden&&!dialog.open&&!raf)raf=requestAnimationFrame(draw);
  }
  function draw(time){
    raf=null;
    if(!active||paused||document.hidden||dialog.open)return;
    const dt=Math.max(0,Math.min(.05,(time-prev)/1000));prev=time;t+=dt;
    const a=1-Math.exp(-dt*4);
    x+=(tx-x)*a;y+=(ty-y)*a;
    plane.style.transform='translate3d('+(-14*x)+'px,'+(-10*y)+'px,0)';
    const spotlight=id==='lamplatch'&&hero.classList.contains('engaged');
    if(spotlight){
      hero.style.setProperty('--lx',(x+.5)*100+'%');
      hero.style.setProperty('--ly',(y+.5)*100+'%');
    }
    ctx.clearRect(0,0,w,h);ctx.fillStyle=ink;
    for(const [u,v,r,p] of dots){
      const rx=(u+(wind ? .044 : .005)*t*(.4+r))%1;
      const rx2=(rx*w+Math.sin(t*.48+p)*14)-x*22*r;
      const ry=h*((v-t*.017*(r+.22))%1+1)%h+Math.sin(p+t*.68)*10;
      const q=(.36+.3*Math.sin(p+t*(.8+r)))*(.42+r*.58);
      ctx.globalAlpha=q*(rx<.4 ? .26 : 1);
      ctx.beginPath();ctx.ellipse(rx2,ry,(wind?3.5:1.5)*r+.45,r+.35,-.27,0,Math.PI*2);ctx.fill();
      if(r>.78){ctx.globalAlpha*=.12;ctx.beginPath();ctx.arc(rx2,ry,5*r,0,Math.PI*2);ctx.fill()}
    }
    for(let i=burst.length-1;i>=0;i--){
      const b=burst[i];b.life-=dt*.82;
      if(b.life<=0){burst.splice(i,1);continue}
      b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=110*dt;
      ctx.globalAlpha=b.life;ctx.fillStyle=b.color;
      ctx.beginPath();ctx.arc(b.x,b.y,b.sz*b.life,0,Math.PI*2);ctx.fill();
    }
    run();
  }
  turn=()=>{
    const node=$('.glow').getBoundingClientRect(),c=canvas.getBoundingClientRect();
    const origin=[node.x+node.width/2-c.x,node.y+node.height/2-c.y];
    for(let i=0;i<68;i++){
      const a=Math.random()*Math.PI*2,v=30+Math.random()*Math.min(w,h)*.42;
      burst.push({x:origin[0],y:origin[1],vx:v*Math.cos(a),vy:v*Math.sin(a)-60,life:.48+Math.random()*.62,sz:Math.random()*3+.6,color:id==='countdrop'?['#ffcf42','#ff65db','#83ffff'][i%3]:ink})
    }
  };
  const io=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;run()});
  io.observe(hero);
  const resize=new ResizeObserver(()=>{size();run()});resize.observe(canvas);
  const observe=new MutationObserver(run);
  observe.observe(document.body,{attributeFilter:['class']});
  observe.observe(dialog,{attributeFilter:['open']});
  hero.addEventListener('pointermove',pointer);
  document.addEventListener('visibilitychange',run);
  size();run();
  return ()=>{active=false;cancelAnimationFrame(raf);io.disconnect();observe.disconnect();resize.disconnect();
    hero.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',run)};
}


const sheet=$('link[data-showcase]');
function mount(){
  if(!sheet.sheet)return;
  const oldStyles=[...document.querySelectorAll('link[rel=stylesheet]')].filter(el=>el!==sheet);
  const previous=document.body;
  const fresh=document.createElement('body');
  fresh.className='solo';
  fresh.innerHTML=sprite+'<a class="jump" href="#inside">'+ui.skip+'</a>';
  fresh.append(page,dialog);
  const root=document.documentElement;
  root.lang=locale;root.dir=locale==='ar'?'rtl':'ltr';
  try{
    sheet.media='all';
    oldStyles.forEach(el=>el.disabled=true);
    previous.replaceWith(fresh);
    render(app.id);
    bindMenu();
    const theme=$('meta[name=theme-color]');
    if(theme)theme.content=getComputedStyle(fresh).getPropertyValue('--base').trim();
    if(ui.title)document.title=ui.title;
    if(ui.description&&$('meta[name=description]'))$('meta[name=description]').content=ui.description;
    if(['#play','#worlds','#modes','#experience','#craft','#world','#game','#features','#screens','#inside'].includes(location.hash))$('#inside').scrollIntoView({behavior:'instant'});
  }catch(error){
    fresh.replaceWith(previous);
    sheet.media='not all';
    oldStyles.forEach(el=>el.disabled=false);
    throw error;
  }
}
if(sheet.sheet)mount();else sheet.addEventListener('load',mount,{once:true});

})();