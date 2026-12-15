# Oʻzbekcha satrlarni tekshirish · Проверка узбекских строк

Здесь собраны **все строки интерфейса на узбекском** (латиница) рядом с русскими — 741 строк.
Файл создаётся автоматически из `src/i18n/uz.ts` командой `npm run uz-review`, поэтому правки вносите **не сюда, а в `src/i18n/uz.ts`**
(или пришлите список исправлений: номер строки и правильный вариант).

Как читать:
- `{n}`, `{title}` и т. п. — сюда сайт подставит число или название. Их не переводить и не удалять.
- Теги вроде `<b>…</b>`, `<a href="{href}">…</a>` — жирный шрифт и ссылки. Текст внутри переводить, сами теги оставить.
- Орфография: oʻ, gʻ — знак **ʻ** (U+02BB), тутуқ белгиси — **ʼ** (U+02BC): maʼlumot, eʼlon, aʼlo. Обычный апостроф `'` не используется (это проверяет `npm run test:i18n`).
- Учебные материалы (переводы слов, пояснения в викторинах, названия наборов) пока на русском: на узбекской версии сайта они показываются с пометкой «(rus tilida)». Их перевод — отдельная задача (поля `r_uz`, `e_uz` и др. в `src/content/SCHEMA.md`).

## Что подтвердить в первую очередь

1. «класс» → **sinf** (Men sinfdanman, Sinf kodi, Sinf reytingi). Или лучше **guruh**?
2. «Мой прогресс» → **Mening natijalarim**.
3. «карточки» → **kartochkalar**; «набор слов» → **toʻplam**.
4. «псевдоним» → **taxallus**; «табло» → **tablo**; «рейтинг» → **reyting**.
5. «огласовки» → **harakatlar** («harakatli yoki harakatsiz» — с огласовками или без).
6. «интервальное повторение» → **oraliqli takrorlash**.
7. «очки» в викторине → **ball**; «разбор ответов» → **tahlil**.
8. В примере названия класса «2 курс ТГУВ» → **TDShU 2-kurs, 1-guruh**.
9. Названия палитр: Бирюза → **Feruza**, Лазурит → **Lojuvard**, Пергамент → **Pergament**.
10. Девиз «Barcha arab tili ixlosmandlari uchun» на узбекской версии показывается без перевода.
11. Спряжение: «спряжение» → **tuslanish**, «порода» → **bob** (I bob), «залог» → **nisbat** (maʼlum / majhul), «переходный» → **oʻtimli**.
12. Спряжение: наклонения → **marfuʼ / mansub / majzum**; типы глаголов → **salim, mahmuz, misol, ajvaf, noqis, muzoaf, lafif**; огласовки → **fatha / zamma / kasra**.
13. Спряжение: род в подписях лиц → **(muz.)** и **(muan.)** (muzakkar / muannas): «sen (muz.)», «ular ikkovi (muan.)». Или лучше другие сокращения?
14. Подпись к названию на главной: «allimniy — menga oʻrgat». Как лучше передать عَلِّمْنِي латиницей?
15. Пробные экзамены: раздел → **Mock imtihonlar** (так в задании), а в описании «Тестов» и в названии At-Tanal — **sinov imtihoni**. Оставить оба или выбрать одно?
16. Пробные экзамены: «выход из окна» → **oynadan chiqish**, «вкладка» → **varaq**, «отметить вопрос» → **belgilash**, «сдать экзамен» → **imtihonni topshirish**.

## Общее

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 1 | `meta.lang` | ru | uz |
| 2 | `meta.intl` | ru-RU | uz-Latn |
| 3 | `meta.siteSubtitle` | арабский язык | arab tili |
| 4 | `meta.mottoTr` | Для всех, кто любит арабский язык | — |
| 5 | `meta.inRussian` | — | (rus tilida) |
| 6 | `meta.contentInRussian` | — | Soʻzlarning tarjimalari hozircha rus tilida: oʻzbekcha tarjimalar asta-sekin qoʻshib boriladi. |

## Переключатель языка

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 7 | `lang.label` | Язык | Til |
| 8 | `lang.button` | Язык сайта: {lang} | Sayt tili: {lang} |

## Меню и шапка

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 9 | `nav.words` | Слова | Soʻzlar |
| 10 | `nav.quizzes` | Викторины | Viktorinalar |
| 11 | `nav.tests` | Тесты | Testlar |
| 12 | `nav.mock` | Пробные экзамены | Mock imtihonlar |
| 13 | `nav.exercises` | Упражнения | Mashqlar |
| 14 | `nav.grammar` | Грамматика | Grammatika |
| 15 | `nav.texts` | Тексты | Matnlar |
| 16 | `nav.courses` | Курсы | Kurslar |
| 17 | `nav.dictionary` | Словарь | Lugʻat |
| 18 | `nav.conjugation` | Спряжение | Tuslanish |
| 19 | `nav.login` | Войти | Kirish |
| 20 | `nav.me` | Мой прогресс | Mening natijalarim |
| 21 | `nav.teacher` | Панель учителя | Oʻqituvchi paneli |
| 22 | `nav.menu` | Меню | Menyu |
| 23 | `nav.close` | Закрыть | Yopish |
| 24 | `nav.home` | Главная | Bosh sahifa |
| 25 | `nav.sections` | Разделы сайта | Sayt boʻlimlari |
| 26 | `nav.more` | Ещё | Yana |
| 27 | `nav.skip` | К содержанию | Asosiy qismga oʻtish |
| 28 | `nav.youAreHere` | Вы здесь | Siz shu yerdasiz |

## Группы меню

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 29 | `navGroups.learn` | Учить | Oʻrganish |
| 30 | `navGroups.tasks` | Задания | Topshiriqlar |
| 31 | `navGroups.read` | Читать | Oʻqish |
| 32 | `navGroups.courses` | Курсы | Kurslar |

## Окно «Оформление»

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 33 | `look.button` | Оформление | Koʻrinish |
| 34 | `look.title` | Оформление | Koʻrinish |
| 35 | `look.mode` | Режим | Rejim |
| 36 | `look.modes.light` | Светлая | Yorugʻ |
| 37 | `look.modes.dark` | Тёмная | Qorongʻi |
| 38 | `look.modes.auto` | Как в системе | Tizimdagidek |
| 39 | `look.palette` | Цвета | Ranglar |
| 40 | `look.palettes.turquoise` | Бирюза | Feruza |
| 41 | `look.palettes.lapis` | Лазурит | Lojuvard |
| 42 | `look.palettes.parchment` | Пергамент | Pergament |
| 43 | `look.palettes.contrast` | Контраст | Kontrast |
| 44 | `look.paletteHint.turquoise` | по умолчанию | standart |
| 45 | `look.paletteHint.lapis` | синяя | koʻk |
| 46 | `look.paletteHint.parchment` | тёплая, книжная | iliq, kitobiy |
| 47 | `look.paletteHint.contrast` | для слабого зрения | zaif koʻruvchilar uchun |
| 48 | `look.fontSize` | Размер текста | Matn oʻlchami |
| 49 | `look.arSize` | Арабский шрифт | Arabcha shrift |
| 50 | `look.sizes` | А− · А · А+ · А++ | A− · A · A+ · A++ |
| 51 | `look.sizeNames` | меньше · обычный · крупнее · самый крупный | kichikroq · odatiy · kattaroq · eng katta |
| 52 | `look.sample` | Пример: | Namuna: |
| 53 | `look.reset` | Сбросить | Asliga qaytarish |
| 54 | `look.saved` | Настройки сохраняются на этом устройстве. | Sozlamalar shu qurilmada saqlanadi. |

## Поиск по сайту

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 55 | `search.button` | Поиск | Qidirish |
| 56 | `search.hotkey` | Поиск по сайту ( / или Ctrl+K ) | Saytdan qidirish ( / yoki Ctrl+K ) |
| 57 | `search.label` | Искать на сайте | Saytdan qidirish |
| 58 | `search.placeholder` | слово, тема, задание… например: книга, كتاب | soʻz, mavzu, topshiriq… masalan: كتاب |
| 59 | `search.hint` | Ищите по-русски или по-арабски — с огласовками или без. Клавиши: / или Ctrl+K — открыть, ↑ ↓ — выбрать, Enter — перейти, Esc — закрыть. | Arabcha yoki ruscha qidiring — harakatli yoki harakatsiz (soʻzlarning tarjimalari hozircha rus tilida). Tugmalar: / yoki Ctrl+K — ochish, ↑ ↓ — tanlash, Enter — oʻtish, Esc — yopish. |
| 60 | `search.loading` | Загрузка… | Yuklanmoqda… |
| 61 | `search.empty` | Ничего не нашлось. Попробуйте другое слово или откройте словарь. | Hech narsa topilmadi. Boshqa soʻz bilan urinib koʻring yoki lugʻatni oching. |
| 62 | `search.noIndex` | Поиск по страницам появится после публикации сайта (сейчас ищутся только слова). | Sahifalar boʻyicha qidiruv sayt eʼlon qilingach ishlaydi (hozircha faqat soʻzlar qidiriladi). |
| 63 | `search.groups.words` | Слова | Soʻzlar |
| 64 | `search.groups.tasks` | Задания | Topshiriqlar |
| 65 | `search.groups.sections` | Разделы | Boʻlimlar |
| 66 | `search.groups.grammar` | Грамматика | Grammatika |
| 67 | `search.groups.texts` | Тексты | Matnlar |
| 68 | `search.groups.articles` | Статьи | Maqolalar |
| 69 | `search.allInDict` | Все совпадения в словаре → | Lugʻatdagi barcha mosliklar → |
| 70 | `search.found` | Найдено: {n} | Topildi: {n} |

## Описания разделов

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 71 | `sectionsDesc.words` | Карточки с интервальным повторением и тест на 20 вопросов. | Oraliqli takrorlash kartochkalari va 20 ta savollik test. |
| 72 | `sectionsDesc.quizzes` | Викторины по текстам уроков и темам. | Dars matnlari va mavzular boʻyicha viktorinalar. |
| 73 | `sectionsDesc.tests` | Контрольные и пробный экзамен. | Nazorat ishlari va sinov imtihoni. |
| 74 | `sectionsDesc.mock` | Экзамен на время: случайные вопросы, разбор после сдачи. | Vaqtli imtihon: tasodifiy savollar, topshirgandan keyin tahlil. |
| 75 | `sectionsDesc.exercises` | Интерактивные упражнения по грамматике. | Grammatika boʻyicha interaktiv mashqlar. |
| 76 | `sectionsDesc.grammar` | Короткие памятки с примерами. | Misollar bilan qisqa eslatmalar. |
| 77 | `sectionsDesc.texts` | Тексты для чтения с переводом. | Tarjimasi bilan oʻqish uchun matnlar. |
| 78 | `sectionsDesc.courses` | Упорядоченные подборки заданий. | Tartib bilan joylashgan topshiriqlar toʻplamlari. |
| 79 | `sectionsDesc.dictionary` | Тематический словарь с поиском. | Qidiruvli mavzuli lugʻat. |
| 80 | `sectionsDesc.conjugation` | Таблицы спряжения глаголов. | Feʼllarning tuslanish jadvallari. |

## Общие слова

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 81 | `common.soon` | Скоро | Tez orada |
| 82 | `common.soonLong` | Материалы этого раздела добавляются постепенно. | Bu boʻlim materiallari asta-sekin qoʻshib boriladi. |
| 83 | `common.gradually` | Материалы добавляются постепенно. | Materiallar asta-sekin qoʻshib boriladi. |
| 84 | `common.open` | Открыть | Ochish |
| 85 | `common.start` | Начать | Boshlash |
| 86 | `common.items` | {n} материала | {n} ta material |
| 87 | `common.words` | {n} слова | {n} ta soʻz |
| 88 | `common.decks` | {n} набора | {n} ta toʻplam |
| 89 | `common.courses` | {n} курса | {n} ta kurs |
| 90 | `common.tasks` | {n} задания | {n} ta topshiriq |
| 91 | `common.level` | Уровень | Daraja |
| 92 | `common.added` | Добавлено | Qoʻshilgan |
| 93 | `common.oldVersion` | Открывается прежняя версия задания. Скоро она переедет на новый сайт. | Topshiriqning avvalgi (rus tilidagi) versiyasi ochiladi. Tez orada u yangi saytga koʻchiriladi. |
| 94 | `common.back` | Назад | Orqaga |
| 95 | `common.loading` | Загрузка… | Yuklanmoqda… |
| 96 | `common.tryExercises` | Пока можно потренироваться в разделе &lt;a href="{href}"&gt;«Упражнения»&lt;/a&gt;. | Hozircha &lt;a href="{href}"&gt;«Mashqlar»&lt;/a&gt; boʻlimida mashq qilishingiz mumkin. |

## Типы заданий

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 97 | `kinds.deck` | Слова | Soʻzlar |
| 98 | `kinds.quiz` | Викторина | Viktorina |
| 99 | `kinds.test` | Тест | Test |
| 100 | `kinds.mock` | Пробный экзамен | Mock imtihon |
| 101 | `kinds.exercise` | Упражнение | Mashq |
| 102 | `kinds.grammar` | Грамматика | Grammatika |
| 103 | `kinds.text` | Текст | Matn |

## Главная страница

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 104 | `home.lead` | Сайт для изучения арабского языка: слова, викторины, упражнения и грамматика. Начинайте без регистрации. | Arab tilini oʻrganish uchun sayt: soʻzlar, viktorinalar, mashqlar va grammatika. Roʻyxatdan oʻtmasdan boshlang. |
| 105 | `home.gloss` | &lt;i&gt;аллимни&lt;/i&gt; — «научи меня». С этой просьбы начинается учёба. | &lt;i&gt;allimniy&lt;/i&gt; — «menga oʻrgat». Oʻqish shu iltimosdan boshlanadi. |
| 106 | `home.h1` | Арабский язык — с первого слова | Arab tili — birinchi soʻzdan |
| 107 | `home.startWords` | Учить слова | Soʻz oʻrganish |
| 108 | `home.iAmInClass` | Я из класса | Men sinfdanman |
| 109 | `home.cardLabel` | Карточка-пример: нажмите, чтобы увидеть перевод | Namuna kartochka: tarjimani koʻrish uchun bosing |
| 110 | `home.cardHint` | нажмите, чтобы увидеть перевод | tarjimani koʻrish uchun bosing |
| 111 | `home.otherWord` | Другое слово | Boshqa soʻz |
| 112 | `home.allCards` | Все карточки | Barcha kartochkalar |
| 113 | `home.contents` | Содержание | Mundarija |
| 114 | `home.fresh` | Новое на сайте | Saytdagi yangiliklar |
| 115 | `home.courses` | Курсы | Kurslar |

## Страницы разделов

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 116 | `pages.words.desc` | Наборы арабских слов с карточками, интервальным повторением и тестом. | Kartochkalar, oraliqli takrorlash va testli arabcha soʻzlar toʻplamlari. |
| 117 | `pages.words.lead` | Карточки подбирают слова сами: новые и трудные чаще, выученные реже. Без входа прогресс хранится на этом устройстве, после входа — в облаке. | Kartochkalar soʻzlarni oʻzi tanlaydi: yangi va qiyin soʻzlar tez-tez, oʻrganilganlari kamroq chiqadi. Kirmasangiz, natijalar shu qurilmada, kirsangiz — bulutda saqlanadi. |
| 118 | `pages.quizzes.desc` | Викторины по арабскому языку: тексты уроков, лексика, грамматика. | Arab tili boʻyicha viktorinalar: dars matnlari, leksika, grammatika. |
| 119 | `pages.tests.desc` | Тесты и пробный экзамен по арабскому языку. | Arab tili boʻyicha testlar va sinov imtihoni. |
| 120 | `pages.tests.wordTest` | Тест по словам: {title} | Soʻzlar testi: {title} |
| 121 | `pages.tests.q20` | 20 вопросов | 20 ta savol |
| 122 | `pages.tests.wordTestMeta` | Вопросы выбираются по вашим трудным и новым словам. | Savollar siz uchun qiyin va yangi soʻzlardan tanlanadi. |
| 123 | `pages.mock.desc` | Пробные экзамены по арабскому языку: общий таймер, случайные вопросы, разбор и сводка по темам после сдачи. | Arab tili boʻyicha mock imtihonlar: umumiy taymer, tasodifiy savollar, topshirgandan keyin tahlil va mavzular boʻyicha xulosa. |
| 124 | `pages.mock.lead` | Как на настоящем экзамене: один таймер на всё время, вопросы можно листать и менять ответ, результат и разбор — после сдачи. | Haqiqiy imtihondagidek: butun imtihonga bitta taymer, savollarni varaqlash va javobni oʻzgartirish mumkin, natija va tahlil — topshirgandan keyin. |
| 125 | `pages.exercises.desc` | Интерактивные упражнения по арабской грамматике. | Arab grammatikasi boʻyicha interaktiv mashqlar. |
| 126 | `pages.courses.desc` | Курсы арабского языка: задания по порядку. | Arab tili kurslari: topshiriqlar tartib bilan. |
| 127 | `pages.courses.forWhom` | Для кого: | Kim uchun: |
| 128 | `pages.dictionary.desc` | Тематический арабско-русский словарь с поиском: огласовки, множественное число, пары антонимов. | Qidiruvli mavzuli arabcha-ruscha lugʻat: harakatlar, koʻplik shakli, antonim juftlari. |
| 129 | `pages.dictionary.lead` | {words} по {topics}. Ищите по-русски или по-арабски — с огласовками или без. | {words}, {topics}. Arabcha yoki ruscha qidiring — harakatli yoki harakatsiz. |
| 130 | `pages.dictionary.topics` | {n} темам | {n} ta mavzu |
| 131 | `pages.dictionary.search` | Поиск | Qidirish |
| 132 | `pages.dictionary.placeholder` | например: книга, كتاب | masalan: كتاب |
| 133 | `pages.dictionary.found` | Найдено: {n} | Topildi: {n} |
| 134 | `pages.notFound.title` | Страница не найдена | Sahifa topilmadi |
| 135 | `pages.notFound.h1` | Такой страницы нет | Bunday sahifa yoʻq |
| 136 | `pages.notFound.text` | Возможно, адрес изменился. Начните с &lt;a href="{home}"&gt;главной страницы&lt;/a&gt; или откройте &lt;a href="{words}"&gt;слова&lt;/a&gt;. | Ehtimol, manzil oʻzgargan. &lt;a href="{home}"&gt;Bosh sahifadan&lt;/a&gt; boshlang yoki &lt;a href="{words}"&gt;soʻzlarni&lt;/a&gt; oching. |

## О сайте

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 137 | `about.title` | О сайте | Sayt haqida |
| 138 | `about.desc` | {name} ({nameAr}) — сайт для изучения арабского языка. Автор — {author}. | {name} ({nameAr}) — arab tilini oʻrganish uchun sayt. Muallif — {author}. |
| 139 | `about.intro` | &lt;b&gt;{name}&lt;/b&gt; — сайт для всех, кто учит арабский язык: слова с карточками, викторины, тесты, упражнения, а со временем — грамматика и тексты для чтения. Всем можно пользоваться без регистрации. | &lt;b&gt;{name}&lt;/b&gt; — arab tilini oʻrganayotgan barcha uchun sayt: kartochkali soʻzlar, viktorinalar, testlar, mashqlar, keyinchalik esa grammatika va oʻqish uchun matnlar. Saytdan roʻyxatdan oʻtmasdan foydalanish mumkin. |
| 140 | `about.whyH` | Почему «{nameAr}» | Nega «{nameAr}» |
| 141 | `about.why` | «Аллимни» значит «научи меня»: повелительная форма глагола «аллама» (учить, обучать) со слитным местоимением «-ни» («меня»). Это просьба каждого, кто приходит учиться. | «Allimniy» — «menga oʻrgat» degani: «allama» (oʻrgatmoq, taʼlim bermoq) feʼlining buyruq shakli va «-niy» («meni», «menga») qoʻshilgan olmoshi. Bu — oʻqishga kelgan har bir kishining iltimosi. |
| 142 | `about.forWhomH` | Для кого | Kim uchun |
| 143 | `about.forWhom` | Для студентов-востоковедов и всех, кто изучает арабский самостоятельно. Преподаватели могут вести на сайте свои классы: ученики входят по коду и ПИН, а преподаватель видит их прогресс. | Sharqshunos talabalar va arab tilini mustaqil oʻrganayotgan barcha uchun. Oʻqituvchilar saytda oʻz sinflarini yuritishi mumkin: oʻquvchilar kod va PIN orqali kiradi, oʻqituvchi esa ularning natijalarini koʻradi. |
| 144 | `about.authorH` | Автор | Muallif |
| 145 | `about.notice` | Материалы добавляются постепенно. Нашли ошибку — напишите автору. | Materiallar asta-sekin qoʻshib boriladi. Xato topsangiz — muallifga yozing. |

## Конфиденциальность

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 146 | `privacy.title` | Конфиденциальность | Maxfiylik |
| 147 | `privacy.desc` | Какие данные собирает сайт {name} и как их удалить. | {name} sayti qanday maʼlumotlarni yigʻadi va ularni qanday oʻchirish mumkin. |
| 148 | `privacy.draft` | Черновик. Текст будет уточнён. | Qoralama. Matn aniqlashtiriladi. |
| 149 | `privacy.guestH` | Без входа | Kirmasdan |
| 150 | `privacy.guest` | Если вы не входите на сайт, мы ничего о вас не сохраняем. Ваш прогресс по карточкам хранится только в браузере на вашем устройстве. На сайте нет рекламы и сторонних счётчиков посещений. | Agar saytga kirmasangiz, biz siz haqingizda hech narsa saqlamaymiz. Kartochkalar boʻyicha natijalaringiz faqat qurilmangizdagi brauzerda saqlanadi. Saytda reklama va begona tashriflar hisoblagichlari yoʻq. |
| 151 | `privacy.conjH` | Спряжение: «Любой глагол» | Tuslanish: «Istalgan feʼl» |
| 152 | `privacy.conj` | Если на странице «Спряжение» нажать «Загрузить движок спряжения», браузер скачает программу Pyodide с cdn.jsdelivr.net и пакеты Qutrub с pypi.org. Эти сайты видят ваш IP-адрес, как при любой загрузке файла. Без нажатия кнопки ничего не загружается. Введённые глаголы обрабатываются только в вашем браузере. | «Tuslanish» sahifasida «Tuslash dasturini yuklash» tugmasi bosilsa, brauzer cdn.jsdelivr.net saytidan Pyodide dasturini va pypi.org saytidan Qutrub paketlarini yuklab oladi. Bu saytlar har qanday fayl yuklanganidagidek IP-manzilingizni koʻradi. Tugma bosilmasa, hech narsa yuklanmaydi. Kiritilgan feʼllar faqat brauzeringizda qayta ishlanadi. |
| 153 | `privacy.classH` | Ученики классов | Sinf oʻquvchilari |
| 154 | `privacy.class` | Ученик входит по коду класса, своему коду и ПИН. В базе хранятся только код, псевдоним, пол (по желанию преподавателя) и учебная статистика: какие задания выполнены, ответы, время занятий. Настоящие имена в базу не записываются: соответствие «код — имя» есть только у преподавателя. | Oʻquvchi sinf kodi, oʻz kodi va PIN orqali kiradi. Bazada faqat kod, taxallus, jins (oʻqituvchi xohlasa) va oʻquv statistikasi saqlanadi: qaysi topshiriqlar bajarilgan, javoblar, mashgʻulot vaqti. Haqiqiy ismlar bazaga yozilmaydi: «kod — ism» mosligi faqat oʻqituvchida boʻladi. |
| 155 | `privacy.emailH` | Вход по email | Email orqali kirish |
| 156 | `privacy.email` | Хранятся email (для входа), псевдоним и учебная статистика. | Email (kirish uchun), taxallus va oʻquv statistikasi saqlanadi. |
| 157 | `privacy.whereH` | Где хранятся данные | Maʼlumotlar qayerda saqlanadi |
| 158 | `privacy.where` | В базе данных Supabase (сервер в Европейском союзе, Франкфурт). | Supabase maʼlumotlar bazasida (server Yevropa Ittifoqida, Frankfurtda). |
| 159 | `privacy.deleteH` | Удаление | Oʻchirish |
| 160 | `privacy.delete` | Чтобы удалить свои данные, напишите автору: {email} или {telegram}. Ученик класса может также обратиться к своему преподавателю. | Maʼlumotlaringizni oʻchirish uchun muallifga yozing: {email} yoki {telegram}. Sinf oʻquvchisi oʻz oʻqituvchisiga ham murojaat qilishi mumkin. |

## Вход

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 161 | `login.title` | Вход | Kirish |
| 162 | `login.desc` | Вход на сайт {name}: для учеников класса и по email. | {name} saytiga kirish: sinf oʻquvchilari uchun va email orqali. |
| 163 | `login.lead` | Заниматься можно и без входа. Вход нужен, чтобы прогресс сохранялся в облаке и был виден на любом устройстве. | Kirmasdan ham shugʻullanish mumkin. Kirish natijalaringiz bulutda saqlanishi va istalgan qurilmada koʻrinishi uchun kerak. |
| 164 | `login.classH` | Я из класса | Men sinfdanman |
| 165 | `login.classNote` | Код класса, свой код и ПИН дал преподаватель. | Sinf kodi, oʻz kodingiz va PIN-ni oʻqituvchi beradi. |
| 166 | `login.join` | Код класса | Sinf kodi |
| 167 | `login.joinPh` | например, K7MQ2D | masalan, K7MQ2D |
| 168 | `login.code` | Мой код | Mening kodim |
| 169 | `login.pin` | ПИН | PIN |
| 170 | `login.remember` | Запомнить меня на этом телефоне | Meni shu telefonda eslab qolish |
| 171 | `login.rememberNote` | (на общем компьютере снимите галочку) | (umumiy kompyuterda belgini olib tashlang) |
| 172 | `login.enterClass` | Войти в класс | Sinfga kirish |
| 173 | `login.mailH` | Вход по email | Email orqali kirish |
| 174 | `login.mailNote` | Для преподавателей и тех, кто уже зарегистрирован. | Oʻqituvchilar va roʻyxatdan oʻtganlar uchun. |
| 175 | `login.email` | Email | Email |
| 176 | `login.pass` | Пароль | Parol |
| 177 | `login.enter` | Войти | Kirish |
| 178 | `login.regLater` | Открытая регистрация по email появится позже. Пока занимайтесь как гость: прогресс сохранится на вашем устройстве. | Email orqali ochiq roʻyxatdan oʻtish keyinroq paydo boʻladi. Hozircha mehmon sifatida shugʻullaning: natijalaringiz qurilmangizda saqlanadi. |
| 179 | `login.already` | Вы уже вошли. &lt;a href="{href}"&gt;Мой прогресс&lt;/a&gt; | Siz allaqachon kirgansiz. &lt;a href="{href}"&gt;Mening natijalarim&lt;/a&gt; |
| 180 | `login.fill` | Заполните все поля. ПИН — 4 цифры. | Barcha maydonlarni toʻldiring. PIN — 4 ta raqam. |
| 181 | `login.checking` | Проверяю… | Tekshirilmoqda… |
| 182 | `login.errClass` | Класс с таким кодом не найден. Проверьте код класса. | Bunday kodli sinf topilmadi. Sinf kodini tekshiring. |
| 183 | `login.errLocked` | Слишком много неверных попыток. Подождите 10 минут. | Notoʻgʻri urinishlar juda koʻp. 10 daqiqa kuting. |
| 184 | `login.errPin` | Неверный код или ПИН. Если забыли ПИН — спросите преподавателя. | Kod yoki PIN notoʻgʻri. PIN-ni unutgan boʻlsangiz, oʻqituvchidan soʻrang. |
| 185 | `login.offline` | Нет связи с сервером. Проверьте интернет и попробуйте ещё раз. | Server bilan aloqa yoʻq. Internetni tekshirib, qaytadan urinib koʻring. |
| 186 | `login.errMail` | Неверный email или пароль. | Email yoki parol notoʻgʻri. |
| 187 | `login.failMail` | Не удалось войти: {err} | Kirib boʻlmadi: {err} |

## Мой прогресс

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 188 | `me.title` | Мой прогресс | Mening natijalarim |
| 189 | `me.guest` | Вы занимаетесь как гость: прогресс хранится только на этом устройстве. | Siz mehmon sifatida shugʻullanyapsiz: natijalar faqat shu qurilmada saqlanadi. |
| 190 | `me.login` | Войти | Kirish |
| 191 | `me.headPin` | &lt;b&gt;{nick}&lt;/b&gt; · класс «{cls}» · код {code} | &lt;b&gt;{nick}&lt;/b&gt; · «{cls}» sinfi · kod {code} |
| 192 | `me.totals` | Всего занятий: &lt;b&gt;{v}&lt;/b&gt; · активное время: &lt;b&gt;{m}&lt;/b&gt; мин. | Jami mashgʻulotlar: &lt;b&gt;{v}&lt;/b&gt; · faol vaqt: &lt;b&gt;{m}&lt;/b&gt; daq. |
| 193 | `me.words` | Слова | Soʻzlar |
| 194 | `me.know` | знаю {k} из {n} | bilaman: {k}/{n} |
| 195 | `me.deckMeta` | видел {seen} · учу {learn} · выучено {done} | koʻrilgan {seen} · oʻrganyapman {learn} · oʻrganilgan {done} |
| 196 | `me.lastTests` | Последние тесты по словам | Soʻzlar boʻyicha oxirgi testlar |
| 197 | `me.testLine` | {date} — {c} из {t} | {date} — {c}/{t} |
| 198 | `me.noTests` | Тестов пока нет. | Hozircha testlar yoʻq. |
| 199 | `me.quizzes` | Викторины | Viktorinalar |
| 200 | `me.quizLine` | {date}: &lt;b&gt;{c} из {t}&lt;/b&gt;, {p} очков, {time} | {date}: &lt;b&gt;{c}/{t}&lt;/b&gt;, {p} ball, {time} |
| 201 | `me.quizLineMock` | {date}: &lt;b&gt;{c} из {t}&lt;/b&gt;, {time}, выходов из окна: {x} | {date}: &lt;b&gt;{c}/{t}&lt;/b&gt;, {time}, oynadan chiqishlar: {x} |
| 202 | `me.noQuizzes` | Викторин пока нет. | Hozircha viktorinalar yoʻq. |
| 203 | `me.review` | Разбор | Tahlil |
| 204 | `me.teacher` | Панель учителя | Oʻqituvchi paneli |
| 205 | `me.logout` | Выйти | Chiqish |
| 206 | `me.stale` | Вход устарел. &lt;a href="{href}"&gt;Войдите снова&lt;/a&gt;. | Kirish muddati tugagan. &lt;a href="{href}"&gt;Qaytadan kiring&lt;/a&gt;. |
| 207 | `me.offline` | Нет связи. Попробуйте позже. | Aloqa yoʻq. Keyinroq urinib koʻring. |
| 208 | `me.reviewFail` | Не удалось загрузить разбор. | Tahlilni yuklab boʻlmadi. |

## Карточки слов

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 209 | `deck.descTail` | {words} с карточками и тестом. | {words}: kartochkalar va test. |
| 210 | `deck.tabs.list` | Список | Roʻyxat |
| 211 | `deck.tabs.cards` | Карточки | Kartochkalar |
| 212 | `deck.tabs.test` | Тест · 20 вопросов | Test · 20 ta savol |
| 213 | `deck.tabs.hard` | Мои трудные | Qiyin soʻzlarim |
| 214 | `deck.tabs.board` | Рейтинг класса | Sinf reytingi |
| 215 | `deck.listH` | Все слова набора | Toʻplamdagi barcha soʻzlar |
| 216 | `deck.goCards` | К карточкам и викторинам | Kartochkalar va viktorinalarga oʻtish |
| 217 | `deck.print.legend` | Печать | Chop etish |
| 218 | `deck.print.ar` | Только арабский | Faqat arabcha |
| 219 | `deck.print.tr` | Арабский + перевод | Arabcha + tarjima |
| 220 | `deck.print.all` | Арабский + 3 языка | Arabcha + 3 til |
| 221 | `deck.print.btn` | Печать / PDF | Chop etish / PDF |
| 222 | `deck.print.hint` | В окне печати выберите «Сохранить как PDF». | Chop etish oynasida «PDF sifatida saqlash»ni tanlang. |
| 223 | `deck.close` | Закрыть | Yopish |
| 224 | `deck.closeLabel` | Закрыть тест и вернуться к списку слов | Testni yopib, soʻzlar roʻyxatiga qaytish |
| 225 | `deck.which` | Какие слова показывать | Qaysi soʻzlarni koʻrsatish |
| 226 | `deck.all` | Все слова | Barcha soʻzlar |
| 227 | `deck.onlyHard` | Только трудные | Faqat qiyinlari |
| 228 | `deck.dir` | Направление | Yoʻnalish |
| 229 | `deck.dirs` | ар → рус · рус → ар · вперемешку | arabcha → tarjima · tarjima → arabcha · aralash |
| 230 | `deck.no` | Не знаю | Bilmayman |
| 231 | `deck.yes` | Знаю | Bilaman |
| 232 | `deck.below` | Новые слова и слова с ошибками попадаются чаще, выученные — реже. Нажмите «Знаю», если вспомнили перевод сами; иначе — «Не знаю», и ответ покажется. | Yangi va xato qilingan soʻzlar tez-tez, oʻrganilganlari kamroq chiqadi. Tarjimani oʻzingiz eslasangiz, «Bilaman»ni bosing; aks holda «Bilmayman»ni bosing — javob koʻrsatiladi. |
| 233 | `deck.net.guest` | Вы занимаетесь как гость — прогресс хранится только на этом устройстве. &lt;a href="{login}"&gt;Войти&lt;/a&gt; | Siz mehmon sifatida shugʻullanyapsiz — natijalar faqat shu qurilmada saqlanadi. &lt;a href="{login}"&gt;Kirish&lt;/a&gt; |
| 234 | `deck.net.saved` | ☁ Сохранено | ☁ Saqlandi |
| 235 | `deck.net.pending` | ☁ Сохраняю… | ☁ Saqlanmoqda… |
| 236 | `deck.net.offline` | ⚠ Нет связи — ответы сохранятся, когда появится интернет | ⚠ Aloqa yoʻq — javoblar internet paydo boʻlganda saqlanadi |
| 237 | `deck.net.relogin` | ⚠ Вход устарел. &lt;a href="{login}"&gt;Войдите снова&lt;/a&gt; | ⚠ Kirish muddati tugagan. &lt;a href="{login}"&gt;Qaytadan kiring&lt;/a&gt; |
| 238 | `deck.lv.new` | новые | yangi |
| 239 | `deck.lv.learn` | учу | oʻrganyapman |
| 240 | `deck.lv.good` | знаю | bilaman |
| 241 | `deck.lv.done` | выучено | oʻrganilgan |
| 242 | `deck.passed` | пройдено {k} из {n} | koʻrildi: {k}/{n} |
| 243 | `deck.inSet` | Слов в подборке: {n}, из них новых: {k} | Toʻplamda {n} ta soʻz, ulardan yangi: {k} |
| 244 | `deck.noHard` | Трудных слов пока нет | Hozircha qiyin soʻzlar yoʻq |
| 245 | `deck.empty` | Здесь пусто | Bu yer boʻsh |
| 246 | `deck.tagNew` | новое слово | yangi soʻz |
| 247 | `deck.tagErr` | ошибок: {n} | xatolar: {n} |
| 248 | `deck.tagRep` | повторение | takrorlash |
| 249 | `deck.tapHint` | нажмите, чтобы увидеть ответ | javobni koʻrish uchun bosing |
| 250 | `deck.remember` | Запомните ответ и нажмите любую кнопку | Javobni eslab qoling va istalgan tugmani bosing |
| 251 | `deck.grades` | Отлично · Хорошо · Удовлетворительно · Нужно повторить | Aʼlo · Yaxshi · Qoniqarli · Takrorlash kerak |
| 252 | `deck.result` | {s} из {n} | {s}/{n} |
| 253 | `deck.resultNote` | {lvl}. Слова с ошибками теперь будут попадаться чаще. | {lvl}. Xato qilingan soʻzlar endi tez-tez chiqadi. |
| 254 | `deck.again` | Пройти ещё раз | Yana bir bor |
| 255 | `deck.qOf` | Вопрос {i} из {n} · верно: {s} | Savol {i}/{n} · toʻgʻri: {s} |
| 256 | `deck.hardH` | Слова, в которых вы ошибались | Siz xato qilgan soʻzlar |
| 257 | `deck.relearned` | ✓ — слово уже выучено заново. | ✓ — soʻz qayta oʻrganildi. |
| 258 | `deck.noErr` | Ошибок пока нет. | Hozircha xatolar yoʻq. |
| 259 | `deck.boardLogin` | Рейтинг виден ученикам класса. &lt;a href="{href}"&gt;Войти в класс&lt;/a&gt; | Reyting sinf oʻquvchilariga koʻrinadi. &lt;a href="{href}"&gt;Sinfga kirish&lt;/a&gt; |
| 260 | `deck.yourPlace` | Ваше место: {n} | Sizning oʻrningiz: {n} |
| 261 | `deck.boardEmpty` | Пока пусто. | Hozircha boʻsh. |
| 262 | `deck.bTime` | Больше всех занимались | Eng koʻp shugʻullanganlar |
| 263 | `deck.bKnown` | Знают больше всего слов | Eng koʻp soʻz biladiganlar |
| 264 | `deck.bAcc` | Самые точные (от 50 ответов) | Eng aniqlari (50 ta javobdan) |
| 265 | `deck.uMin` | мин. | daq. |
| 266 | `deck.uWords` | сл. | soʻz |
| 267 | `deck.bNote` | Время считается только активное: когда вы отвечаете на карточки. | Faqat faol vaqt hisoblanadi: kartochkalarga javob berayotgan vaqtingiz. |
| 268 | `deck.offline` | Нет связи. Попробуйте позже. | Aloqa yoʻq. Keyinroq urinib koʻring. |

## Викторины и тесты

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 269 | `quiz.questions` | {n} вопросов | {n} ta savol |
| 270 | `quiz.start` | Начать ▶ | Boshlash ▶ |
| 271 | `quiz.whoPin` | Результат сохранится: &lt;b&gt;{name}&lt;/b&gt; · класс «{cls}» | Natija saqlanadi: &lt;b&gt;{name}&lt;/b&gt; · «{cls}» sinfi |
| 272 | `quiz.whoEmail` | Результат сохранится в вашем аккаунте: &lt;b&gt;{name}&lt;/b&gt; | Natija hisobingizda saqlanadi: &lt;b&gt;{name}&lt;/b&gt; |
| 273 | `quiz.whoGuest` | Вы проходите как гость: результат останется только на этом устройстве и не попадёт в рейтинг класса. | Siz mehmon sifatida oʻtyapsiz: natija faqat shu qurilmada qoladi va sinf reytingiga kirmaydi. |
| 274 | `quiz.login` | Войти в класс | Sinfga kirish |
| 275 | `quiz.guestBest` | Ваш лучший результат на этом устройстве: {p} очков ({c} из {t}). | Shu qurilmadagi eng yaxshi natijangiz: {p} ball ({c}/{t}). |
| 276 | `quiz.sound` | 🔊 Звук | 🔊 Ovoz |
| 277 | `quiz.soundOff` | 🔇 Без звука | 🔇 Ovozsiz |
| 278 | `quiz.part` | Часть {i} из {n} | Qism {i}/{n} |
| 279 | `quiz.toQuestions` | К вопросам ▶ | Savollarga ▶ |
| 280 | `quiz.text` | 📄 Текст | 📄 Matn |
| 281 | `quiz.openText` | 📄 Открыть текст | 📄 Matnni ochish |
| 282 | `quiz.textTitle` | Текст урока | Dars matni |
| 283 | `quiz.listen` | ▶ Прослушать диалог (осталось {n}) | ▶ Dialogni tinglash (qoldi: {n}) |
| 284 | `quiz.listened` | Прослушано 2 раза | 2 marta tinglandi |
| 285 | `quiz.playing` | 🔊 Звучит запись… | 🔊 Yozuv eshittirilmoqda… |
| 286 | `quiz.loadingAudio` | ⏳ Загрузка записи… | ⏳ Yozuv yuklanmoqda… |
| 287 | `quiz.audioOk` | Запись диалога. Можно прослушать два раза. | Dialog yozuvi. Ikki marta tinglash mumkin. |
| 288 | `quiz.ttsNote` | Диалог читает голос устройства. Лучше слушать запись или преподавателя. | Dialogni qurilma ovozi oʻqiydi. Yozuvni yoki oʻqituvchini tinglagan maʼqul. |
| 289 | `quiz.noVoice` | На этом устройстве нет арабского голоса — слушайте преподавателя. | Bu qurilmada arabcha ovoz yoʻq — oʻqituvchini tinglang. |
| 290 | `quiz.points` | {n} очков | {n} ball |
| 291 | `quiz.right` | ✅ Верно! +{n} | ✅ Toʻgʻri! +{n} |
| 292 | `quiz.wrong` | ❌ Неверно | ❌ Notoʻgʻri |
| 293 | `quiz.timeout` | ⏰ Время вышло | ⏰ Vaqt tugadi |
| 294 | `quiz.noAnswer` | (нет ответа) | (javob yoʻq) |
| 295 | `quiz.result` | {lvl} · верно {c} из {t} ({pct}%) | {lvl} · toʻgʻri: {c}/{t} ({pct}%) |
| 296 | `quiz.time` | Время: {t} | Vaqt: {t} |
| 297 | `quiz.myAnswers` | 📋 Мои ответы | 📋 Javoblarim |
| 298 | `quiz.again` | ↻ Ещё раз | ↻ Yana |
| 299 | `quiz.toList` | К списку | Roʻyxatga |
| 300 | `quiz.reviewTitle` | Мои ответы | Javoblarim |
| 301 | `quiz.question` | вопрос {n} | {n}-savol |
| 302 | `quiz.ok` | ✅ верно | ✅ toʻgʻri |
| 303 | `quiz.bad` | ❌ неверно | ❌ notoʻgʻri |
| 304 | `quiz.yourAnswer` | Ваш ответ: | Javobingiz: |
| 305 | `quiz.rightAnswer` | Правильный ответ: | Toʻgʻri javob: |
| 306 | `quiz.why` | Почему: | Izoh: |
| 307 | `quiz.sec` | с | s |
| 308 | `quiz.close` | Закрыть | Yopish |
| 309 | `quiz.saved` | ☁ Результат сохранён | ☁ Natija saqlandi |
| 310 | `quiz.pending` | ☁ Сохраняю результат… | ☁ Natija saqlanmoqda… |
| 311 | `quiz.offline` | ⚠ Нет связи — результат сохранён на телефоне и отправится, когда появится интернет | ⚠ Aloqa yoʻq — natija telefonda saqlandi va internet paydo boʻlganda yuboriladi |
| 312 | `quiz.relogin` | ⚠ Вход устарел — войдите снова, и результат отправится | ⚠ Kirish muddati tugagan — qaytadan kiring, natija yuboriladi |
| 313 | `quiz.guestSaved` | Результат не сохранён в облаке: вы не вошли. | Natija bulutda saqlanmadi: siz kirmagansiz. |
| 314 | `quiz.board` | 🏆 Рейтинг класса | 🏆 Sinf reytingi |
| 315 | `quiz.boardNote` | Лучший результат каждого за последние 3 часа. Только псевдонимы. | Har kimning oxirgi 3 soatdagi eng yaxshi natijasi. Faqat taxalluslar. |
| 316 | `quiz.boardEmpty` | Пока нет результатов. | Hozircha natijalar yoʻq. |
| 317 | `quiz.boardFail` | Рейтинг сейчас недоступен. | Reyting hozir mavjud emas. |
| 318 | `quiz.yourPlace` | Ваше место: {n} | Sizning oʻrningiz: {n} |
| 319 | `quiz.leaveConfirm` | Викторина ещё идёт. Выйти? | Viktorina hali davom etyapti. Chiqasizmi? |
| 320 | `quiz.secondsLeft` | секунд осталось | qolgan soniyalar |
| 321 | `quiz.noscript` | Для викторины нужен включённый JavaScript. | Viktorina uchun JavaScript yoqilgan boʻlishi kerak. |
| 322 | `quiz.contentRu` | — | Savollar va izohlar hozircha rus tilida. |

## Язык вопроса в викторине

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 323 | `quizLang.label` | Язык вопросов | Savollar tili |
| 324 | `quizLang.uz` | Oʻzbekcha | Oʻzbekcha |
| 325 | `quizLang.ar` | العربية | العربية |

## Пробные экзамены

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 326 | `mock.meta` | {q} · {m} | {q} · {m} |
| 327 | `mock.questions` | {n} вопроса | {n} ta savol |
| 328 | `mock.minutes` | {n} минуты | {n} daqiqa |
| 329 | `mock.bookH` | Источник вопросов | Savollar manbasi |
| 330 | `mock.bookAuthor` | Автор: {list} | Muallif: {list} |
| 331 | `mock.bookAuthors` | Авторы: {list} | Mualliflar: {list} |
| 332 | `mock.bookPublisher` | Издатель: {x} | Nashriyot: {x} |
| 333 | `mock.bookEdition` | Издание {x} | {x} yilgi nashr |
| 334 | `mock.bookDeposit` | Номер депозита Национальной библиотеки Иордании: {x} | Iordaniya Milliy kutubxonasidagi depozit raqami: {x} |
| 335 | `mock.bookPart` | Вопросы — из части {part} (мабхасы {ch}). | Savollar {part} qismidan olingan ({ch}-mabhaslar). |
| 336 | `mock.bookRights` | Вопросы составлены по этой книге. Права на книгу принадлежат её правообладателям. | Savollar shu kitob asosida tuzilgan. Kitobga boʻlgan huquqlar uning huquq egalariga tegishli. |
| 337 | `mock.rulesH` | Правила | Qoidalar |
| 338 | `mock.ruleTimer` | Один общий таймер на весь экзамен — {m}. В 0:00 экзамен сдаётся автоматически; за 5 минут и за 1 минуту до конца появится предупреждение. | Butun imtihonga bitta umumiy taymer — {m}. 0:00 da imtihon avtomatik topshiriladi; tugashiga 5 daqiqa va 1 daqiqa qolganda ogohlantirish chiqadi. |
| 339 | `mock.ruleNav` | Вопросы можно листать в любом порядке, менять ответ и отмечать, чтобы вернуться к ним. Клавиши: 1–4 — вариант ответа, ← и → — предыдущий и следующий вопрос. | Savollarni istalgan tartibda varaqlash, javobni oʻzgartirish va keyin qaytish uchun belgilab qoʻyish mumkin. Tugmalar: 1–4 — javob varianti, ← va → — oldingi va keyingi savol. |
| 340 | `mock.ruleFocus` | Во время экзамена скрыты меню, поиск и подвал сайта, страница открывается во весь экран (где браузер это позволяет). Выделять, копировать и печатать текст нельзя. | Imtihon vaqtida sayt menyusi, qidiruv va pastki qismi yashiriladi, sahifa toʻliq ekranda ochiladi (brauzer imkon bergan joyda). Matnni belgilash, nusxalash va chop etish mumkin emas. |
| 341 | `mock.ruleExit` | Выход из окна экзамена — другая вкладка или приложение, сворачивание, выход из полноэкранного режима — засчитывается. Число выходов видно в результате и преподавателю. | Imtihon oynasidan chiqish — boshqa varaq yoki ilovaga oʻtish, oynani yigʻish, toʻliq ekran rejimidan chiqish — hisobga olinadi. Chiqishlar soni natijada va oʻqituvchiga koʻrinadi. |
| 342 | `mock.ruleExitMax` | Выйти из окна можно не больше {n} раза: при следующем выходе экзамен сдаётся автоматически. | Oynadan koʻpi bilan {n} marta chiqish mumkin: keyingi chiqishda imtihon avtomatik topshiriladi. |
| 343 | `mock.ruleReload` | Если страница случайно закроется или перезагрузится, откройте её снова: экзамен продолжится с того же места. Время при этом не останавливается, а закрытие страницы считается выходом из окна. | Sahifa tasodifan yopilsa yoki qayta yuklansa, uni yana oching: imtihon oʻsha joydan davom etadi. Vaqt toʻxtamaydi, sahifani yopish esa oynadan chiqish hisoblanadi. |
| 344 | `mock.ruleHonest` | Честно о пределах: браузер не может полностью запретить другую вкладку, второй телефон или ИИ. Эти правила сдерживают и ведут учёт, но это не наблюдение за экзаменом. | Cheklovlar haqida rostini aytsak: brauzer boshqa varaqni, ikkinchi telefonni yoki sunʼiy intellektni toʻliq taqiqlay olmaydi. Bu qoidalar tiyib turadi va hisob yuritadi, lekin bu imtihonni kuzatish emas. |
| 345 | `mock.whoGuest` | Вы проходите как гость: результат сохранится только на этом устройстве. | Siz mehmon sifatida topshiryapsiz: natija faqat shu qurilmada saqlanadi. |
| 346 | `mock.start` | Начать экзамен | Imtihonni boshlash |
| 347 | `mock.resumeH` | Экзамен идёт | Imtihon davom etyapti |
| 348 | `mock.resumeText` | Осталось времени: {t}. Время не останавливается. | Qolgan vaqt: {t}. Vaqt toʻxtamaydi. |
| 349 | `mock.resume` | Продолжить экзамен | Imtihonni davom ettirish |
| 350 | `mock.timeLeft` | Осталось времени | Qolgan vaqt |
| 351 | `mock.qOf` | Вопрос {i} из {n} | Savol {i}/{n} |
| 352 | `mock.answered` | Отвечено: {a} из {n} | Javob berildi: {a}/{n} |
| 353 | `mock.prev` | Назад | Orqaga |
| 354 | `mock.next` | Далее | Keyingi |
| 355 | `mock.mark` | Отметить | Belgilash |
| 356 | `mock.finish` | Завершить | Yakunlash |
| 357 | `mock.options` | Варианты ответа | Javob variantlari |
| 358 | `mock.palette` | Все вопросы | Barcha savollar |
| 359 | `mock.legendAnswered` | есть ответ | javob bor |
| 360 | `mock.legendEmpty` | без ответа | javobsiz |
| 361 | `mock.legendMarked` | отмечен | belgilangan |
| 362 | `mock.qState` | Вопрос {n}: {s} | {n}-savol: {s} |
| 363 | `mock.warn5` | Осталось 5 минут. | 5 daqiqa qoldi. |
| 364 | `mock.warn1` | Осталась 1 минута. | 1 daqiqa qoldi. |
| 365 | `mock.confirmH` | Завершить экзамен? | Imtihonni yakunlaysizmi? |
| 366 | `mock.confirmEmpty` | Без ответа: {n} вопроса. | Javobsiz savollar: {n} ta. |
| 367 | `mock.confirmAll` | Ответы есть на все вопросы. | Barcha savollarga javob berilgan. |
| 368 | `mock.confirmNote` | После сдачи ответы изменить нельзя. | Topshirgandan keyin javoblarni oʻzgartirib boʻlmaydi. |
| 369 | `mock.confirmYes` | Сдать экзамен | Imtihonni topshirish |
| 370 | `mock.confirmNo` | Вернуться к вопросам | Savollarga qaytish |
| 371 | `mock.exitH` | Вы вышли из окна экзамена | Siz imtihon oynasidan chiqdingiz |
| 372 | `mock.exitText` | Выходов из окна: {n}. Это записывается в результат и видно преподавателю. | Oynadan chiqishlar: {n}. Bu natijaga yoziladi va oʻqituvchiga koʻrinadi. |
| 373 | `mock.exitLimit` | Предел — {max}. При превышении экзамен сдаётся автоматически. | Chegara — {max}. Undan oshsa, imtihon avtomatik topshiriladi. |
| 374 | `mock.exitBack` | Вернуться к экзамену | Imtihonga qaytish |
| 375 | `mock.noPrint` | Печать во время экзамена недоступна. | Imtihon vaqtida chop etish mumkin emas. |
| 376 | `mock.resultH` | Результат | Natija |
| 377 | `mock.doneTime` | Время вышло — экзамен сдан автоматически. | Vaqt tugadi — imtihon avtomatik topshirildi. |
| 378 | `mock.doneExits` | Слишком много выходов из окна — экзамен сдан автоматически. | Oynadan juda koʻp chiqildi — imtihon avtomatik topshirildi. |
| 379 | `mock.sumAnswered` | Отвечено | Javob berilgan |
| 380 | `mock.sumCorrect` | Верных ответов | Toʻgʻri javoblar |
| 381 | `mock.sumTime` | Затрачено времени | Sarflangan vaqt |
| 382 | `mock.sumExits` | Выходов из окна | Oynadan chiqishlar |
| 383 | `mock.ofN` | {a} из {n} | {a}/{n} |
| 384 | `mock.tableH` | Ответы | Javoblar |
| 385 | `mock.cols.n` | № | № |
| 386 | `mock.cols.q` | Вопрос | Savol |
| 387 | `mock.cols.yours` | Ваш ответ | Javobingiz |
| 388 | `mock.cols.right` | Правильный ответ | Toʻgʻri javob |
| 389 | `mock.cols.topic` | Тема | Mavzu |
| 390 | `mock.noAnswer` | нет ответа | javob yoʻq |
| 391 | `mock.isOk` | верно | toʻgʻri |
| 392 | `mock.isBad` | неверно | notoʻgʻri |
| 393 | `mock.topic` | тема {n} | {n}-mavzu |
| 394 | `mock.topicsH` | По темам | Mavzular boʻyicha |
| 395 | `mock.topicCols.topic` | Тема | Mavzu |
| 396 | `mock.topicCols.n` | Вопросов | Savollar |
| 397 | `mock.topicCols.ok` | Верных | Toʻgʻri |
| 398 | `mock.detailH` | Все вопросы | Barcha savollar |
| 399 | `mock.yourMark` | ваш ответ | javobingiz |
| 400 | `mock.rightMark` | правильный ответ | toʻgʻri javob |
| 401 | `mock.print` | Печать / PDF | Chop etish / PDF |
| 402 | `mock.again` | Новый экзамен | Yangi imtihon |
| 403 | `mock.newConfirm` | Начать новый экзамен? Разбор этого экзамена исчезнет с экрана (если вы вошли, он сохранён в «Моём прогрессе»). | Yangi imtihon boshlansinmi? Bu imtihon tahlili ekrandan yoʻqoladi (agar kirgan boʻlsangiz, u «Mening natijalarim»da saqlangan). |
| 404 | `mock.toList` | К списку экзаменов | Imtihonlar roʻyxatiga |
| 405 | `mock.printDate` | Дата: {d} | Sana: {d} |
| 406 | `mock.guestSaved` | Результат сохранён только на этом устройстве: вы не вошли. | Natija faqat shu qurilmada saqlandi: siz kirmagansiz. |
| 407 | `mock.noscript` | Для экзамена нужен включённый JavaScript. | Imtihon uchun JavaScript yoqilgan boʻlishi kerak. |

## Табло для проектора

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 408 | `board.title` | Табло | Tablo |
| 409 | `board.classCode` | Код класса | Sinf kodi |
| 410 | `board.show` | Показать | Koʻrsatish |
| 411 | `board.hours` | за последние {n} ч. | oxirgi {n} soatda |
| 412 | `board.empty` | Пока нет результатов. Табло обновляется само. | Hozircha natijalar yoʻq. Tablo oʻzi yangilanadi. |
| 413 | `board.noClass` | Класс с таким кодом не найден. | Bunday kodli sinf topilmadi. |
| 414 | `board.offline` | Нет связи — пробую снова… | Aloqa yoʻq — qayta urinilmoqda… |
| 415 | `board.updated` | обновлено {t} | yangilandi: {t} |

## Страница-переадресация

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 416 | `moved.title` | Страница переехала | Sahifa koʻchirildi |
| 417 | `moved.text` | Эта страница теперь находится по новому адресу: | Bu sahifa endi yangi manzilda: |

## Спряжение глаголов

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 418 | `conj.title` | Спряжение глаголов | Feʼllar tuslanishi |
| 419 | `conj.description` | Таблицы спряжения арабских глаголов: прошедшее и настоящее-будущее время, наклонения, повелительная форма, страдательный залог. С огласовками. | Arab feʼllarining tuslanish jadvallari: oʻtgan va hozirgi-kelasi zamon, mayllar, buyruq shakli, majhul nisbat. Harakatlari bilan. |
| 420 | `conj.lead` | Таблицы спряжения {n} употребительных глаголов I породы — с огласовками, по всем 13 лицам. Любой другой глагол можно проспрягать ниже. | Keng qoʻllaniladigan {n} ta I bob feʼlining tuslanish jadvallari — harakatlari bilan, barcha 13 shaxs boʻyicha. Boshqa istalgan feʼlni quyida tuslash mumkin. |
| 421 | `conj.count` | {n} глагола | {n} ta feʼl |
| 422 | `conj.searchLabel` | Найти глагол | Feʼlni topish |
| 423 | `conj.searchPh` | например: писать, كتب, يكتب | masalan: كتب, يكتب |
| 424 | `conj.found` | Найдено: {n} | Topildi: {n} |
| 425 | `conj.notFound` | Такого глагола в списке нет. Попробуйте режим «Любой глагол» ниже. | Roʻyxatda bunday feʼl yoʻq. Quyidagi «Istalgan feʼl» rejimini sinab koʻring. |
| 426 | `conj.allTypes` | Все | Hammasi |
| 427 | `conj.types.sound` | правильные | salim |
| 428 | `conj.types.hamzated` | хамзованные | mahmuz |
| 429 | `conj.types.assimilated` | подобные правильным | misol |
| 430 | `conj.types.hollow` | пустые | ajvaf |
| 431 | `conj.types.defective` | недостаточные | noqis |
| 432 | `conj.types.doubled` | удвоенные | muzoaf |
| 433 | `conj.types.lafif` | дважды слабые | lafif |
| 434 | `conj.typesOne.sound` | правильный | salim |
| 435 | `conj.typesOne.hamzated` | хамзованный | mahmuz |
| 436 | `conj.typesOne.assimilated` | подобный правильному | misol |
| 437 | `conj.typesOne.hollow` | пустой | ajvaf |
| 438 | `conj.typesOne.defective` | недостаточный | noqis |
| 439 | `conj.typesOne.doubled` | удвоенный | muzoaf |
| 440 | `conj.typesOne.lafif` | дважды слабый | lafif |
| 441 | `conj.bab.فتحة` | фатха | fatha |
| 442 | `conj.bab.ضمة` | дамма | zamma |
| 443 | `conj.bab.كسرة` | кясра | kasra |
| 444 | `conj.babLabel` | Огласовка в настоящем-будущем | Hozirgi-kelasi zamondagi harakat |
| 445 | `conj.root` | Корень | Oʻzak |
| 446 | `conj.type` | Тип | Turi |
| 447 | `conj.form1` | I порода | I bob |
| 448 | `conj.transitive` | переходный | oʻtimli |
| 449 | `conj.intransitive` | непереходный | oʻtimsiz |
| 450 | `conj.print` | Печать | Chop etish |
| 451 | `conj.allVerbs` | Все глаголы | Barcha feʼllar |
| 452 | `conj.prev` | Предыдущий | Oldingi |
| 453 | `conj.next` | Следующий | Keyingi |
| 454 | `conj.auto` | Таблица построена автоматически (Qutrub). | Jadval avtomatik tuzilgan (Qutrub). |
| 455 | `conj.unchecked` | Формы ещё не проверены преподавателем. | Shakllar hali oʻqituvchi tomonidan tekshirilmagan. |
| 456 | `conj.checked` | Формы проверены преподавателем. | Shakllar oʻqituvchi tomonidan tekshirilgan. |
| 457 | `conj.doubtTitle` | Для преподавателя: что проверить | Oʻqituvchi uchun: nimani tekshirish kerak |
| 458 | `conj.report` | Заметили ошибку? Напишите нам: | Xato koʻrdingizmi? Bizga yozing: |
| 459 | `conj.pageTitle` | {verb} – {present}: спряжение глаголов | {verb} – {present}: feʼl tuslanishi |
| 460 | `conj.pageDesc` | Спряжение глагола {verb} ({present}){gloss}: прошедшее и настоящее-будущее время, наклонения, повелительная форма, страдательный залог. Все 13 лиц, с огласовками. | {verb} ({present}){gloss} feʼlining tuslanishi: oʻtgan va hozirgi-kelasi zamon, mayllar, buyruq shakli, majhul nisbat. Barcha 13 shaxs, harakatlari bilan. |
| 461 | `conj.active` | Действительный залог | Maʼlum nisbat |
| 462 | `conj.passive` | Страдательный залог | Majhul nisbat |
| 463 | `conj.person` | Лицо | Shaxs |
| 464 | `conj.past` | Прошедшее время | Oʻtgan zamon |
| 465 | `conj.present` | Настоящее-будущее время | Hozirgi-kelasi zamon |
| 466 | `conj.moods.present` | изъявительное | marfuʼ |
| 467 | `conj.moods.subjunctive` | сослагательное | mansub |
| 468 | `conj.moods.jussive` | повелительное (усечённое) | majzum |
| 469 | `conj.moodsLead` | Наклонения настоящего-будущего времени | Hozirgi-kelasi zamon mayllari |
| 470 | `conj.short.past` | Прош. | Oʻtgan |
| 471 | `conj.short.present` | Изъяв. | Marfuʼ |
| 472 | `conj.short.subjunctive` | Сослаг. | Mansub |
| 473 | `conj.short.jussive` | Усеч. | Majzum |
| 474 | `conj.short.passive_past` | Прош. | Oʻtgan |
| 475 | `conj.short.passive_present` | Наст.-буд. | Hoz.-kel. |
| 476 | `conj.showCol` | Показать колонку | Ustunni koʻrsatish |
| 477 | `conj.imperative` | Повелительная форма | Buyruq shakli |
| 478 | `conj.impersonal` | Непереходный глагол: в страдательном залоге только безличная форма (3-е лицо ед. ч. м. р., обычно с предлогом): | Oʻtimsiz feʼl: majhul nisbatda faqat shaxssiz shakl bor (III shaxs, birlik, muzakkar; odatda jar harfi bilan): |
| 479 | `conj.noForm` | нет формы | shakl yoʻq |
| 480 | `conj.persons` | я · ты м. · ты ж. · он · она · вы двое · они двое м. · они двое ж. · мы · вы м. · вы ж. · они м. · они ж. | men · sen (muz.) · sen (muan.) · u (muz.) · u (muan.) · siz ikkovingiz · ular ikkovi (muz.) · ular ikkovi (muan.) · biz · sizlar (muz.) · sizlar (muan.) · ular (muz.) · ular (muan.) |
| 481 | `conj.any` | Любой глагол | Istalgan feʼl |
| 482 | `conj.anyLead` | Проспрягать глагол, которого нет в списке: Qutrub запускается прямо в браузере. | Roʻyxatda yoʻq feʼlni tuslash: Qutrub toʻgʻridan-toʻgʻri brauzerda ishlaydi. |
| 483 | `conj.anyLoad` | Загрузить движок спряжения | Tuslash dasturini yuklash |
| 484 | `conj.anySize` | Загрузка около 7 МБ (Pyodide с cdn.jsdelivr.net и пакеты Qutrub с pypi.org), один раз — потом из кэша браузера. | Taxminan 7 MB yuklanadi (Pyodide — cdn.jsdelivr.net saytidan, Qutrub paketlari — pypi.org saytidan), bir marta — keyin brauzer keshidan olinadi. |
| 485 | `conj.anyLoading` | Загружаю Python и Qutrub… | Python va Qutrub yuklanmoqda… |
| 486 | `conj.anySteps` | Загружаю Python (Pyodide)… · Ставлю пакеты Qutrub… · Готово. | Python (Pyodide) yuklanmoqda… · Qutrub paketlari oʻrnatilmoqda… · Tayyor. |
| 487 | `conj.anyFail` | Не удалось загрузить движок. Проверьте интернет и попробуйте ещё раз. | Dasturni yuklab boʻlmadi. Internetni tekshirib, qaytadan urinib koʻring. |
| 488 | `conj.anyVerb` | Глагол в прошедшем времени, 3-е лицо ед. ч. м. р., с огласовками | Oʻtgan zamondagi feʼl (III shaxs, birlik, muzakkar), harakatlari bilan |
| 489 | `conj.anyVerbPh` | например: نَصَرَ | masalan: نَصَرَ |
| 490 | `conj.anyBab` | Огласовка второго корневого в настоящем-будущем (для глаголов I породы) | Hozirgi-kelasi zamonda ikkinchi oʻzak harfining harakati (I bob feʼllari uchun) |
| 491 | `conj.transBoth` | переходный и непереходный | oʻtimli va oʻtimsiz |
| 492 | `conj.anyTrans` | Переходность | Oʻtimlilik |
| 493 | `conj.anyGo` | Проспрягать | Tuslash |
| 494 | `conj.anyHint` | Глаголы II–X пород (например, عَلَّمَ، اِسْتَخْرَجَ) тоже можно; огласовка для них не важна. | II–X bob feʼllarini ham (masalan, عَلَّمَ، اِسْتَخْرَجَ) tuslash mumkin; ular uchun harakat muhim emas. |
| 495 | `conj.anyDict` | В словаре Qutrub есть: | Qutrub lugʻatida bor: |
| 496 | `conj.anyNoDict` | В словаре Qutrub такого глагола I породы нет — проверьте огласовку. | Qutrub lugʻatida bunday I bob feʼli yoʻq — harakatlarni tekshiring. |
| 497 | `conj.anyBad` | Qutrub не смог проспрягать этот глагол. Проверьте, что он в прошедшем времени (3-е л. ед. ч. м. р.) и с огласовками. | Qutrub bu feʼlni tuslay olmadi. Feʼl oʻtgan zamonda (III shaxs, birlik, muzakkar) va harakatlari bilan yozilganini tekshiring. |
| 498 | `conj.anyNeedAr` | Введите глагол арабскими буквами. | Feʼlni arab harflarida kiriting. |
| 499 | `conj.anyNeedBab` | Выберите огласовку настоящего-будущего времени. | Hozirgi-kelasi zamon harakatini tanlang. |
| 500 | `conj.anyNeedVowels` | Поставьте огласовки: у трёхбуквенного глагола они нужны (например, نَصَرَ, а не نصر). | Harakatlarni qoʻying: uch harfli feʼlda ular kerak (masalan, نَصَرَ, نصر emas). |
| 501 | `conj.anyNote` | Результат не проверен преподавателем. Для глаголов из списка выше лучше открыть их страницу. | Natija oʻqituvchi tomonidan tekshirilmagan. Yuqoridagi roʻyxatdagi feʼllar uchun ularning sahifasini ochgan maʼqul. |
| 502 | `conj.inList` | Этот глагол есть в списке: | Bu feʼl roʻyxatda bor: |
| 503 | `conj.creditQutrub` | Спряжение: Qutrub © Taha Zerrouki, GPL | Tuslash: Qutrub © Taha Zerrouki, GPL |
| 504 | `conj.creditArramooz` | Огласовка настоящего времени и переходность: словарь Arramooz © Taha Zerrouki, GPL | Hozirgi zamon harakati va oʻtimlilik: Arramooz lugʻati © Taha Zerrouki, GPL |
| 505 | `conj.creditCode` | исходный код | manba kodi |
| 506 | `conj.creditPyodide` | Python в браузере: Pyodide (MPL-2.0) | Brauzerda Python: Pyodide (MPL-2.0) |
| 507 | `conj.homeLabel` | Спряжение глагола | Feʼl tuslanishi |
| 508 | `conj.homePh` | введите глагол: كتب или «писать» | feʼlni kiriting: كتب |
| 509 | `conj.homeGo` | Показать | Koʻrsatish |
| 510 | `conj.dictLink` | спряжение | tuslanish |

## Панель учителя

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 511 | `teacher.title` | Панель учителя | Oʻqituvchi paneli |
| 512 | `teacher.logout` | Выйти | Chiqish |
| 513 | `teacher.classLabel` | Класс | Sinf |
| 514 | `teacher.newClassBtn` | + Новый класс | + Yangi sinf |
| 515 | `teacher.newClass` | Новый класс | Yangi sinf |
| 516 | `teacher.ncName` | Название | Nomi |
| 517 | `teacher.ncNamePh` | 2 курс ТГУВ, группа 1 | TDShU 2-kurs, 1-guruh |
| 518 | `teacher.ncYear` | Учебный год | Oʻquv yili |
| 519 | `teacher.ncYearPh` | 2026–2027 | 2026–2027 |
| 520 | `teacher.ncCount` | Сколько учеников | Oʻquvchilar soni |
| 521 | `teacher.ncNote` | Ученикам будут выданы коды 01, 02, … и случайные ПИН. ПИН показываются &lt;b&gt;один раз&lt;/b&gt; — сразу распечатайте лист с ПИН. | Oʻquvchilarga 01, 02, … kodlari va tasodifiy PIN beriladi. PIN &lt;b&gt;bir marta&lt;/b&gt; koʻrsatiladi — PIN varaqasini darhol chop eting. |
| 522 | `teacher.ncCreate` | Создать класс | Sinf yaratish |
| 523 | `teacher.tabs.stats` | Статистика | Statistika |
| 524 | `teacher.tabs.quizzes` | Викторины | Viktorinalar |
| 525 | `teacher.tabs.people` | Ученики и ПИН | Oʻquvchilar va PIN |
| 526 | `teacher.tabs.admin` | Администратор | Administrator |
| 527 | `teacher.period` | Период | Davr |
| 528 | `teacher.periods.d7` | Последние 7 дней | Oxirgi 7 kun |
| 529 | `teacher.periods.d30` | Последние 30 дней | Oxirgi 30 kun |
| 530 | `teacher.periods.sem` | С 1 сентября | 1-sentabrdan |
| 531 | `teacher.periods.all` | Всё время | Butun vaqt |
| 532 | `teacher.reload` | Обновить | Yangilash |
| 533 | `teacher.csv` | Скачать таблицу (CSV) | Jadvalni yuklab olish (CSV) |
| 534 | `teacher.print` | Печать | Chop etish |
| 535 | `teacher.pickClass` | Выберите класс. | Sinfni tanlang. |
| 536 | `teacher.quiz` | Викторина | Viktorina |
| 537 | `teacher.boardLink` | Табло для проектора ↗ | Proyektor uchun tablo ↗ |
| 538 | `teacher.allAnswersCsv` | Все ответы (CSV) | Barcha javoblar (CSV) |
| 539 | `teacher.quizNote` | Период — тот же, что во вкладке «Статистика». Табло показывает только псевдонимы и лучший результат каждого за 3 часа; откройте его на компьютере у проектора. | Davr «Statistika» boʻlimidagi bilan bir xil. Tabloda faqat taxalluslar va har kimning 3 soatdagi eng yaxshi natijasi koʻrsatiladi; uni proyektorga ulangan kompyuterda oching. |
| 540 | `teacher.addN` | Сколько добавить | Nechta qoʻshish |
| 541 | `teacher.addBtn` | Добавить учеников | Oʻquvchi qoʻshish |
| 542 | `teacher.resetSel` | Новый ПИН отмеченным | Belgilanganlarga yangi PIN |
| 543 | `teacher.namesBtn` | Настоящие имена… | Haqiqiy ismlar… |
| 544 | `teacher.namesNote` | Настоящие имена хранятся только в этом браузере, не на сервере. Чтобы видеть их на другом компьютере или в другом браузере, сохраните их в файл и загрузите там. | Haqiqiy ismlar serverda emas, faqat shu brauzerda saqlanadi. Ularni boshqa kompyuter yoki brauzerda koʻrish uchun faylga saqlang va u yerda yuklang. |
| 545 | `teacher.expBtn` | Сохранить имена в файл | Ismlarni faylga saqlash |
| 546 | `teacher.impBtn` | Загрузить имена из файла | Ismlarni fayldan yuklash |
| 547 | `teacher.expNone` | В этом браузере пока нет сохранённых имён. | Bu brauzerda hali saqlangan ismlar yoʻq. |
| 548 | `teacher.impReadFail` | Не удалось прочитать файл. Нужен файл, сохранённый кнопкой «Сохранить имена в файл». | Faylni oʻqib boʻlmadi. «Ismlarni faylga saqlash» tugmasi bilan saqlangan fayl kerak. |
| 549 | `teacher.impNoNames` | В файле нет имён учеников. | Faylda oʻquvchilar ismlari yoʻq. |
| 550 | `teacher.impConfirm` | Загрузить имена: классов — {c}, учеников — {n}? | Ismlar yuklansinmi: sinflar — {c}, oʻquvchilar — {n}? |
| 551 | `teacher.impClash` | Внимание: для классов ({n}) в этом браузере уже есть другие имена. Они будут заменены именами из файла. | Diqqat: {n} ta sinf uchun bu brauzerda boshqa ismlar bor. Ular fayldagi ismlar bilan almashtiriladi. |
| 552 | `teacher.impStoreFail` | Браузер не дал сохранить данные. | Brauzer maʼlumotlarni saqlashga ruxsat bermadi. |
| 553 | `teacher.impDone` | Готово: имена загружены. | Tayyor: ismlar yuklandi. |
| 554 | `teacher.namesTitle` | Настоящие имена (только на этом компьютере) | Haqiqiy ismlar (faqat shu kompyuterda) |
| 555 | `teacher.namesHelp` | По одной строке: код; имя и фамилия. Например: &lt;code&gt;07; Азиза Каримова&lt;/code&gt; | Har bir qatorda: kod; ism va familiya. Masalan: &lt;code&gt;07; Aziza Karimova&lt;/code&gt; |
| 556 | `teacher.save` | Сохранить | Saqlash |
| 557 | `teacher.roleTitle` | Сделать пользователя учителем | Foydalanuvchini oʻqituvchi qilish |
| 558 | `teacher.roleNote` | Пользователь сначала должен быть создан в Supabase → Authentication → Users. | Avval foydalanuvchi Supabase → Authentication → Users boʻlimida yaratilishi kerak. |
| 559 | `teacher.email` | Email | Email |
| 560 | `teacher.role` | Роль | Rol |
| 561 | `teacher.roles.teacher` | учитель | oʻqituvchi |
| 562 | `teacher.roles.user` | обычный пользователь | oddiy foydalanuvchi |
| 563 | `teacher.roles.admin` | администратор | administrator |
| 564 | `teacher.close` | Закрыть | Yopish |
| 565 | `teacher.pinsTitle` | ПИН учеников | Oʻquvchilarning PIN kodlari |
| 566 | `teacher.pinsWarn` | &lt;b&gt;Распечатайте или перепишите сейчас:&lt;/b&gt; после закрытия окна ПИН больше не будет видно (в базе хранится только зашифрованный вариант). Если потеряете — выдайте новый ПИН. | &lt;b&gt;Hozir chop eting yoki koʻchirib oling:&lt;/b&gt; oyna yopilgach PIN boshqa koʻrinmaydi (bazada faqat shifrlangan varianti saqlanadi). Yoʻqotsangiz — yangi PIN bering. |
| 567 | `teacher.pinsPrint` | Печать листа с ПИН | PIN varaqasini chop etish |
| 568 | `teacher.gateLogin` | Войдите по email учителя. | Oʻqituvchi emaili orqali kiring. |
| 569 | `teacher.login` | Войти | Kirish |
| 570 | `teacher.noRights` | У аккаунта {email} нет прав учителя. Обратитесь к администратору сайта. | {email} hisobida oʻqituvchi huquqlari yoʻq. Sayt administratoriga murojaat qiling. |
| 571 | `teacher.stale` | Вход устарел или нет связи. | Kirish muddati tugagan yoki aloqa yoʻq. |
| 572 | `teacher.loginAgain` | Войти снова | Qaytadan kirish |
| 573 | `teacher.archived` |  (архив) |  (arxiv) |
| 574 | `teacher.noClasses` | — классов пока нет — | — hozircha sinflar yoʻq — |
| 575 | `teacher.createFail` | Не удалось создать класс | Sinf yaratib boʻlmadi |
| 576 | `teacher.joinInfo` | Код класса для учеников: &lt;b class="join"&gt;{join}&lt;/b&gt; · вход: &lt;a href="{url}"&gt;{url}&lt;/a&gt; | Oʻquvchilar uchun sinf kodi: &lt;b class="join"&gt;{join}&lt;/b&gt; · kirish: &lt;a href="{url}"&gt;{url}&lt;/a&gt; |
| 577 | `teacher.th.all` | Отметить всех | Hammasini belgilash |
| 578 | `teacher.th.code` | Код | Kod |
| 579 | `teacher.th.nameLocal` | Имя (только у вас) | Ism (faqat sizda) |
| 580 | `teacher.th.nick` | Псевдоним (видят другие) | Taxallus (boshqalar koʻradi) |
| 581 | `teacher.th.sex` | Пол | Jins |
| 582 | `teacher.th.active` | Активен | Faol |
| 583 | `teacher.th.name` | Имя | Ism |
| 584 | `teacher.th.pin` | ПИН | PIN |
| 585 | `teacher.markOne` | Отметить {code} | Belgilash: {code} |
| 586 | `teacher.nickOf` | Псевдоним {code} | Taxallus: {code} |
| 587 | `teacher.sexOf` | Пол {code} | Jins: {code} |
| 588 | `teacher.activeOf` | Активен {code} | Faol: {code} |
| 589 | `teacher.sex.m` | м | yigit |
| 590 | `teacher.sex.f` | ж | qiz |
| 591 | `teacher.saved` | Сохранено ✓ | Saqlandi ✓ |
| 592 | `teacher.error` | Ошибка | Xato |
| 593 | `teacher.markFirst` | Отметьте учеников галочкой. | Oʻquvchilarni belgilang. |
| 594 | `teacher.resetConfirm` | Выдать новый ПИН {n} ученикам? Старые ПИН перестанут работать. | {n} ta oʻquvchiga yangi PIN berilsinmi? Eski PIN kodlar ishlamay qoladi. |
| 595 | `teacher.strip.classCode` | Код класса | Sinf kodi |
| 596 | `teacher.strip.myCode` | Мой код | Mening kodim |
| 597 | `teacher.strip.pin` | ПИН | PIN |
| 598 | `teacher.closePinsConfirm` | Вы распечатали или записали ПИН? После закрытия их не будет видно. | PIN kodlarni chop etdingizmi yoki yozib oldingizmi? Oyna yopilgach ular koʻrinmaydi. |
| 599 | `teacher.printTitle` | ПИН учеников — {name} | Oʻquvchilarning PIN kodlari — {name} |
| 600 | `teacher.printHint` | Если печать не открылась сама — нажмите Ctrl+P (на телефоне: «Поделиться» → «Печать» или «Сохранить в Файлы»). | Chop etish oʻzi ochilmasa — Ctrl+P ni bosing (telefonda: «Ulashish» → «Chop etish» yoki «Fayllarga saqlash»). |
| 601 | `teacher.popupBlocked` | Браузер заблокировал новое окно. Разрешите всплывающие окна для этого сайта и нажмите кнопку ещё раз. | Brauzer yangi oynani blokladi. Bu sayt uchun qalqib chiquvchi oynalarga ruxsat bering va tugmani yana bosing. |
| 602 | `teacher.createClass` | Создайте класс. | Sinf yarating. |
| 603 | `teacher.reportFail` | Не удалось загрузить отчёт. Проверьте интернет. | Hisobotni yuklab boʻlmadi. Internetni tekshiring. |
| 604 | `teacher.cols.name` | Имя | Ism |
| 605 | `teacher.cols.sex` | Пол | Jins |
| 606 | `teacher.cols.sessions` | Входов | Kirishlar |
| 607 | `teacher.cols.minutes` | Минут | Daqiqa |
| 608 | `teacher.cols.days` | Дней | Kunlar |
| 609 | `teacher.cols.known` | Знает слов | Biladigan soʻzlari |
| 610 | `teacher.cols.answers` | Ответов | Javoblar |
| 611 | `teacher.cols.acc` | Верно % | Toʻgʻri % |
| 612 | `teacher.cols.bad` | Ошибок | Xatolar |
| 613 | `teacher.cols.ct` | Тесты % | Testlar % |
| 614 | `teacher.cols.qz` | Викторины % | Viktorinalar % |
| 615 | `teacher.cols.qn` | Попыток викторин | Viktorina urinishlari |
| 616 | `teacher.cols.last` | Последний вход | Oxirgi kirish |
| 617 | `teacher.colTitle` | {l}: {v} мин. | {l}: {v} daq. |
| 618 | `teacher.noData` | пока нет данных | hozircha maʼlumot yoʻq |
| 619 | `teacher.units.min` | мин. | daq. |
| 620 | `teacher.units.words` | сл. | soʻz |
| 621 | `teacher.units.days` | дн. | kun |
| 622 | `teacher.units.times` | раз | marta |
| 623 | `teacher.units.errPct` | % ошибок | % xato |
| 624 | `teacher.units.people` | чел. | kishi |
| 625 | `teacher.noms.time` | ⏱ Больше всех времени | ⏱ Eng koʻp vaqt sarflagan |
| 626 | `teacher.noms.words` | 📚 Выучил больше слов | 📚 Eng koʻp soʻz oʻrgangan |
| 627 | `teacher.noms.acc` | 🎯 Самый точный (от 50 ответов) | 🎯 Eng aniq (50 ta javobdan) |
| 628 | `teacher.noms.days` | 📅 Больше всех дней занятий | 📅 Eng koʻp kun shugʻullangan |
| 629 | `teacher.noms.sessions` | 🔁 Чаще всех заходил | 🔁 Eng koʻp kirgan |
| 630 | `teacher.noms.ct` | 🧪 Лучший в тестах по словам | 🧪 Soʻzlar testlarida eng yaxshi |
| 631 | `teacher.noms.qz` | 🏆 Лучший в викторинах (средний %) | 🏆 Viktorinalarda eng yaxshi (oʻrtacha %) |
| 632 | `teacher.noms.help` | ⚠ Нужна помощь: низкая точность | ⚠ Yordam kerak: aniqlik past |
| 633 | `teacher.noms.idle` | 💤 Не занимались | 💤 Shugʻullanmaganlar |
| 634 | `teacher.allActive` | все занимались | hamma shugʻullangan |
| 635 | `teacher.kpi.active` | занимались | shugʻullangan |
| 636 | `teacher.kpi.minutes` | минут всего | jami daqiqa |
| 637 | `teacher.kpi.perLearner` | минут на ученика | bir oʻquvchiga daqiqa |
| 638 | `teacher.kpi.answers` | ответов | javob |
| 639 | `teacher.kpi.correct` | верных ответов | toʻgʻri javoblar |
| 640 | `teacher.kpi.sessions` | входов | kirish |
| 641 | `teacher.ofN` | {a} из {b} | {a}/{b} |
| 642 | `teacher.nominations` | Номинации | Nominatsiyalar |
| 643 | `teacher.nomsNote` | «Нужна помощь» и «Не занимались» видите только вы. Ученикам показываются только положительные номинации. | «Yordam kerak» va «Shugʻullanmaganlar»ni faqat siz koʻrasiz. Oʻquvchilarga faqat ijobiy nominatsiyalar koʻrsatiladi. |
| 644 | `teacher.learners` | Ученики | Oʻquvchilar |
| 645 | `teacher.learnersNote` | Нажмите на заголовок столбца, чтобы отсортировать, или на строку — чтобы открыть подробности. | Saralash uchun ustun sarlavhasini, batafsil maʼlumot uchun qatorni bosing. |
| 646 | `teacher.hardWords` | Трудные слова класса | Sinf uchun qiyin soʻzlar |
| 647 | `teacher.themes` | Темы: доля ошибок | Mavzular: xatolar ulushi |
| 648 | `teacher.when` | Когда занимаются | Qachon shugʻullanishadi |
| 649 | `teacher.byWeekday` | По дням недели, минуты | Hafta kunlari boʻyicha, daqiqa |
| 650 | `teacher.weekdays` | пн · вт · ср · чт · пт · сб · вс | du · se · ch · pa · ju · sh · ya |
| 651 | `teacher.byHour` | По часам, минуты | Soatlar boʻyicha, daqiqa |
| 652 | `teacher.last30` | Последние 30 дней, минуты | Oxirgi 30 kun, daqiqa |
| 653 | `teacher.sexTitle` | Юноши и девушки | Yigitlar va qizlar |
| 654 | `teacher.sexCols.group` | Группа | Guruh |
| 655 | `teacher.sexCols.n` | Чел. | Kishi |
| 656 | `teacher.sexCols.minutes` | Минут | Daqiqa |
| 657 | `teacher.sexCols.known` | Знает слов | Biladigan soʻzlari |
| 658 | `teacher.sexCols.acc` | Точность % | Aniqlik % |
| 659 | `teacher.sexCols.ct` | Тесты % | Testlar % |
| 660 | `teacher.boys` | Юноши | Yigitlar |
| 661 | `teacher.girls` | Девушки | Qizlar |
| 662 | `teacher.sexMissing` | Не у всех указан пол: заполните его во вкладке «Ученики и ПИН». | Hammaning jinsi koʻrsatilmagan: uni «Oʻquvchilar va PIN» boʻlimida toʻldiring. |
| 663 | `teacher.sexNote` | Группа небольшая (n = {n}), поэтому разница даже в 10–15% может быть случайной. Это описание группы, а не вывод о юношах и девушках. | Guruh kichik (n = {n}), shuning uchun hatto 10–15% farq ham tasodifiy boʻlishi mumkin. Bu guruhning tavsifi, yigitlar va qizlar haqidagi xulosa emas. |
| 664 | `teacher.reportAt` | Отчёт на {t}. Подробно о викторинах — во вкладке «Викторины». | Hisobot vaqti: {t}. Viktorinalar haqida batafsil — «Viktorinalar» boʻlimida. |
| 665 | `teacher.wcols.word` | Слово | Soʻz |
| 666 | `teacher.wcols.tr` | Перевод | Tarjima |
| 667 | `teacher.wcols.studs` | Ошиблись | Xato qilganlar |
| 668 | `teacher.wcols.pct` | Ошибок % | Xato % |
| 669 | `teacher.noErrors` | Пока ошибок нет. | Hozircha xatolar yoʻq. |
| 670 | `teacher.noDataYet` | Пока нет данных. | Hozircha maʼlumot yoʻq. |
| 671 | `teacher.detail.head` | {name} · код {code} | {name} · kod {code} |
| 672 | `teacher.detail.boy` | юноша ·  | yigit ·  |
| 673 | `teacher.detail.girl` | девушка ·  | qiz ·  |
| 674 | `teacher.detail.line` | псевдоним «{nick}» · входов: &lt;b&gt;{s}&lt;/b&gt; · минут: &lt;b&gt;{m}&lt;/b&gt; · дней: &lt;b&gt;{d}&lt;/b&gt; · ответов: &lt;b&gt;{a}&lt;/b&gt; (верно {acc}%) · последний вход: {last} | taxallus «{nick}» · kirishlar: &lt;b&gt;{s}&lt;/b&gt; · daqiqa: &lt;b&gt;{m}&lt;/b&gt; · kunlar: &lt;b&gt;{d}&lt;/b&gt; · javoblar: &lt;b&gt;{a}&lt;/b&gt; (toʻgʻri {acc}%) · oxirgi kirish: {last} |
| 675 | `teacher.detail.decks` | Слова по наборам | Toʻplamlar boʻyicha soʻzlar |
| 676 | `teacher.detail.deckCols.deck` | Набор | Toʻplam |
| 677 | `teacher.detail.deckCols.seen` | Видел | Koʻrgan |
| 678 | `teacher.detail.deckCols.learn` | Учит | Oʻrganmoqda |
| 679 | `teacher.detail.deckCols.good` | Знает | Biladi |
| 680 | `teacher.detail.deckCols.done` | Выучил | Oʻrgangan |
| 681 | `teacher.detail.tests` | Тесты по словам | Soʻzlar testlari |
| 682 | `teacher.detail.testsLine` | {n} · средний {avg}% · лучший {best}% | {n} · oʻrtacha {avg}% · eng yaxshisi {best}% |
| 683 | `teacher.detail.noTests` | Тестов нет. | Testlar yoʻq. |
| 684 | `teacher.detail.themes` | Темы: доля ошибок | Mavzular: xatolar ulushi |
| 685 | `teacher.detail.pctOf` | {p}% из {n} | {p}% ({n} tadan) |
| 686 | `teacher.detail.noAnswers` | Нет ответов. | Javoblar yoʻq. |
| 687 | `teacher.detail.hard` | Самые трудные слова | Eng qiyin soʻzlar |
| 688 | `teacher.detail.errors` | ошибок: {n} | xatolar: {n} |
| 689 | `teacher.detail.noErr` | Ошибок нет. | Xatolar yoʻq. |
| 690 | `teacher.detail.daily` | Минуты по дням | Kunlar boʻyicha daqiqa |
| 691 | `teacher.detail.noDays` | Нет занятий. | Mashgʻulotlar yoʻq. |
| 692 | `teacher.detail.quizzes` | Викторины | Viktorinalar |
| 693 | `teacher.att.none` | Попыток нет. | Urinishlar yoʻq. |
| 694 | `teacher.att.when` | Когда | Qachon |
| 695 | `teacher.att.learner` | Ученик | Oʻquvchi |
| 696 | `teacher.att.quiz` | Викторина | Viktorina |
| 697 | `teacher.att.correct` | Верно | Toʻgʻri |
| 698 | `teacher.att.points` | Очки | Ball |
| 699 | `teacher.att.time` | Время | Vaqt |
| 700 | `teacher.att.level` | Уровень | Daraja |
| 701 | `teacher.att.exits` | Выходы | Chiqishlar |
| 702 | `teacher.att.review` | Разбор | Tahlil |
| 703 | `teacher.att.reviewBest` | Разбор лучшей | Eng yaxshisi tahlili |
| 704 | `teacher.reviewLine` | {at} · верно &lt;b&gt;{c} из {t}&lt;/b&gt; ({pct}%) · {p} очков · {time} · {lvl} | {at} · toʻgʻri: &lt;b&gt;{c}/{t}&lt;/b&gt; ({pct}%) · {p} ball · {time} · {lvl} |
| 705 | `teacher.reviewLineMock` | {at} · верно &lt;b&gt;{c} из {t}&lt;/b&gt; ({pct}%) · {time} · выходов из окна: {x} | {at} · toʻgʻri: &lt;b&gt;{c}/{t}&lt;/b&gt; ({pct}%) · {time} · oynadan chiqishlar: {x} |
| 706 | `teacher.reviewFail` | Не удалось загрузить разбор. | Tahlilni yuklab boʻlmadi. |
| 707 | `teacher.noQData` | Нет данных. | Maʼlumot yoʻq. |
| 708 | `teacher.testMark` |  (тест) |  (test) |
| 709 | `teacher.mockMark` |  (пробный экзамен) |  (mock imtihon) |
| 710 | `teacher.attemptsN` | {title}{test} — попыток: {n} | {title}{test} — urinishlar: {n} |
| 711 | `teacher.qkpi.done` | прошли | topshirgan |
| 712 | `teacher.qkpi.attempts` | попыток | urinish |
| 713 | `teacher.qkpi.avgBest` | средний лучший результат | oʻrtacha eng yaxshi natija |
| 714 | `teacher.qcols.name` | Имя | Ism |
| 715 | `teacher.qcols.n` | Попыток | Urinishlar |
| 716 | `teacher.qcols.best` | Лучший | Eng yaxshisi |
| 717 | `teacher.qcols.points` | Очки | Ball |
| 718 | `teacher.qcols.exits` | Выходы из окна | Oynadan chiqishlar |
| 719 | `teacher.qcols.last` | Последняя | Oxirgisi |
| 720 | `teacher.qParts` | Части викторины: доля верных | Viktorina qismlari: toʻgʻri javoblar ulushi |
| 721 | `teacher.noAnswersYet` | Пока нет ответов. | Hozircha javoblar yoʻq. |
| 722 | `teacher.allAttempts` | Все попытки | Barcha urinishlar |
| 723 | `teacher.hardQ` | Трудные вопросы | Qiyin savollar |
| 724 | `teacher.hardQNote` | Сверху — вопросы, в которых ошиблось больше всего учеников. | Yuqorida — eng koʻp oʻquvchi xato qilgan savollar. |
| 725 | `teacher.hq.q` | Вопрос | Savol |
| 726 | `teacher.hq.c` | Правильный ответ | Toʻgʻri javob |
| 727 | `teacher.hq.studs` | Ошиблись | Xato qilganlar |
| 728 | `teacher.hq.pct` | Ошибок % | Xato % |
| 729 | `teacher.exportFail` | Не удалось выгрузить. | Yuklab boʻlmadi. |
| 730 | `teacher.csvQ` | Код · Имя · Когда · Попытка · № · Часть · Вопрос · Ответ · Правильный · Верно · Секунд | Kod · Ism · Qachon · Urinish · № · Qism · Savol · Javob · Toʻgʻri javob · Toʻgʻrimi · Soniya |
| 731 | `teacher.csvCode` | Код | Kod |
| 732 | `teacher.yes` | да | ha |
| 733 | `teacher.no` | нет | yoʻq |
| 734 | `teacher.roleSaved` | Сохранено. | Saqlandi. |
| 735 | `teacher.noUser` | Такого пользователя нет. Сначала создайте его в Supabase → Authentication → Users. | Bunday foydalanuvchi yoʻq. Avval uni Supabase → Authentication → Users boʻlimida yarating. |
| 736 | `teacher.roleFail` | Не удалось сохранить. | Saqlab boʻlmadi. |

## Подвал

| № | Ключ | Русский | Oʻzbekcha |
|---|---|---|---|
| 737 | `footer.author` | Автор | Muallif |
| 738 | `footer.authorRole` | преподаватель арабского языка | arab tili oʻqituvchisi |
| 739 | `footer.contacts` | Связаться | Bogʻlanish |
| 740 | `footer.about` | О сайте | Sayt haqida |
| 741 | `footer.privacy` | Конфиденциальность | Maxfiylik |
