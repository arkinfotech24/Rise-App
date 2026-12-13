/* =====================================================================
   Rise · Any language
   Rise is written in English. This file translates every screen into
   the user's language, using the best engine available:

   1. Built-in words  – menus and buttons for 34 major languages, offline.
   2. Browser on-device translation – Chrome's Translator API (desktop
      Chrome 138+). Free, private, no server.
   3. Phone on-device translation  – Google ML Kit through the
      @capacitor-mlkit/translation plugin in the iOS / Android app.
      Free, private, works offline after a one-time ~30 MB download.
   4. Your own translation server – any LibreTranslate-compatible URL
      set in RISE_CONFIG.translateUrl (index.html). Covers every
      language on every device.

   Results are cached on the device, so each phrase is translated once.
   Anything marked data-notr (names, the user's own words) is left as is.
   ===================================================================== */

const LANGS = [
  // Europe
  'en','es','fr','pt','de','it','nl','pl','ro','ru','uk','be','tr','el','cs','sk','hu','sv','da','no','fi','is',
  'bg','sr','hr','bs','sl','mk','sq','lt','lv','et','ga','cy','ca','eu','gl','mt','lb','la','eo',
  // Middle East, Caucasus & Central Asia
  'ar','he','yi','fa','ku','ckb','ps','hy','ka','az','kk','uz','ky','tg','tk','mn',
  // South Asia
  'hi','ur','bn','pa','gu','mr','ta','te','kn','ml','or','as','si','ne','sd','dv',
  // East & Southeast Asia, Pacific
  'zh','zh-TW','yue','ja','ko','vi','th','lo','km','my','id','ms','jv','su','tl','ceb','mi','sm','to','haw',
  // Africa
  'sw','am','ti','om','so','yo','ig','ha','ff','wo','ak','tw','ee','ln','lg','rw','rn','mg','ny','sn','st','tn','xh','zu','af',
  // Americas
  'ht','qu','gn','ay','nv'];
const RTL = ['ar','he','fa','ur','ps','yi','dv','ckb','sd'];

/* Built-in words. Keys are the English text without leading/trailing emoji or punctuation. */
const DICT = (() => {
  const keys = ['Home','Solutions','Streaks','Reminders','Me','Help','Welcome to Rise','What should we call you',
    'Which fits you best','Text size','Language','Next','Back','Save','Close','Cancel','Good morning','Good afternoon',
    'Good evening','How are you feeling','A word for you','Another one','Share','Today\'s small wins','Quick tools',
    'Calm breathing','What are you facing','Your steps','New reminder','Preview','Edit','You\'re not alone',
    'What\'s on your heart','Your faith or beliefs','Tell me what\'s going on'];
  const v = {
    es:['Inicio','Soluciones','Rachas','Recordatorios','Yo','Ayuda','Bienvenido a Rise','¿Cómo te llamamos','¿Cuál te describe mejor','Tamaño del texto','Idioma','Siguiente','Atrás','Guardar','Cerrar','Cancelar','Buenos días','Buenas tardes','Buenas noches','¿Cómo te sientes','Una palabra para ti','Otra','Compartir','Pequeños logros de hoy','Herramientas rápidas','Respiración tranquila','¿Qué estás enfrentando','Tus pasos','Nuevo recordatorio','Escuchar','Editar','No estás solo','¿Qué hay en tu corazón','Tu fe o creencias','Cuéntame qué pasa'],
    fr:['Accueil','Solutions','Séries','Rappels','Moi','Aide','Bienvenue sur Rise','Comment devons-nous t\'appeler','Qu\'est-ce qui te correspond le mieux','Taille du texte','Langue','Suivant','Retour','Enregistrer','Fermer','Annuler','Bonjour','Bon après-midi','Bonsoir','Comment te sens-tu','Une parole pour toi','Une autre','Partager','Petites victoires du jour','Outils rapides','Respiration calme','À quoi fais-tu face','Tes étapes','Nouveau rappel','Écouter','Modifier','Tu n\'es pas seul','Qu\'as-tu sur le cœur','Ta foi ou tes croyances','Dis-moi ce qui se passe'],
    pt:['Início','Soluções','Sequências','Lembretes','Eu','Ajuda','Bem-vindo ao Rise','Como devemos te chamar','O que combina melhor com você','Tamanho do texto','Idioma','Próximo','Voltar','Salvar','Fechar','Cancelar','Bom dia','Boa tarde','Boa noite','Como você está se sentindo','Uma palavra para você','Outra','Compartilhar','Pequenas vitórias de hoje','Ferramentas rápidas','Respiração calma','O que você está enfrentando','Seus passos','Novo lembrete','Ouvir','Editar','Você não está sozinho','O que está no seu coração','Sua fé ou crenças','Conte o que está acontecendo'],
    de:['Start','Lösungen','Serien','Erinnerungen','Ich','Hilfe','Willkommen bei Rise','Wie sollen wir dich nennen','Was passt am besten zu dir','Textgröße','Sprache','Weiter','Zurück','Speichern','Schließen','Abbrechen','Guten Morgen','Guten Tag','Guten Abend','Wie fühlst du dich','Ein Wort für dich','Noch eins','Teilen','Kleine Erfolge heute','Schnelle Hilfen','Ruhig atmen','Womit kämpfst du','Deine Schritte','Neue Erinnerung','Anhören','Bearbeiten','Du bist nicht allein','Was liegt dir auf dem Herzen','Dein Glaube','Erzähl mir, was los ist'],
    ar:['الرئيسية','الحلول','السلاسل','التذكيرات','أنا','مساعدة','مرحبًا بك في Rise','بماذا نناديك','ما الذي يناسبك أكثر','حجم النص','اللغة','التالي','رجوع','حفظ','إغلاق','إلغاء','صباح الخير','مساء الخير','مساء الخير','كيف تشعر','كلمة لك','واحدة أخرى','مشاركة','إنجازات اليوم الصغيرة','أدوات سريعة','تنفس هادئ','ما الذي تواجهه','خطواتك','تذكير جديد','استماع','تعديل','لست وحدك','ما الذي في قلبك','إيمانك أو معتقداتك','أخبرني بما يحدث'],
    hi:['होम','समाधान','लगातार दिन','रिमाइंडर','मैं','मदद','Rise में आपका स्वागत है','हम आपको क्या कहकर बुलाएँ','आप पर सबसे अच्छा क्या लागू होता है','टेक्स्ट का आकार','भाषा','आगे','पीछे','सहेजें','बंद करें','रद्द करें','सुप्रभात','शुभ दोपहर','शुभ संध्या','आप कैसा महसूस कर रहे हैं','आपके लिए एक वचन','एक और','साझा करें','आज की छोटी जीतें','त्वरित साधन','शांत साँस','आप किस चुनौती का सामना कर रहे हैं','आपके कदम','नया रिमाइंडर','सुनें','बदलें','आप अकेले नहीं हैं','आपके मन में क्या है','आपकी आस्था या विश्वास','बताइए क्या चल रहा है'],
    zh:['首页','解决方案','连续天数','提醒','我','求助','欢迎来到 Rise','我们该怎么称呼你','哪一项最适合你','文字大小','语言','下一步','返回','保存','关闭','取消','早上好','下午好','晚上好','你感觉怎么样','给你的一句话','换一句','分享','今天的小成就','快捷工具','平静呼吸','你正在面对什么','你的步骤','新提醒','试听','编辑','你并不孤单','你心里在想什么','你的信仰','告诉我发生了什么'],
    sw:['Nyumbani','Suluhisho','Mfululizo','Vikumbusho','Mimi','Msaada','Karibu Rise','Tukuite nani','Kipi kinakufaa zaidi','Ukubwa wa maandishi','Lugha','Endelea','Rudi','Hifadhi','Funga','Ghairi','Habari za asubuhi','Habari za mchana','Habari za jioni','Unajisikiaje','Neno kwa ajili yako','Nyingine','Shiriki','Ushindi mdogo wa leo','Zana za haraka','Pumua kwa utulivu','Unakabiliwa na nini','Hatua zako','Kikumbusho kipya','Sikiliza','Hariri','Hauko peke yako','Nini kiko moyoni mwako','Imani yako','Niambie kinachoendelea'],
    /* Added: Hebrew, Greek, Russian, Ukrainian, Italian, Dutch, Polish, Turkish, Japanese, Korean, Chinese (Traditional),
       Vietnamese, Thai, Indonesian, Malay, Filipino, Bengali, Urdu, Persian, Punjabi, Tamil, Yoruba, Hausa, Igbo, Amharic, Zulu */
    "he":["בית", "פתרונות", "רצפים", "תזכורות", "אני", "עזרה", "ברוכים הבאים ל-Rise", "איך לקרוא לך", "מה מתאים לך ביותר", "גודל טקסט", "שפה", "הבא", "חזרה", "שמירה", "סגירה", "ביטול", "בוקר טוב", "צהריים טובים", "ערב טוב", "איך אתה מרגיש", "מילה בשבילך", "עוד אחת", "שיתוף", "הניצחונות הקטנים של היום", "כלים מהירים", "נשימה רגועה", "מול מה אתה מתמודד", "הצעדים שלך", "תזכורת חדשה", "האזנה", "עריכה", "אינך לבד", "מה על ליבך", "האמונה שלך", "ספר לי מה קורה"],
    "el":["Αρχική", "Λύσεις", "Σερί", "Υπενθυμίσεις", "Εγώ", "Βοήθεια", "Καλώς ήρθες στο Rise", "Πώς να σε λέμε", "Τι σου ταιριάζει καλύτερα", "Μέγεθος κειμένου", "Γλώσσα", "Επόμενο", "Πίσω", "Αποθήκευση", "Κλείσιμο", "Ακύρωση", "Καλημέρα", "Καλό απόγευμα", "Καλησπέρα", "Πώς νιώθεις", "Ένας λόγος για σένα", "Άλλο ένα", "Κοινοποίηση", "Οι μικρές νίκες της ημέρας", "Γρήγορα εργαλεία", "Ήρεμη αναπνοή", "Τι αντιμετωπίζεις", "Τα βήματά σου", "Νέα υπενθύμιση", "Ακρόαση", "Επεξεργασία", "Δεν είσαι μόνος", "Τι έχεις στην καρδιά σου", "Η πίστη σου", "Πες μου τι συμβαίνει"],
    "ru":["Главная", "Решения", "Серии", "Напоминания", "Я", "Помощь", "Добро пожаловать в Rise", "Как к вам обращаться", "Что вам подходит лучше всего", "Размер текста", "Язык", "Далее", "Назад", "Сохранить", "Закрыть", "Отмена", "Доброе утро", "Добрый день", "Добрый вечер", "Как вы себя чувствуете", "Слово для вас", "Ещё одно", "Поделиться", "Маленькие победы сегодня", "Быстрые инструменты", "Спокойное дыхание", "С чем вы столкнулись", "Ваши шаги", "Новое напоминание", "Прослушать", "Изменить", "Вы не одни", "Что у вас на сердце", "Ваша вера", "Расскажите, что происходит"],
    "uk":["Головна", "Рішення", "Серії", "Нагадування", "Я", "Допомога", "Ласкаво просимо до Rise", "Як до вас звертатися", "Що вам підходить найкраще", "Розмір тексту", "Мова", "Далі", "Назад", "Зберегти", "Закрити", "Скасувати", "Доброго ранку", "Добрий день", "Добрий вечір", "Як ви почуваєтеся", "Слово для вас", "Ще одне", "Поділитися", "Маленькі перемоги сьогодні", "Швидкі інструменти", "Спокійне дихання", "З чим ви стикаєтеся", "Ваші кроки", "Нове нагадування", "Прослухати", "Змінити", "Ви не самі", "Що у вас на серці", "Ваша віра", "Розкажіть, що відбувається"],
    "it":["Home", "Soluzioni", "Serie", "Promemoria", "Io", "Aiuto", "Benvenuto in Rise", "Come ti chiamiamo", "Cosa ti descrive meglio", "Dimensione testo", "Lingua", "Avanti", "Indietro", "Salva", "Chiudi", "Annulla", "Buongiorno", "Buon pomeriggio", "Buonasera", "Come ti senti", "Una parola per te", "Un'altra", "Condividi", "Piccole vittorie di oggi", "Strumenti rapidi", "Respiro calmo", "Cosa stai affrontando", "I tuoi passi", "Nuovo promemoria", "Ascolta", "Modifica", "Non sei solo", "Cosa hai nel cuore", "La tua fede", "Dimmi cosa succede"],
    "nl":["Home", "Oplossingen", "Reeksen", "Herinneringen", "Ik", "Hulp", "Welkom bij Rise", "Hoe mogen we je noemen", "Wat past het best bij jou", "Tekstgrootte", "Taal", "Volgende", "Terug", "Opslaan", "Sluiten", "Annuleren", "Goedemorgen", "Goedemiddag", "Goedenavond", "Hoe voel je je", "Een woord voor jou", "Nog een", "Delen", "Kleine overwinningen van vandaag", "Snelle hulpmiddelen", "Rustig ademen", "Waar loop je tegenaan", "Jouw stappen", "Nieuwe herinnering", "Beluisteren", "Bewerken", "Je bent niet alleen", "Wat ligt je op het hart", "Jouw geloof", "Vertel me wat er speelt"],
    "pl":["Start", "Rozwiązania", "Serie", "Przypomnienia", "Ja", "Pomoc", "Witaj w Rise", "Jak mamy się do ciebie zwracać", "Co najlepiej cię opisuje", "Rozmiar tekstu", "Język", "Dalej", "Wstecz", "Zapisz", "Zamknij", "Anuluj", "Dzień dobry", "Dzień dobry", "Dobry wieczór", "Jak się czujesz", "Słowo dla ciebie", "Jeszcze jedno", "Udostępnij", "Dzisiejsze małe zwycięstwa", "Szybkie narzędzia", "Spokojny oddech", "Z czym się zmagasz", "Twoje kroki", "Nowe przypomnienie", "Odsłuchaj", "Edytuj", "Nie jesteś sam", "Co leży ci na sercu", "Twoja wiara", "Powiedz mi, co się dzieje"],
    "tr":["Ana sayfa", "Çözümler", "Seriler", "Hatırlatıcılar", "Ben", "Yardım", "Rise'a hoş geldin", "Sana nasıl hitap edelim", "Sana en uygun olan hangisi", "Yazı boyutu", "Dil", "İleri", "Geri", "Kaydet", "Kapat", "İptal", "Günaydın", "Tünaydın", "İyi akşamlar", "Nasıl hissediyorsun", "Senin için bir söz", "Bir tane daha", "Paylaş", "Bugünün küçük başarıları", "Hızlı araçlar", "Sakin nefes", "Neyle mücadele ediyorsun", "Adımların", "Yeni hatırlatıcı", "Dinle", "Düzenle", "Yalnız değilsin", "İçinden ne geçiyor", "İnancın", "Bana neler olduğunu anlat"],
    "ja":["ホーム", "解決策", "継続記録", "リマインダー", "マイページ", "ヘルプ", "Rise へようこそ", "お名前は", "あなたに一番近いのは", "文字サイズ", "言語", "次へ", "戻る", "保存", "閉じる", "キャンセル", "おはようございます", "こんにちは", "こんばんは", "今の気分は", "あなたへの言葉", "もうひとつ", "シェア", "今日の小さな達成", "クイックツール", "落ち着く呼吸", "何に向き合っていますか", "あなたのステップ", "新しいリマインダー", "試聴", "編集", "あなたはひとりではありません", "心にあることは", "あなたの信仰", "何があったか教えてください"],
    "ko":["홈", "해결책", "연속 기록", "알림", "나", "도움", "Rise에 오신 것을 환영합니다", "어떻게 불러 드릴까요", "어떤 것이 가장 잘 맞나요", "글자 크기", "언어", "다음", "뒤로", "저장", "닫기", "취소", "좋은 아침이에요", "좋은 오후예요", "좋은 저녁이에요", "기분이 어떠세요", "당신을 위한 말씀", "하나 더", "공유", "오늘의 작은 성공", "빠른 도구", "차분한 호흡", "어떤 어려움을 겪고 있나요", "나의 단계", "새 알림", "미리 듣기", "편집", "당신은 혼자가 아니에요", "마음속에 무엇이 있나요", "당신의 신앙", "무슨 일이 있는지 말해 주세요"],
    "zh-TW":["首頁", "解決方案", "連續天數", "提醒", "我", "求助", "歡迎來到 Rise", "我們該怎麼稱呼你", "哪一項最適合你", "文字大小", "語言", "下一步", "返回", "儲存", "關閉", "取消", "早安", "午安", "晚上好", "你感覺如何", "給你的一句話", "換一句", "分享", "今天的小成就", "快捷工具", "平靜呼吸", "你正在面對什麼", "你的步驟", "新提醒", "試聽", "編輯", "你並不孤單", "你心裡在想什麼", "你的信仰", "告訴我發生了什麼"],
    "vi":["Trang chủ", "Giải pháp", "Chuỗi ngày", "Lời nhắc", "Tôi", "Trợ giúp", "Chào mừng đến với Rise", "Chúng tôi nên gọi bạn là gì", "Điều gì phù hợp với bạn nhất", "Cỡ chữ", "Ngôn ngữ", "Tiếp", "Quay lại", "Lưu", "Đóng", "Hủy", "Chào buổi sáng", "Chào buổi chiều", "Chào buổi tối", "Bạn cảm thấy thế nào", "Một lời dành cho bạn", "Câu khác", "Chia sẻ", "Chiến thắng nhỏ hôm nay", "Công cụ nhanh", "Hít thở bình tâm", "Bạn đang đối mặt với điều gì", "Các bước của bạn", "Lời nhắc mới", "Nghe thử", "Sửa", "Bạn không đơn độc", "Điều gì đang ở trong lòng bạn", "Đức tin của bạn", "Hãy kể cho tôi chuyện gì đang xảy ra"],
    "th":["หน้าแรก", "ทางออก", "สถิติต่อเนื่อง", "การแจ้งเตือน", "ฉัน", "ช่วยเหลือ", "ยินดีต้อนรับสู่ Rise", "ให้เราเรียกคุณว่าอะไร", "ข้อไหนตรงกับคุณที่สุด", "ขนาดตัวอักษร", "ภาษา", "ถัดไป", "ย้อนกลับ", "บันทึก", "ปิด", "ยกเลิก", "อรุณสวัสดิ์", "สวัสดีตอนบ่าย", "สวัสดีตอนเย็น", "คุณรู้สึกอย่างไร", "ถ้อยคำสำหรับคุณ", "อีกข้อ", "แชร์", "ชัยชนะเล็กๆ วันนี้", "เครื่องมือด่วน", "หายใจอย่างสงบ", "คุณกำลังเผชิญกับอะไร", "ขั้นตอนของคุณ", "การแจ้งเตือนใหม่", "ลองฟัง", "แก้ไข", "คุณไม่ได้อยู่คนเดียว", "มีอะไรอยู่ในใจคุณ", "ความเชื่อของคุณ", "เล่าให้ฉันฟังว่าเกิดอะไรขึ้น"],
    "id":["Beranda", "Solusi", "Rentetan", "Pengingat", "Saya", "Bantuan", "Selamat datang di Rise", "Kami panggil kamu siapa", "Mana yang paling cocok untukmu", "Ukuran teks", "Bahasa", "Lanjut", "Kembali", "Simpan", "Tutup", "Batal", "Selamat pagi", "Selamat siang", "Selamat malam", "Bagaimana perasaanmu", "Sepatah kata untukmu", "Yang lain", "Bagikan", "Kemenangan kecil hari ini", "Alat cepat", "Napas tenang", "Apa yang sedang kamu hadapi", "Langkahmu", "Pengingat baru", "Dengarkan", "Ubah", "Kamu tidak sendirian", "Apa yang ada di hatimu", "Keyakinanmu", "Ceritakan apa yang terjadi"],
    "ms":["Laman utama", "Penyelesaian", "Rentetan", "Peringatan", "Saya", "Bantuan", "Selamat datang ke Rise", "Apa kami patut panggil anda", "Yang mana paling sesuai dengan anda", "Saiz teks", "Bahasa", "Seterusnya", "Kembali", "Simpan", "Tutup", "Batal", "Selamat pagi", "Selamat petang", "Selamat malam", "Apa perasaan anda", "Sepatah kata untuk anda", "Satu lagi", "Kongsi", "Kejayaan kecil hari ini", "Alat pantas", "Pernafasan tenang", "Apa yang anda hadapi", "Langkah anda", "Peringatan baharu", "Dengar", "Sunting", "Anda tidak keseorangan", "Apa yang terbuku di hati anda", "Kepercayaan anda", "Ceritakan apa yang berlaku"],
    "tl":["Home", "Mga solusyon", "Sunod-sunod", "Mga paalala", "Ako", "Tulong", "Maligayang pagdating sa Rise", "Ano ang itatawag namin sa iyo", "Alin ang pinakaangkop sa iyo", "Laki ng teksto", "Wika", "Susunod", "Bumalik", "I-save", "Isara", "Kanselahin", "Magandang umaga", "Magandang hapon", "Magandang gabi", "Ano ang nararamdaman mo", "Isang salita para sa iyo", "Isa pa", "Ibahagi", "Maliliit na tagumpay ngayon", "Mabilis na kasangkapan", "Kalmadong paghinga", "Ano ang hinaharap mo", "Iyong mga hakbang", "Bagong paalala", "Pakinggan", "I-edit", "Hindi ka nag-iisa", "Ano ang nasa puso mo", "Iyong pananampalataya", "Sabihin mo sa akin ang nangyayari"],
    "bn":["হোম", "সমাধান", "ধারাবাহিকতা", "রিমাইন্ডার", "আমি", "সাহায্য", "Rise-এ স্বাগতম", "আমরা আপনাকে কী নামে ডাকব", "কোনটি আপনার সাথে সবচেয়ে বেশি মেলে", "লেখার আকার", "ভাষা", "পরবর্তী", "পিছনে", "সংরক্ষণ", "বন্ধ", "বাতিল", "সুপ্রভাত", "শুভ অপরাহ্ন", "শুভ সন্ধ্যা", "আপনি কেমন বোধ করছেন", "আপনার জন্য একটি বাণী", "আরেকটি", "শেয়ার", "আজকের ছোট জয়", "দ্রুত সরঞ্জাম", "শান্ত শ্বাস", "আপনি কিসের মুখোমুখি", "আপনার পদক্ষেপ", "নতুন রিমাইন্ডার", "শুনুন", "সম্পাদনা", "আপনি একা নন", "আপনার মনে কী আছে", "আপনার বিশ্বাস", "বলুন কী হচ্ছে"],
    "ur":["ہوم", "حل", "تسلسل", "یاد دہانیاں", "میں", "مدد", "Rise میں خوش آمدید", "ہم آپ کو کیا کہہ کر پکاریں", "آپ پر سب سے زیادہ کیا لاگو ہوتا ہے", "متن کا سائز", "زبان", "اگلا", "واپس", "محفوظ کریں", "بند کریں", "منسوخ", "صبح بخیر", "سہ پہر بخیر", "شام بخیر", "آپ کیسا محسوس کر رہے ہیں", "آپ کے لیے ایک بات", "ایک اور", "شیئر کریں", "آج کی چھوٹی کامیابیاں", "فوری ٹولز", "پرسکون سانس", "آپ کو کس چیز کا سامنا ہے", "آپ کے اقدامات", "نئی یاد دہانی", "سنیں", "ترمیم", "آپ اکیلے نہیں ہیں", "آپ کے دل میں کیا ہے", "آپ کا عقیدہ", "بتائیں کیا ہو رہا ہے"],
    "fa":["خانه", "راه‌حل‌ها", "زنجیره‌ها", "یادآوری‌ها", "من", "کمک", "به Rise خوش آمدید", "شما را چه صدا کنیم", "کدام گزینه بیشتر به شما می‌خورد", "اندازه متن", "زبان", "بعدی", "بازگشت", "ذخیره", "بستن", "لغو", "صبح بخیر", "عصر بخیر", "شب بخیر", "چه احساسی دارید", "سخنی برای شما", "یکی دیگر", "اشتراک‌گذاری", "پیروزی‌های کوچک امروز", "ابزارهای سریع", "تنفس آرام", "با چه چیزی روبه‌رو هستید", "گام‌های شما", "یادآوری جدید", "پخش", "ویرایش", "شما تنها نیستید", "چه در دل دارید", "باور شما", "بگویید چه خبر است"],
    "pa":["ਘਰ", "ਹੱਲ", "ਲਗਾਤਾਰ ਦਿਨ", "ਯਾਦ-ਦਹਾਨੀਆਂ", "ਮੈਂ", "ਮਦਦ", "Rise ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ", "ਅਸੀਂ ਤੁਹਾਨੂੰ ਕੀ ਕਹਿ ਕੇ ਬੁਲਾਈਏ", "ਤੁਹਾਡੇ ਲਈ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਕੀ ਹੈ", "ਲਿਖਤ ਦਾ ਆਕਾਰ", "ਭਾਸ਼ਾ", "ਅੱਗੇ", "ਪਿੱਛੇ", "ਸੰਭਾਲੋ", "ਬੰਦ ਕਰੋ", "ਰੱਦ ਕਰੋ", "ਸ਼ੁਭ ਸਵੇਰ", "ਸ਼ੁਭ ਦੁਪਹਿਰ", "ਸ਼ੁਭ ਸ਼ਾਮ", "ਤੁਸੀਂ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ", "ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਬਚਨ", "ਇੱਕ ਹੋਰ", "ਸਾਂਝਾ ਕਰੋ", "ਅੱਜ ਦੀਆਂ ਛੋਟੀਆਂ ਜਿੱਤਾਂ", "ਤੇਜ਼ ਸਾਧਨ", "ਸ਼ਾਂਤ ਸਾਹ", "ਤੁਸੀਂ ਕਿਸ ਚੀਜ਼ ਦਾ ਸਾਹਮਣਾ ਕਰ ਰਹੇ ਹੋ", "ਤੁਹਾਡੇ ਕਦਮ", "ਨਵੀਂ ਯਾਦ-ਦਹਾਨੀ", "ਸੁਣੋ", "ਸੋਧੋ", "ਤੁਸੀਂ ਇਕੱਲੇ ਨਹੀਂ ਹੋ", "ਤੁਹਾਡੇ ਦਿਲ ਵਿੱਚ ਕੀ ਹੈ", "ਤੁਹਾਡਾ ਵਿਸ਼ਵਾਸ", "ਦੱਸੋ ਕੀ ਹੋ ਰਿਹਾ ਹੈ"],
    "ta":["முகப்பு", "தீர்வுகள்", "தொடர்ச்சி", "நினைவூட்டல்கள்", "நான்", "உதவி", "Rise-க்கு வரவேற்கிறோம்", "உங்களை எப்படி அழைக்கலாம்", "உங்களுக்கு எது பொருந்தும்", "எழுத்து அளவு", "மொழி", "அடுத்து", "பின்", "சேமி", "மூடு", "ரத்து", "காலை வணக்கம்", "மதிய வணக்கம்", "மாலை வணக்கம்", "நீங்கள் எப்படி உணர்கிறீர்கள்", "உங்களுக்கான ஒரு வார்த்தை", "இன்னொன்று", "பகிர்", "இன்றைய சிறு வெற்றிகள்", "விரைவு கருவிகள்", "அமைதியான சுவாசம்", "நீங்கள் எதை எதிர்கொள்கிறீர்கள்", "உங்கள் படிகள்", "புதிய நினைவூட்டல்", "கேள்", "திருத்து", "நீங்கள் தனியாக இல்லை", "உங்கள் மனதில் என்ன இருக்கிறது", "உங்கள் நம்பிக்கை", "என்ன நடக்கிறது என்று சொல்லுங்கள்"],
    "yo":["Ilé", "Àwọn ojútùú", "Ìtẹ̀léra", "Ìránnilétí", "Èmi", "Ìrànlọ́wọ́", "Ẹ káàbọ̀ sí Rise", "Kí ni ká máa pè ọ́", "Èwo ló bá ọ mu jù", "Ìtóbi ọ̀rọ̀", "Èdè", "Tẹ̀síwájú", "Padà", "Fi pamọ́", "Pa á dé", "Fagilé", "Ẹ káàárọ̀", "Ẹ káàsán", "Ẹ kúùrọ̀lẹ́", "Báwo lara rẹ", "Ọ̀rọ̀ kan fún ọ", "Òmíràn", "Pín", "Àwọn àṣeyọrí kékeré òní", "Irinṣẹ́ kíákíá", "Mímí pẹ̀lú ìbàlẹ̀ ọkàn", "Kí lò ń dojú kọ", "Àwọn ìgbésẹ̀ rẹ", "Ìránnilétí tuntun", "Gbọ́", "Ṣàtúnṣe", "O kò dá wà", "Kí ló wà lọ́kàn rẹ", "Ìgbàgbọ́ rẹ", "Sọ ohun tó ń ṣẹlẹ̀ fún mi"],
    "ha":["Gida", "Mafita", "Jerin kwanaki", "Tunatarwa", "Ni", "Taimako", "Barka da zuwa Rise", "Yaya za mu kira ka", "Wanne ya fi dacewa da kai", "Girman rubutu", "Harshe", "Gaba", "Baya", "Ajiye", "Rufe", "Soke", "Barka da safiya", "Barka da rana", "Barka da yamma", "Yaya kake ji", "Kalma gare ka", "Wani kuma", "Raba", "Ƙananan nasarorin yau", "Kayan aiki masu sauri", "Numfashi cikin natsuwa", "Me kake fuskanta", "Matakanka", "Sabon tunatarwa", "Saurara", "Gyara", "Ba kai kaɗai ba ne", "Me ke zuciyarka", "Imaninka", "Faɗa mini abin da ke faruwa"],
    "ig":["Ụlọ", "Ngwọta", "Usoro ụbọchị", "Ihe ncheta", "Mụ", "Enyemaka", "Nnọọ na Rise", "Kedu aha anyị ga-akpọ gị", "Kedu nke kacha dabara gị", "Nha ederede", "Asụsụ", "Ọzọ", "Azụ", "Chekwaa", "Mechie", "Kagbuo", "Ụtụtụ ọma", "Ehihie ọma", "Mgbede ọma", "Kedu ka ị na-adị", "Okwu maka gị", "Ọzọ", "Kesaa", "Obere mmeri taa", "Ngwaọrụ ngwa ngwa", "Iku ume nwayọọ", "Gịnị ka ị na-eche ihu", "Usoro gị", "Ihe ncheta ọhụrụ", "Gee ntị", "Dezie", "Ị nọghị naanị gị", "Gịnị dị gị n'obi", "Okwukwe gị", "Gwa m ihe na-eme"],
    "am":["መነሻ", "መፍትሄዎች", "ተከታታይ ቀናት", "ማስታወሻዎች", "እኔ", "እርዳታ", "ወደ Rise እንኳን በደህና መጡ", "ምን ብለን እንጥራዎ", "የትኛው ይስማማዎታል", "የጽሑፍ መጠን", "ቋንቋ", "ቀጣይ", "ተመለስ", "አስቀምጥ", "ዝጋ", "ሰርዝ", "እንደምን አደሩ", "እንደምን ዋሉ", "እንደምን አመሹ", "ምን ይሰማዎታል", "ለእርስዎ አንድ ቃል", "ሌላ", "አጋራ", "የዛሬ ትናንሽ ድሎች", "ፈጣን መሳሪያዎች", "የተረጋጋ ትንፋሽ", "ምን እያጋጠመዎት ነው", "የእርስዎ እርምጃዎች", "አዲስ ማስታወሻ", "አዳምጥ", "አርትዕ", "ብቻዎን አይደሉም", "በልብዎ ያለው ምንድን ነው", "እምነትዎ", "ምን እየሆነ እንደሆነ ይንገሩኝ"],
    "zu":["Ikhaya", "Izixazululo", "Uchungechunge", "Izikhumbuzi", "Mina", "Usizo", "Siyakwamukela ku-Rise", "Sikubize ngokuthini", "Yikuphi okufanele wena kakhulu", "Usayizi wombhalo", "Ulimi", "Okulandelayo", "Emuva", "Londoloza", "Vala", "Khansela", "Sawubona ekuseni", "Sawubona emini", "Sawubona kusihlwa", "Uzizwa kanjani", "Izwi lakho", "Elinye", "Yabelana", "Ukunqoba okuncane kwanamuhla", "Amathuluzi asheshayo", "Ukuphefumula okuzolile", "Ubhekene nani", "Izinyathelo zakho", "Isikhumbuzi esisha", "Lalela", "Hlela", "Awuwedwa", "Yini esenhliziyweni yakho", "Ukholo lwakho", "Ngitshele ukuthi kwenzekani"],
  };
  const out = {};
  for (const [l, arr] of Object.entries(v)) { out[l] = {}; keys.forEach((k, i) => out[l][k] = arr[i]); }
  return out;
})();

const I18N = (() => {
  let lang = 'en', base = 'en', engine = null, engineName = '', cache = {}, saveT, ready = Promise.resolve();
  const inflight = new Map();
  const orig = new WeakMap();           // text node → English original
  const done = new Set();               // translated nodes, so a language switch can restore English
  const cfg = () => window.RISE_CONFIG || {};

  function split(s){ const m = s.match(/^([^\p{L}]*)([\s\S]*?)([^\p{L}]*)$/u); return m ? [m[1], m[2], m[3]] : ['', s, '']; }
  function persist(){ clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem('rise.tr.' + lang, JSON.stringify(cache)); } catch(e){} }, 800); }
  function known(core){ return (DICT[lang] && DICT[lang][core]) || (DICT[base] && DICT[base][core]) || cache[core]; }

  async function findEngine(){
    // 1. Chrome on-device Translator API
    if ('Translator' in self) {
      try {
        const a = await Promise.race([self.Translator.availability({ sourceLanguage:'en', targetLanguage:lang }), new Promise(r => setTimeout(() => r('unavailable'), 5000))]);
        if (a && a !== 'unavailable') {
          const t = await self.Translator.create({ sourceLanguage:'en', targetLanguage:lang });
          return ['on-device (browser)', s => t.translate(s)];
        }
      } catch(e){ console.info('Browser translator not ready', e.message); }
    }
    // 2. ML Kit on the phone (iOS / Android app)
    const C = window.Capacitor, T = C && C.isNativePlatform && C.isNativePlatform() && C.Plugins.Translation;
    if (T) {
      try {
        await T.downloadModel({ language: base });
        return ['on-device (phone)', async s => (await T.translate({ text:s, sourceLanguage:'en', targetLanguage:base })).text];
      } catch(e){ console.info('ML Kit translation not ready', e.message); }
    }
    // 3. LibreTranslate-compatible server
    if (cfg().translateUrl) {
      return ['translation server', async s => {
        const r = await fetch(cfg().translateUrl, { method:'POST', headers:{ 'Content-Type':'application/json' },
          body: JSON.stringify({ q:s, source:'en', target:base, format:'text', api_key: cfg().translateKey || undefined }) });
        if (!r.ok) throw new Error('translate ' + r.status);
        return (await r.json()).translatedText;
      }];
    }
    return null;
  }

  /** Set the language. Call from a tap/click so the browser may download its model. */
  function setLang(l){
    done.forEach(n => { if (n.isConnected && orig.has(n)) n.nodeValue = orig.get(n); orig.delete(n); });
    done.clear();
    document.querySelectorAll('[data-tr-placeholder],[data-tr-aria-label],[data-tr-title]').forEach(el =>
      ['placeholder','aria-label','title'].forEach(a => { const m='data-tr-'+a; if (el.hasAttribute(m)) { el.setAttribute(a, el.getAttribute(m)); el.removeAttribute(m); } }));
    lang = l || 'en'; base = lang.split('-')[0];
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL.includes(base) ? 'rtl' : 'ltr';
    try { cache = JSON.parse(localStorage.getItem('rise.tr.' + lang) || '{}'); } catch(e){ cache = {}; }
    engine = null; engineName = '';
    if (base === 'en') return (ready = Promise.resolve());
    // Built-in words and cached phrases appear at once. The full translator may need to download
    // a model first, so it joins in the background and tells the app when it's ready.
    const want = lang;
    const found = findEngine().then(e => {
      if (e && lang === want) { [engineName, engine] = e; localize(document.body); window.dispatchEvent(new Event('rise:translator')); }
    }).catch(() => {});
    ready = Promise.race([found, new Promise(r => setTimeout(r, 4000))]);
    localize(document.body);
    return ready;
  }

  /** Translate one English string (keeps emoji / punctuation around it). */
  async function t(s){
    if (!s || base === 'en') return s;
    const [pre, core, post] = split(String(s));
    if (!/\p{L}/u.test(core)) return s;
    const k = known(core); if (k) return pre + k + post;
    await ready;
    if (!engine) return s;
    if (!inflight.has(core)) inflight.set(core, engine(core).then(r => { if (r) { cache[core] = r; persist(); } inflight.delete(core); return r || core; })
      .catch(() => { inflight.delete(core); return core; }));
    return pre + (await inflight.get(core)) + post;
  }

  const SKIP = 'script,style,[data-notr],input,textarea';
  /** Translate everything visible inside root. Known phrases swap instantly; others fill in as they arrive. */
  function localize(root){
    if (!root || base === 'en') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) {
      const n = walker.currentNode, p = n.parentElement;
      if (!p || p.closest(SKIP) || orig.has(n) || !/\p{L}/u.test(n.nodeValue)) continue;
      nodes.push(n);
    }
    done.forEach(n => n.isConnected || done.delete(n));
    for (const n of nodes) {
      const en = n.nodeValue; orig.set(n, en); done.add(n);
      const [pre, core, post] = split(en.trim()); const lead = en.match(/^\s*/)[0], tail = en.match(/\s*$/)[0];
      const k = known(core);
      if (k) n.nodeValue = lead + pre + k + post + tail;
      else t(en.trim()).then(r => {
        if (r && r !== en.trim()) { if (n.isConnected) n.nodeValue = lead + r + tail; }
        else { orig.delete(n); done.delete(n); }   // not translated yet: try again when a translator is ready
      });
    }
    root.querySelectorAll && root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
      if (el.closest('[data-notr]')) return;
      ['placeholder','aria-label','title'].forEach(a => {
        const mark = 'data-tr-' + a, val = el.getAttribute(a); if (!val || el.hasAttribute(mark)) return;
        el.setAttribute(mark, val); t(val).then(r => r && el.setAttribute(a, r));
      });
    });
  }

  // Translate anything new that appears on screen
  let queue = new Set(), qT;
  new MutationObserver(ms => {
    if (base === 'en') return;
    ms.forEach(m => m.addedNodes.forEach(n => queue.add(n.nodeType === 3 ? n.parentElement : n)));
    clearTimeout(qT); qT = setTimeout(() => { queue.forEach(n => n && n.isConnected && localize(n)); queue.clear(); }, 20);
  }).observe(document.documentElement, { childList:true, subtree:true });

  function name(code, inLang){
    try { return new Intl.DisplayNames([inLang || code], { type:'language' }).of(code); } catch(e){ return code; }
  }
  /** 'en' | 'full' (every word) | 'menus' (built-in words only) */
  function coverage(){ return base === 'en' ? 'en' : engine ? 'full' : 'menus'; }
  const deviceLang = () => { const l = (navigator.language || 'en'); return LANGS.includes(l) ? l : l.split('-')[0]; };

  return { setLang, t, localize, name, coverage, engineName: () => engineName, ready: () => ready, deviceLang, get lang(){ return lang; } };
})();
