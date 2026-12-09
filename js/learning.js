(() => {
  const $ = (s) => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const levels=["A1","A2","B1","B2","C1","C2"];
  const levelNames={A1:"مقدماتی",A2:"پایه",B1:"متوسط",B2:"بالاتر از متوسط",C1:"پیشرفته",C2:"تسلط نزدیک به بومی"};
  const db=()=>{if(!window.supabaseClient)throw new Error("اتصال پایگاه داده برقرار نیست.");return window.supabaseClient;};
  const style=document.createElement("style");
  style.textContent='.learn-panel{background:#fff;border:1px solid #ececf3;border-radius:18px;padding:24px}.learn-muted{color:#85859a;font-size:13px;line-height:1.9;margin:8px 0 18px}.learn-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}.learn-card,.learn-question{border:1px solid #ececf3;border-radius:14px;padding:17px;margin:12px 0;background:#fff}.learn-btn{border:0;border-radius:10px;background:#6259d9;color:white;padding:10px 16px;font:inherit;cursor:pointer;margin:8px 5px 8px 0}.learn-btn.secondary{background:#f0effa;color:#5148a7}.learn-btn:disabled{opacity:.55;cursor:not-allowed}.learn-option{display:block;padding:10px;margin:7px 0;border:1px solid #e5e3ef;border-radius:9px;cursor:pointer}.learn-option:has(input:checked){border-color:#6259d9;background:#f5f3ff}.learn-result{background:#eef8f2;border-radius:12px;padding:14px;margin-top:15px;line-height:1.9}.learn-error{background:#fff1f0;color:#9c3029;border-radius:10px;padding:12px;margin-top:12px;line-height:1.8}.learn-english{direction:ltr;text-align:left;font-family:Arial,sans-serif;background:#f5f4fc;padding:12px;border-radius:9px;margin:8px 0;line-height:1.8}.learn-input,.learn-textarea{width:100%;box-sizing:border-box;padding:12px;border:1px solid #ddd;border-radius:9px;font:inherit;margin:8px 0}.learn-textarea{min-height:145px;direction:ltr;text-align:left}.grammar-structure{direction:ltr;text-align:left;background:#f5f4fc;padding:12px;border-radius:9px;font-family:Arial,sans-serif;line-height:1.9;white-space:pre-wrap}.vocab-word{font:700 27px Arial,sans-serif;direction:ltr;text-align:left}.vocab-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin:12px 0}.vocab-meta div{background:#f7f7fb;padding:10px;border-radius:9px}.learn-chip{display:inline-block;border-radius:20px;padding:4px 10px;background:#efedff;color:#5148a7;font-size:12px}.audio-controls{display:flex;gap:8px;flex-wrap:wrap}.feedback-block{line-height:2;white-space:pre-wrap;overflow-wrap:anywhere}@media(max-width:600px){.learn-panel{padding:14px}.learn-grid{grid-template-columns:1fr}}';
  document.head.appendChild(style);

  const grammar=[
    ["Verb to be","A1","برای معرفی، نام بردن، شغل، سن، ویژگی و مکان در زمان حال.","مثبت: am/is/are + subject | منفی: am/is/are not | سؤالی: Am/Is/Are + subject?","I am a student. / She isn't tired. / Are they at home?","من دانش‌آموزم. / او خسته نیست. / آیا آن‌ها خانه هستند؟","I با am، سوم‌شخص مفرد با is و you/we/they با are می‌آیند."],
    ["Present Simple","A1","عادت‌ها، برنامه‌های ثابت، واقعیت‌ها و وضعیت‌های همیشگی.","مثبت: subject + base verb (he/she/it: s/es)\nمنفی: do/does not + base verb\nسؤالی: Do/Does + subject + base verb?","She works every day. / She doesn't work on Fridays. / Does she work here?","او هر روز کار می‌کند. / جمعه‌ها کار نمی‌کند. / آیا اینجا کار می‌کند؟","بعد از does فعل بدون s می‌آید. قیدها: always, usually, often, sometimes, never."],
    ["Present Continuous","A1","کاری که همین حالا در جریان است یا برنامه قطعی آینده نزدیک.","مثبت: am/is/are + verb-ing\nمنفی: am/is/are not + verb-ing\nسؤالی: Am/Is/Are + subject + verb-ing?","I am studying now. / He isn't sleeping. / Are you listening?","الان دارم درس می‌خوانم. / او خواب نیست. / گوش می‌دهی؟","معمولاً با now و at the moment می‌آید؛ افعال حالتی مثل know معمولاً ing نمی‌گیرند."],
    ["Past Simple","A1","اتفاقی که در زمان مشخصی در گذشته تمام شده است.","مثبت: subject + V2\nمنفی: did not + base verb\nسؤالی: Did + subject + base verb?","We visited Shiraz last year. / I didn't see him. / Did they call?","پارسال از شیراز دیدن کردیم. / او را ندیدم. / زنگ زدند؟","در سؤال و منفی بعد از did فعل ساده است. افعال بی‌قاعده شکل دوم مخصوص دارند."],
    ["Future with will","A1","پیش‌بینی، تصمیم لحظه‌ای، قول و پیشنهاد.","مثبت: will + base verb\nمنفی: won't + base verb\nسؤالی: Will + subject + base verb?","I will help you. / It won't rain. / Will you join us?","کمکت می‌کنم. / باران نخواهد بارید. / به ما ملحق می‌شوی؟","بعد از will همیشه شکل ساده فعل می‌آید."],
    ["Articles: a / an / the","A1","اسم مفرد قابل‌شمارش؛ معرفی چیز نامشخص یا اشاره به چیز مشخص.","a + صدای همخوان\nan + صدای واکه\nthe + اسم مشخص یا یکتا","I saw a dog. The dog was friendly. She ate an apple.","یک سگ دیدم. آن سگ مهربان بود. او یک سیب خورد.","انتخاب a/an بر اساس صداست؛ نه فقط حرف اول."],
    ["Past Continuous","A2","کاری که در لحظه‌ای از گذشته در جریان بوده یا زمینه اتفاق دیگری را می‌سازد.","مثبت: was/were + verb-ing\nمنفی: was/were not + verb-ing\nسؤالی: Was/Were + subject + verb-ing?","I was reading when she called. / Were you driving?","وقتی او زنگ زد داشتم مطالعه می‌کردم. / رانندگی می‌کردی؟","اغلب با while برای عمل در جریان و when برای اتفاق کوتاه همراه می‌شود."],
    ["Present Perfect","A2","تجربه، نتیجه فعلی یا کاری که در گذشته شروع شده و تا حال ارتباط دارد.","مثبت: have/has + V3\nمنفی: have/has not + V3\nسؤالی: Have/Has + subject + V3?","I have finished my work. / Have you ever tried sushi?","کارم را تمام کرده‌ام. / تا حالا سوشی امتحان کرده‌ای؟","با ever, never, already, yet, just و for/since رایج است."],
    ["Be going to","A2","قصد و برنامه از پیش تعیین‌شده یا پیش‌بینی بر اساس نشانه فعلی.","am/is/are + going to + base verb","We are going to travel in July. / It is going to rain.","قرار است جولای سفر کنیم. / باران می‌بارد.","برای تصمیم از قبل گرفته‌شده معمولاً going to استفاده می‌شود."],
    ["Modal verbs","A2","توانایی، اجازه، احتمال، اجبار، توصیه و درخواست.","can/could/may/might/must/should + base verb\nمنفی: modal + not + base verb\nسؤالی: Modal + subject + base verb?","You should rest. / May I come in? / She can't swim.","بهتر است استراحت کنی. / اجازه دارم وارد شوم؟ / او شنا بلد نیست.","بعد از modal فعل ساده می‌آید و معمولاً s یا to نمی‌گیرد."],
    ["Comparatives & superlatives","A2","مقایسه دو یا چند نفر و چیز.","short adjective + -er + than\nmore + long adjective + than\nthe + -est / the most + adjective","Ali is taller than Reza. This is the most interesting book.","علی از رضا قدبلندتر است. این جالب‌ترین کتاب است.","بی‌قاعده‌ها: good/better/best و bad/worse/worst."],
    ["Countable & uncountable nouns","A2","تشخیص اسم‌های قابل‌شمارش و غیرقابل‌شمارش و تعیین‌کننده‌های آن‌ها.","many/few + countable plural\nmuch/little + uncountable\nsome/any + both","How many books? / How much water? / There is some milk.","چند کتاب؟ / چه مقدار آب؟ / کمی شیر هست.","Advice, information, furniture و homework معمولاً غیرقابل‌شمارش‌اند."],
    ["Question forms & indirect questions","A2","ساخت سؤال مستقیم و پرسش مؤدبانه غیرمستقیم.","Wh-word + auxiliary + subject + verb?\nCould you tell me + subject + verb...?","Where do you live? / Could you tell me where you live?","کجا زندگی می‌کنی؟ / می‌توانی بگویی کجا زندگی می‌کنی؟","در سؤال غیرمستقیم ترتیب جمله خبری است و do/does/did حذف می‌شود."],
    ["Present Perfect Continuous","B1","تأکید بر مدت یا ادامه داشتن کاری از گذشته تا اکنون.","have/has been + verb-ing","I have been learning English for three years.","سه سال است انگلیسی یاد می‌گیرم.","روی مدت و فرایند تأکید دارد؛ با for و since رایج است."],
    ["Past Perfect","B1","کاری که پیش از اتفاق دیگری در گذشته کامل شده بود.","had + V3","The train had left before we arrived.","قطار قبل از رسیدن ما رفته بود.","برای روشن کردن ترتیب دو اتفاق گذشته استفاده می‌شود."],
    ["Passive voice","B1","وقتی انجام‌دهنده مهم نیست یا تمرکز روی عمل و نتیجه است.","be (in required tense) + V3\nPresent: am/is/are + V3\nPast: was/were + V3\nFuture: will be + V3","The window was broken. / English is spoken here.","پنجره شکسته شد. / اینجا انگلیسی صحبت می‌شود.","زمان جمله با شکل be نشان داده می‌شود؛ انجام‌دهنده با by می‌آید یا حذف می‌شود."],
    ["Zero & First Conditional","B1","شرط‌های واقعی و نتیجه‌های عمومی یا محتمل آینده.","Zero: If + present, present\nFirst: If + present, will + base verb","If you heat ice, it melts. / If it rains, we will stay home.","اگر یخ را گرم کنی، آب می‌شود. / اگر باران ببارد، خانه می‌مانیم.","در شرطی نوع اول معمولاً بعد از if از will استفاده نمی‌کنیم."],
    ["Second Conditional","B1","موقعیت فرضی یا بعید در حال یا آینده.","If + past simple, would + base verb","If I had more time, I would learn French.","اگر وقت بیشتری داشتم، فرانسوی یاد می‌گرفتم.","در حالت رسمی‌تر برای همه فاعل‌ها می‌توان were آورد: If I were you."],
    ["Reported speech","B1","نقل غیرمستقیم گفته‌های دیگران.","say/tell + (that) + clause\npresent → past (when needed)\nwill → would; can → could","“I am tired.” → She said she was tired.","«خسته‌ام.» ← او گفت که خسته است.","ضمیرها و عبارت‌های زمان و مکان ممکن است تغییر کنند؛ backshift همیشه اجباری نیست."],
    ["Relative clauses","B1","دادن اطلاعات بیشتر درباره اسم با who, which, that, whose, where.","person: who/that\nthing: which/that\npossession: whose\nplace: where","The woman who lives next door is a doctor.","زنی که همسایه ماست پزشک است.","در جمله‌واره توضیحی از ویرگول استفاده می‌شود و that معمولاً نمی‌آید."],
    ["Gerunds & infinitives","B1","استفاده از فعل ing یا to + فعل بعد از فعل‌ها و حرف اضافه‌ها.","enjoy/avoid/finish + verb-ing\nwant/decide/hope + to + verb\npreposition + verb-ing","I enjoy reading. / She decided to leave. / Thanks for helping.","از مطالعه لذت می‌برم. / او تصمیم گرفت برود. / ممنون که کمک کردی.","الگوی فعل بعد از هر فعل را باید یاد گرفت."],
    ["Quantifiers","B1","بیان مقدار و تعداد با تفاوت معنایی دقیق.","a few/few + countable plural\na little/little + uncountable\nenough + noun / adjective + enough","We have a few minutes. There isn't enough time.","چند دقیقه وقت داریم. وقت کافی وجود ندارد.","few/little بدون a حس کمبود دارند؛ a few/a little یعنی مقداری وجود دارد."],
    ["Third Conditional","B2","فرض خلاف واقع درباره گذشته و تصور نتیجه متفاوت.","If + past perfect, would have + V3","If we had left earlier, we would have caught the train.","اگر زودتر راه افتاده بودیم، به قطار می‌رسیدیم.","برای حسرت یا تحلیل اتفاقی که دیگر قابل تغییر نیست."],
    ["Future Perfect & Continuous","B2","کامل شدن یا در جریان بودن کار تا زمان مشخصی در آینده.","Future Perfect: will have + V3\nFuture Continuous: will be + verb-ing","By Friday, I will have finished. / At 8, I will be studying.","تا جمعه تمام کرده‌ام. / ساعت ۸ مشغول مطالعه خواهم بود.","by + زمان آینده اغلب با Future Perfect می‌آید."],
    ["Wish & if only","B2","بیان آرزو، نارضایتی از حال یا حسرت گذشته.","wish + past simple (present unreal)\nwish + past perfect (past regret)\nwish + would (desired change)","I wish I knew. / I wish I had studied harder.","کاش می‌دانستم. / کاش بیشتر درس خوانده بودم.","زمان بعد از wish معمولاً یک مرحله به عقب می‌رود."],
    ["Causative have/get","B2","وقتی کاری را شخص دیگری برای ما انجام می‌دهد.","have/get + object + V3","I had my phone repaired yesterday.","دیروز گوشی‌ام را برای تعمیر دادم.","تمرکز روی دریافت خدمت است، نه انجام مستقیم کار."],
    ["Past Perfect Continuous","B2","مدت ادامه داشتن یک کار تا نقطه‌ای در گذشته.","had been + verb-ing","She had been waiting for an hour when the bus arrived.","وقتی اتوبوس رسید، او یک ساعت منتظر مانده بود.","بر مدت فعالیت پیش از یک زمان یا رویداد گذشته تأکید می‌کند."],
    ["Mixed Conditionals","C1","ترکیب زمان شرط و نتیجه برای ارتباط گذشته با حال یا برعکس.","If + past perfect, would + base verb (past cause, present result)","If I had taken that job, I would live abroad now.","اگر آن شغل را پذیرفته بودم، الان خارج از کشور زندگی می‌کردم.","زمان شرط و نتیجه یکسان نیست؛ رابطه معنایی تعیین‌کننده است."],
    ["Inversion for emphasis","C1","تأکید رسمی با جابه‌جایی فعل کمکی و فاعل پس از عبارت منفی.","Negative adverbial + auxiliary + subject + main verb","Never have I seen such a view. / Rarely does he complain.","هرگز چنین منظره‌ای ندیده‌ام. / او به‌ندرت شکایت می‌کند.","پس از Never و Rarely در ابتدای جمله، ترتیب فعل کمکی و فاعل وارونه می‌شود."],
    ["Cleft sentences","C1","تمرکز دادن روی بخش خاصی از جمله.","It is/was + focus + that/who...\nWhat-clause + be + focus","It was Sara who solved the problem. / What I need is more time.","این سارا بود که مسئله را حل کرد. / چیزی که نیاز دارم وقت بیشتر است.","برای برجسته کردن شخص، زمان، مکان یا علت استفاده می‌شود."]
  ];

  const words={
    A1:[
      ["family","/ˈfæməli/","فَمِلی","noun","خانواده","people who are related to each other","My family lives in Tehran.","خانواده‌ام در تهران زندگی می‌کند."],
      ["beautiful","/ˈbjuːtɪfəl/","بیوتیفُل","adjective","زیبا","very pleasing to look at","This is a beautiful garden.","این یک باغ زیباست."],
      ["usually","/ˈjuːʒuəli/","یوژوئِلی","adverb","معمولاً","in most situations; most of the time","I usually walk to school.","من معمولاً پیاده به مدرسه می‌روم."],
      ["hungry","/ˈhʌŋɡri/","هانگری","adjective","گرسنه","needing or wanting food","The children are hungry.","بچه‌ها گرسنه‌اند."],
      ["borrow","/ˈbɑːroʊ/","بارو","verb","قرض گرفتن","to take and use something and return it later","Can I borrow your pen?","می‌توانم خودکارت را قرض بگیرم؟"],
      ["weather","/ˈweðər/","وِذِر","noun","آب‌وهوا","the condition of the air outside","The weather is sunny today.","امروز هوا آفتابی است."],
      ["hello","/həˈloʊ/","هِلو","interjection","سلام","used when meeting someone","Hello, how are you?","سلام، حالت چطور است؟"],
      ["friend","/frend/","فِرِند","noun","دوست","a person you know and like","My friend is kind.","دوستم مهربان است."],
      ["school","/skuːl/","اِسکول","noun","مدرسه","a place where students learn","Our school is near my home.","مدرسه ما نزدیک خانه‌ام است."],
      ["important","/ɪmˈpɔːrtənt/","ایمپورتِنت","adjective","مهم","having great value","English is important.","انگلیسی مهم است."],
      ["answer","/ˈænsər/","اَنسِر","noun/verb","پاسخ؛ پاسخ دادن","a reply to a question","Please answer me.","لطفاً به من پاسخ بده."],
      ["question","/ˈkwestʃən/","کوئِسچِن","noun","سؤال","a sentence asking for information","I have a question.","من یک سؤال دارم."],
      ["learn","/lɜːrn/","لِرن","verb","یاد گرفتن","to get knowledge or skill","I learn English every day.","هر روز انگلیسی یاد می‌گیرم."],
      ["different","/ˈdɪfrənt/","دیفرِنت","adjective","متفاوت","not the same","We have different ideas.","ایده‌های متفاوتی داریم."],
      ["early","/ˈɜːrli/","اِرلی","adverb","زود","before the usual time","I get up early.","زود بیدار می‌شوم."],
      ["weekend","/ˌwiːkˈend/","ویک‌اِند","noun","آخر هفته","the end of the week","We travel at the weekend.","آخر هفته سفر می‌کنیم."],
      ["homework","/ˈhoʊmwɜːrk/","هوم‌وِرک","noun","تکلیف","school work done at home","I do my homework after school.","بعد از مدرسه تکالیفم را انجام می‌دهم."],
      ["sometimes","/ˈsʌmtaɪmz/","سام‌تایمز","adverb","گاهی","on some occasions","I sometimes read before bed.","گاهی پیش از خواب مطالعه می‌کنم."],
      ["always","/ˈɔːlweɪz/","آل‌وِیز","adverb","همیشه","at all times","She always arrives on time.","او همیشه به‌موقع می‌رسد."],
      ["never","/ˈnevər/","نِوِر","adverb","هرگز","not at any time","I never drink coffee at night.","من هرگز شب قهوه نمی‌نوشم."],
      ["because","/bɪˈkɔːz/","بیکاز","conjunction","زیرا؛ چون","for the reason that","I stayed home because I was tired.","چون خسته بودم در خانه ماندم."],
      ["favorite","/ˈfeɪvərɪt/","فِیوِرِت","adjective","موردعلاقه","liked more than others","Blue is my favorite colour.","آبی رنگ موردعلاقه من است."],
      ["breakfast","/ˈbrekfəst/","بِرِکفِست","noun","صبحانه","the first meal of the day","We have breakfast at seven.","ما ساعت هفت صبحانه می‌خوریم."],
      ["remember","/rɪˈmembər/","ریمِمبِر","verb","به یاد آوردن","to keep something in your mind","Remember to bring your book.","یادت باشد کتابت را بیاوری."],
      ["beautifully","/ˈbjuːtɪfəli/","بیوتیفُلی","adverb","به زیبایی","in a beautiful way","She sings beautifully.","او زیبا آواز می‌خواند."],
      ["together","/təˈɡeðər/","تُگِذِر","adverb","با هم","with each other","We study together.","ما با هم درس می‌خوانیم."],
      ["which","/wɪtʃ/","ویچ","pronoun","کدام","asking about choices","Which book is yours?","کدام کتاب مال توست؟"],
      ["understand","/ˌʌndərˈstænd/","آندِرستَند","verb","فهمیدن","to know the meaning of something","I understand the lesson.","درس را می‌فهمم."],
      ["carry","/ˈkæri/","کَری","verb","حمل کردن","to take something from one place to another","Can you carry this bag?","می‌توانی این کیف را حمل کنی؟"],
      ["thirsty","/ˈθɜːrsti/","ثِرستی","adjective","تشنه","needing a drink","I am thirsty after the walk.","بعد از پیاده‌روی تشنه‌ام."]
    ],
    A2:[
      ["decide","/dɪˈsaɪd/","دیساید","verb","تصمیم گرفتن","to choose after thinking","We decided to stay home.","تصمیم گرفتیم خانه بمانیم."],
      ["crowded","/ˈkraʊdɪd/","کراودِد","adjective","شلوغ","full of people","The bus was very crowded.","اتوبوس خیلی شلوغ بود."],
      ["improve","/ɪmˈpruːv/","ایمپروو","verb","بهبود دادن","to become or make something better","I want to improve my English.","می‌خواهم انگلیسی‌ام را بهتر کنم."],
      ["appointment","/əˈpɔɪntmənt/","اَپوینتمِنت","noun","قرار ملاقات","an arrangement to meet someone","I have a doctor's appointment.","با پزشک وقت ملاقات دارم."],
      ["careful","/ˈkerfəl/","کِرفُل","adjective","مراقب، بادقت","giving attention to avoid mistakes or danger","Be careful when you cross the road.","هنگام عبور از خیابان مراقب باش."],
      ["available","/əˈveɪləbəl/","اَوِیلِبُل","adjective","در دسترس، موجود","able to be used or obtained","Is this room available?","این اتاق در دسترس است؟"],
      ["experience","/ɪkˈspɪriəns/","اکسپیریِنس","noun","تجربه","knowledge gained by doing something","It was a great experience.","تجربه خوبی بود."],
      ["healthy","/ˈhelθi/","هِلاثی","adjective","سالم","good for your health","Exercise keeps us healthy.","ورزش ما را سالم نگه می‌دارد."],
      ["prepare","/prɪˈper/","پریپِر","verb","آماده کردن","to make something ready","I must prepare for the exam.","باید برای امتحان آماده شوم."],
      ["journey","/ˈdʒɜːrni/","جِرنی","noun","سفر","travelling from one place to another","The journey took hours.","سفر ساعت‌ها طول کشید."],
      ["quiet","/ˈkwaɪət/","کوایِت","adjective","ساکت","making little noise","I need a quiet room.","به اتاقی ساکت نیاز دارم."],
      ["invite","/ɪnˈvaɪt/","این‌وایت","verb","دعوت کردن","to ask someone to come","I will invite my friends.","دوستانم را دعوت می‌کنم."],
      ["perhaps","/pərˈhæps/","پِر‌هَپس","adverb","شاید","possibly; maybe","Perhaps she is busy.","شاید او مشغول باشد."],
      ["return","/rɪˈtɜːrn/","ریتِرن","verb","برگشتن","to go back","She returned home late.","او دیر به خانه برگشت."],
      ["lend","/lend/","لِند","verb","قرض دادن","to give temporarily","Can you lend me a pen?","می‌توانی خودکاری به من قرض بدهی؟"],
      ["instead","/ɪnˈsted/","اینستِد","adverb","در عوض","as another choice","Let's walk instead.","به‌جایش پیاده برویم."],
      ["promise","/ˈprɑːmɪs/","پرومیس","noun/verb","قول؛ قول دادن","to say you will certainly do something","I promise to call you.","قول می‌دهم به تو زنگ بزنم."],
      ["probably","/ˈprɑːbəbli/","پرابِبلی","adverb","احتمالاً","almost certainly","She will probably be late.","او احتمالاً دیر می‌کند."],
      ["invitation","/ˌɪnvɪˈteɪʃən/","اینویتِیشن","noun","دعوت‌نامه؛ دعوت","a request to attend an event","Thank you for the invitation.","از دعوتت ممنونم."],
      ["decision","/dɪˈsɪʒən/","دیسِژِن","noun","تصمیم","a choice made after thinking","It was an easy decision.","تصمیم آسانی بود."],
      ["direction","/dəˈrekʃən/","دایرِکشِن","noun","مسیر؛ جهت","the way someone or something moves","Can you give me directions?","می‌توانی مسیر را به من نشان بدهی؟"],
      ["surprised","/sərˈpraɪzd/","سِرپرایزد","adjective","متعجب","feeling surprise","I was surprised by the news.","از شنیدن خبر تعجب کردم."],
      ["continue","/kənˈtɪnjuː/","کِنتینیو","verb","ادامه دادن","to keep doing something","Please continue your story.","لطفاً داستانت را ادامه بده."],
      ["possible","/ˈpɑːsəbəl/","پاسِبُل","adjective","ممکن","able to happen or be done","Is it possible to change the date?","آیا تغییر تاریخ ممکن است؟"],
      ["comfortable","/ˈkʌmftəbəl/","کامفتِبُل","adjective","راحت","making you feel relaxed","These shoes are comfortable.","این کفش‌ها راحت هستند."],
      ["successful","/səkˈsesfəl/","ساکسِسفُل","adjective","موفق","achieving what you wanted","The event was successful.","رویداد موفق بود."],
      ["advice","/ədˈvaɪs/","اَدوایس","noun","توصیه","an opinion about what someone should do","Can you give me some advice?","می‌توانی به من توصیه‌ای بکنی؟"],
      ["immediately","/ɪˈmiːdiətli/","ایمیدیِتلی","adverb","فوراً","without waiting","Please reply immediately.","لطفاً فوراً پاسخ بده."],
      ["repair","/rɪˈper/","ریپِر","verb","تعمیر کردن","to fix something that is broken","Can you repair this chair?","می‌توانی این صندلی را تعمیر کنی؟"],
      ["patient","/ˈpeɪʃənt/","پِیشِنت","adjective","صبور","able to wait without becoming annoyed","Please be patient with yourself.","لطفاً با خودت صبور باش."]
    ],
    B1:[
      ["ambitious","/æmˈbɪʃəs/","اَمبیشِس","adjective","بلندپرواز","having a strong desire to succeed","She is an ambitious student.","او دانش‌آموزی بلندپرواز است."],
      ["reliable","/rɪˈlaɪəbəl/","ریلایِبُل","adjective","قابل اعتماد","able to be trusted","He is a reliable friend.","او دوست قابل اعتمادی است."],
      ["opportunity","/ˌɑːpərˈtuːnəti/","آپِرتونِتی","noun","فرصت","a situation that makes it possible to do something","This is a great opportunity.","این فرصت فوق‌العاده‌ای است."],
      ["achievement","/əˈtʃiːvmənt/","اَچیومِنت","noun","دستاورد","something important that you succeed in doing","Winning was a great achievement.","برنده شدن دستاورد بزرگی بود."],
      ["enthusiasm","/ɪnˈθuːziæzəm/","اِنثوزیَزِم","noun","اشتیاق","strong interest and excitement","She speaks with enthusiasm.","او با اشتیاق صحبت می‌کند."],
      ["environment","/ɪnˈvaɪrənmənt/","اِن‌وایرِنمِنت","noun","محیط زیست، محیط","the natural world or conditions around us","We should protect the environment.","باید از محیط زیست محافظت کنیم."],
      ["consider","/kənˈsɪdər/","کِنسیدِر","verb","در نظر گرفتن","to think carefully about","Consider every option.","هر گزینه‌ای را در نظر بگیر."],
      ["avoid","/əˈvɔɪd/","اَوُید","verb","اجتناب کردن","to stay away from","Avoid making the same mistake.","از تکرار همان اشتباه دوری کن."],
      ["confidence","/ˈkɑːnfɪdəns/","کانفیدِنس","noun","اعتمادبه‌نفس","belief in your own ability","Practice builds confidence.","تمرین اعتمادبه‌نفس می‌سازد."],
      ["require","/rɪˈkwaɪər/","ریکوایِر","verb","نیاز داشتن","to need something","This job requires experience.","این شغل به تجربه نیاز دارد."],
      ["suggest","/səˈdʒest/","سَجِست","verb","پیشنهاد دادن","to offer an idea","I suggest taking a break.","پیشنهاد می‌کنم استراحت کنی."],
      ["decision","/dɪˈsɪʒən/","دیسِژِن","noun","تصمیم","a choice made after thinking","It was a hard decision.","تصمیم سختی بود."],
      ["increase","/ɪnˈkriːs/","اینکریس","verb","افزایش دادن","to become or make greater","Prices may increase.","قیمت‌ها ممکن است افزایش یابند."],
      ["reduce","/rɪˈduːs/","ریدوس","verb","کاهش دادن","to make less","We should reduce waste.","باید زباله را کاهش دهیم."],
      ["likely","/ˈlaɪkli/","لایکلی","adjective","محتمل","probably going to happen","Rain is likely tonight.","امشب احتمال باران هست."],
      ["relationship","/rɪˈleɪʃənʃɪp/","ریلِیشِن‌شیپ","noun","رابطه","the way people are connected","Trust matters in a relationship.","اعتماد در رابطه مهم است."],
      ["although","/ɔːlˈðoʊ/","آلذو","conjunction","اگرچه","despite the fact that","Although it was cold, we went out.","اگرچه هوا سرد بود، بیرون رفتیم."],
      ["benefit","/ˈbenɪfɪt/","بِنِفیت","noun/verb","فایده؛ سود بردن","an advantage or helpful effect","Reading has many benefits.","مطالعه فواید زیادی دارد."],
      ["challenge","/ˈtʃælɪndʒ/","چَلِنج","noun/verb","چالش؛ به چالش کشیدن","something difficult that tests ability","Learning a language is a challenge.","یادگیری زبان یک چالش است."],
      ["develop","/dɪˈveləp/","دیوِلِپ","verb","توسعه دادن؛ رشد کردن","to grow or improve","I want to develop my speaking skills.","می‌خواهم مهارت گفتاری‌ام را تقویت کنم."],
      ["encourage","/ɪnˈkɜːrɪdʒ/","اِنکِرِج","verb","تشویق کردن","to give someone confidence or support","My teacher encourages me to practise.","معلمم مرا به تمرین تشویق می‌کند."],
      ["fortunately","/ˈfɔːrtʃənətli/","فورچِنِتلی","adverb","خوشبختانه","by good luck","Fortunately, nobody was hurt.","خوشبختانه کسی آسیب ندید."],
      ["manage","/ˈmænɪdʒ/","مَنِج","verb","از عهده برآمدن؛ مدیریت کردن","to succeed in doing something","She managed to finish on time.","او توانست کار را به‌موقع تمام کند."],
      ["particular","/pərˈtɪkjələr/","پِرتیکیولِر","adjective","خاص؛ مشخص","specific or special","Is there a particular reason?","دلیل خاصی وجود دارد؟"],
      ["prevent","/prɪˈvent/","پریوِنت","verb","جلوگیری کردن","to stop something from happening","Exercise can help prevent illness.","ورزش می‌تواند به پیشگیری از بیماری کمک کند."],
      ["realize","/ˈriːəlaɪz/","ریِلایز","verb","متوجه شدن","to become aware of something","I realized my mistake.","متوجه اشتباهم شدم."],
      ["solution","/səˈluːʃən/","سِلوشِن","noun","راه‌حل","an answer to a problem","We need to find a solution.","باید راه‌حلی پیدا کنیم."],
      ["recommend","/ˌrekəˈmend/","رِکِمِند","verb","توصیه کردن","to suggest that someone should do something","I recommend this book.","این کتاب را توصیه می‌کنم."],
      ["depend","/dɪˈpend/","دیپِند","verb","بستگی داشتن","to be affected or decided by something","The result depends on your effort.","نتیجه به تلاش تو بستگی دارد."],
      ["achieve","/əˈtʃiːv/","اَچیو","verb","به دست آوردن","to succeed in doing something","You can achieve your goals.","می‌توانی به هدف‌هایت برسی."]
    ],
    B2:[
      ["significant","/sɪɡˈnɪfɪkənt/","سیگنیفیکِنت","adjective","قابل‌توجه، مهم","large or important enough to have an effect","There has been a significant change.","تغییر قابل‌توجهی رخ داده است."],
      ["approach","/əˈproʊtʃ/","اَپروچ","noun/verb","رویکرد؛ نزدیک شدن","a way of dealing with something","We need a different approach.","به رویکرد متفاوتی نیاز داریم."],
      ["consequence","/ˈkɑːnsəkwens/","کانسِکوِنس","noun","پیامد","a result of an action or situation","Every choice has a consequence.","هر انتخابی پیامدی دارد."],
      ["maintain","/meɪnˈteɪn/","مِینتِین","verb","حفظ کردن","to keep something at the same level or condition","It is hard to maintain focus.","حفظ تمرکز دشوار است."],
      ["perspective","/pərˈspektɪv/","پِرسپِکتیو","noun","دیدگاه","a way of thinking about something","Try to see it from her perspective.","سعی کن از دیدگاه او نگاه کنی."],
      ["efficient","/ɪˈfɪʃənt/","اِفیشِنت","adjective","کارآمد","working well without wasting time or resources","This is an efficient method.","این روش کارآمدی است."],
      ["assess","/əˈses/","اَسِس","verb","ارزیابی کردن","to judge quality or importance","Teachers assess progress.","معلمان پیشرفت را ارزیابی می‌کنند."],
      ["considerable","/kənˈsɪdərəbəl/","کِنسیدِرِبُل","adjective","قابل‌توجه","large enough to notice","It needs considerable effort.","به تلاش قابل‌توجهی نیاز دارد."],
      ["interpret","/ɪnˈtɜːrprɪt/","اینتِرپریت","verb","تفسیر کردن","to explain meaning","Interpret the results carefully.","نتایج را با دقت تفسیر کن."],
      ["establish","/ɪˈstæblɪʃ/","اِستَبلِش","verb","تأسیس کردن","to create or start","They established a company.","آن‌ها شرکتی تأسیس کردند."],
      ["alternative","/ɔːlˈtɜːrnətɪv/","آلترنِتیو","noun","جایگزین","another choice","We need an alternative solution.","به راه‌حل جایگزینی نیاز داریم."],
      ["assumption","/əˈsʌmpʃən/","اَسامپشِن","noun","فرض","something accepted without proof","That assumption is wrong.","آن فرض اشتباه است."],
      ["emphasize","/ˈemfəsaɪz/","اِمفِسایز","verb","تأکید کردن","to give special importance","The report emphasizes education.","گزارش بر آموزش تأکید می‌کند."],
      ["outcome","/ˈaʊtkʌm/","اَوت‌کام","noun","نتیجه","the final result","We await the outcome.","منتظر نتیجه هستیم."],
      ["relevant","/ˈreləvənt/","رِلِوِنت","adjective","مرتبط","connected with the subject","Include relevant details.","جزئیات مرتبط را وارد کن."],
      ["accurate","/ˈækjərət/","اَکیورِت","adjective","دقیق","correct and without mistakes","The information is accurate.","اطلاعات دقیق است."],
      ["acquire","/əˈkwaɪər/","اَکوایِر","verb","کسب کردن","to gain knowledge or a skill","Children acquire language naturally.","کودکان زبان را به‌طور طبیعی یاد می‌گیرند."],
      ["adapt","/əˈdæpt/","اَدَپت","verb","سازگار شدن","to change to suit new conditions","We must adapt to change.","باید با تغییر سازگار شویم."],
      ["arise","/əˈraɪz/","اَرایز","verb","پیش آمدن","to happen or begin to exist","Problems may arise unexpectedly.","ممکن است مشکلات غیرمنتظره پیش بیایند."],
      ["circumstance","/ˈsɜːrkəmstæns/","سِرکِمستَنس","noun","شرایط","a fact or condition affecting a situation","The decision depends on the circumstances.","تصمیم به شرایط بستگی دارد."],
      ["derive","/dɪˈraɪv/","دِرایو","verb","استخراج کردن؛ ناشی شدن","to get something from a source","The word derives from Latin.","این واژه از لاتین گرفته شده است."],
      ["distinguish","/dɪˈstɪŋɡwɪʃ/","دیستینگویش","verb","تمایز قائل شدن","to recognize differences","Distinguish fact from opinion.","واقعیت را از نظر جدا کن."],
      ["evident","/ˈevɪdənt/","اِویدِنت","adjective","آشکار","clear and easy to see","The benefits are evident.","فواید آشکار هستند."],
      ["framework","/ˈfreɪmwɜːrk/","فِرِیم‌وِرک","noun","چارچوب","a basic structure for something","We need a clear framework.","به چارچوب روشنی نیاز داریم."],
      ["implement","/ˈɪmplɪment/","ایمپلیمِنت","verb","اجرا کردن","to put a plan into action","The school implemented a new policy.","مدرسه سیاست جدیدی را اجرا کرد."],
      ["justify","/ˈdʒʌstɪfaɪ/","جاستیفای","verb","توجیه کردن","to give a good reason for something","Can you justify your answer?","می‌توانی پاسخت را توجیه کنی؟"],
      ["monitor","/ˈmɑːnɪtər/","مانیتِر","verb","نظارت کردن","to watch and check something over time","Doctors monitor progress.","پزشکان روند پیشرفت را بررسی می‌کنند."],
      ["outweigh","/ˌaʊtˈweɪ/","اَوت‌وِی","verb","چربیدن","to be more important than something else","The advantages outweigh the risks.","مزایا بر خطرات می‌چربند."],
      ["retain","/rɪˈteɪn/","ریتِین","verb","حفظ کردن","to keep or continue to have something","It is difficult to retain new vocabulary.","حفظ واژگان جدید دشوار است."],
      ["valid","/ˈvælɪd/","وَلید","adjective","معتبر؛ منطقی","based on good reasons or evidence","That is a valid point.","این نکته معتبری است."]
    ],
    C1:[
      ["comprehensive","/ˌkɑːmprɪˈhensɪv/","کامپرِهِنسیو","adjective","جامع","including nearly all relevant details","The report provides a comprehensive analysis.","گزارش تحلیلی جامع ارائه می‌دهد."],
      ["ambiguous","/æmˈbɪɡjuəs/","اَمبیگیوئِس","adjective","مبهم، دوپهلو","having more than one possible meaning","The instructions were ambiguous.","دستورالعمل‌ها مبهم بودند."],
      ["undermine","/ˌʌndərˈmaɪn/","آندِرماین","verb","تضعیف کردن","to make someone or something weaker","Criticism can undermine confidence.","انتقاد می‌تواند اعتمادبه‌نفس را تضعیف کند."],
      ["inevitable","/ɪnˈevɪtəbəl/","اِنِوِیتِبُل","adjective","اجتناب‌ناپذیر","certain to happen and impossible to avoid","Change is inevitable.","تغییر اجتناب‌ناپذیر است."],
      ["persuasive","/pərˈsweɪsɪv/","پِرسوِیسیو","adjective","متقاعدکننده","good at making someone agree","She gave a persuasive argument.","او استدلالی متقاعدکننده ارائه کرد."],
      ["substantial","/səbˈstænʃəl/","سابستَنشِل","adjective","قابل‌توجه، چشمگیر","large in amount, value or importance","The project requires substantial investment.","این پروژه به سرمایه‌گذاری قابل‌توجه نیاز دارد."],
      ["subsequent","/ˈsʌbsɪkwənt/","سابسیکوِنت","adjective","بعدی","happening after something","The subsequent discussion was useful.","بحث بعدی مفید بود."],
      ["undoubtedly","/ʌnˈdaʊtɪdli/","آندَوتِدلی","adverb","بی‌تردید","certainly","She is undoubtedly talented.","او بی‌تردید بااستعداد است."],
      ["notion","/ˈnoʊʃən/","نوشِن","noun","مفهوم؛ تصور","an idea or belief","I reject that notion.","آن تصور را رد می‌کنم."],
      ["coherent","/koʊˈhɪrənt/","کوهیرِنت","adjective","منسجم","logical and well organized","The essay is coherent.","مقاله منسجم است."],
      ["allocate","/ˈæləkeɪt/","اَلُکِیت","verb","اختصاص دادن","to give for a purpose","They allocated more time.","آن‌ها زمان بیشتری اختصاص دادند."],
      ["controversial","/ˌkɑːntrəˈvɜːrʃəl/","کانترووِرشیِل","adjective","بحث‌برانگیز","causing disagreement","It is a controversial issue.","موضوع بحث‌برانگیزی است."],
      ["diminish","/dɪˈmɪnɪʃ/","دیمینیش","verb","کاهش یافتن","to become or make less","The pain diminished.","درد کاهش یافت."],
      ["explicit","/ɪkˈsplɪsɪt/","اکسپلیسیت","adjective","صریح","clear and direct","Give explicit instructions.","دستورالعمل‌های صریح بده."],
      ["facilitate","/fəˈsɪlɪteɪt/","فَسیلیتِیت","verb","تسهیل کردن","to make something easier","Technology facilitates learning.","فناوری یادگیری را آسان می‌کند."],
      ["convey","/kənˈveɪ/","کِن‌وِی","verb","منتقل کردن","to communicate an idea","Words convey meaning.","واژه‌ها معنا را منتقل می‌کنند."],
      ["advocate","/ˈædvəkeɪt/","اَدوکِیت","verb","حمایت کردن","to publicly support an idea","Many experts advocate early education.","بسیاری از متخصصان از آموزش زودهنگام حمایت می‌کنند."],
      ["alleviate","/əˈliːvieɪt/","اَلیویِیت","verb","تسکین دادن؛ کاهش دادن","to make a problem less severe","The policy may alleviate pressure.","سیاست ممکن است فشار را کاهش دهد."],
      ["compelling","/kəmˈpelɪŋ/","کِمپِلینگ","adjective","قانع‌کننده","very interesting or convincing","She presented a compelling argument.","او استدلالی قانع‌کننده ارائه کرد."],
      ["consecutive","/kənˈsekjətɪv/","کِنسِکیوتیو","adjective","متوالی","following one after another","It rained for three consecutive days.","سه روز متوالی باران بارید."],
      ["detrimental","/ˌdetrɪˈmentəl/","دِتریمِنتِل","adjective","زیان‌بار","causing harm or damage","Lack of sleep is detrimental to learning.","کمبود خواب برای یادگیری زیان‌بار است."],
      ["disseminate","/dɪˈsemɪneɪt/","دیسِمِنِیت","verb","منتشر کردن","to spread information widely","The group disseminates reliable information.","گروه اطلاعات قابل‌اعتماد منتشر می‌کند."],
      ["feasible","/ˈfiːzəbəl/","فیزِبُل","adjective","امکان‌پذیر","possible and practical to do","The proposal is financially feasible.","این پیشنهاد از نظر مالی امکان‌پذیر است."],
      ["inherent","/ɪnˈhɪrənt/","این‌هِرِنت","adjective","ذاتی","existing as a natural part of something","Every method has inherent limitations.","هر روشی محدودیت‌های ذاتی دارد."],
      ["intricate","/ˈɪntrɪkət/","اینتریکِت","adjective","پیچیده و پرجزئیات","having many small connected parts","The design is intricate.","طرح پیچیده و پرجزئیات است."],
      ["mitigate","/ˈmɪtɪɡeɪt/","میتیگِیت","verb","کاهش دادن شدت","to make something less harmful","Trees can mitigate urban heat.","درختان می‌توانند گرمای شهری را کاهش دهند."],
      ["prevalent","/ˈprevələnt/","پِرِوِلِنت","adjective","رایج","common in a particular place or time","The problem is prevalent.","این مشکل رایج است."],
      ["profound","/prəˈfaʊnd/","پروفاوند","adjective","عمیق؛ ژرف","very great or intense","The book had a profound effect.","کتاب تأثیر عمیقی داشت."],
      ["reinforce","/ˌriːɪnˈfɔːrs/","ری‌اینفورس","verb","تقویت کردن","to make an idea or feeling stronger","Examples reinforce the argument.","مثال‌ها استدلال را تقویت می‌کنند."],
      ["subtle","/ˈsʌtəl/","ساتِل","adjective","ظریف؛ نامحسوس","not obvious or easy to notice","There is a subtle difference.","تفاوت ظریفی وجود دارد."]
    ],
    C2:[
      ["meticulous","/məˈtɪkjələs/","مِتیکیولِس","adjective","بسیار دقیق","very careful about small details","She kept meticulous records.","او سوابق را با دقت موشکافانه نگه داشت."],
      ["ubiquitous","/juːˈbɪkwɪtəs/","یوبیکوئیتِس","adjective","همه‌جا حاضر","present or found everywhere","Smartphones have become ubiquitous.","گوشی‌های هوشمند همه‌جا فراگیر شده‌اند."],
      ["scrutinize","/ˈskruːtənaɪz/","اسکروتِنایز","verb","موشکافانه بررسی کردن","to examine something very carefully","The committee scrutinized the proposal.","کمیته پیشنهاد را موشکافانه بررسی کرد."],
      ["eloquent","/ˈeləkwənt/","اِلِکوِنت","adjective","شیوا و فصیح","able to express ideas clearly and effectively","He delivered an eloquent speech.","او سخنرانی شیوایی ارائه کرد."],
      ["pragmatic","/præɡˈmætɪk/","پِرَگمَتیک","adjective","عمل‌گرا","dealing with problems in a practical way","We need a pragmatic solution.","به راه‌حلی عمل‌گرایانه نیاز داریم."],
      ["resilient","/rɪˈzɪliənt/","ریزِیلیِنت","adjective","تاب‌آور","able to recover quickly from difficulties","The community proved resilient.","جامعه تاب‌آوری خود را نشان داد."],
      ["pervasive","/pərˈveɪsɪv/","پِروِیسیو","adjective","فراگیر","spreading throughout","Technology has a pervasive influence.","فناوری تأثیر فراگیری دارد."],
      ["scrupulous","/ˈskruːpjələs/","اِسکروپیولِس","adjective","بسیار دقیق و اصولی","very careful to do what is right","She is scrupulous about details.","او درباره جزئیات بسیار دقیق است."],
      ["exacerbate","/ɪɡˈzæsərbeɪt/","اِگزَسِربِیت","verb","تشدید کردن","to make a problem worse","Delays exacerbate the problem.","تأخیرها مشکل را تشدید می‌کنند."],
      ["nuanced","/ˈnuːɑːnst/","نیوانست","adjective","دارای ظرافت معنایی","showing subtle differences","It is a nuanced argument.","استدلال ظریفی است."],
      ["prerequisite","/ˌpriːˈrekwəzɪt/","پری‌رِکوِزیت","noun","پیش‌نیاز","something required beforehand","Practice is a prerequisite.","تمرین یک پیش‌نیاز است."],
      ["arbitrary","/ˈɑːrbɪtreri/","آربیتِرِری","adjective","دلبخواهی","based on personal choice","The decision seemed arbitrary.","تصمیم دلبخواهی به نظر می‌رسید."],
      ["plausible","/ˈplɔːzəbəl/","پلازیبُل","adjective","باورپذیر","seeming reasonable","That is a plausible explanation.","این توضیح باورپذیر است."],
      ["contemplate","/ˈkɑːntəmpleɪt/","کانتِمپلیت","verb","عمیقاً اندیشیدن","to think deeply","She contemplated the offer.","او درباره پیشنهاد عمیقاً فکر کرد."],
      ["discrepancy","/dɪˈskrepənsi/","دیسکِرِپِنسی","noun","مغایرت","a difference that should not exist","We found a discrepancy.","مغایرتی پیدا کردیم."],
      ["obsolete","/ˌɑːbsəˈliːt/","آبسِلیت","adjective","منسوخ","no longer used","This device is obsolete.","این دستگاه منسوخ است."],
      ["abstruse","/əbˈstruːs/","اَبستروس","adjective","دشوارفهم","difficult to understand","The article contains abstruse arguments.","مقاله استدلال‌های دشوارفهمی دارد."],
      ["acrimonious","/ˌækrɪˈmoʊniəs/","اَکری‌مونیِس","adjective","تلخ و پرتنش","angry and bitter in tone","The debate became acrimonious.","بحث تلخ و پرتنش شد."],
      ["assiduous","/əˈsɪdʒuəs/","اَسیدیوس","adjective","کوشا و پیگیر","showing great care and effort","Her assiduous work was rewarded.","کار پیگیرانه او نتیجه داد."],
      ["circumspect","/ˈsɜːrkəm spekt/","سِرکِم‌سپِکت","adjective","محتاط و سنجیده","careful to consider risks","Be circumspect when interpreting data.","هنگام تفسیر داده‌ها محتاط باش."],
      ["corroborate","/kəˈrɑːbəreɪt/","کِرابِرِیت","verb","تأیید و پشتیبانی کردن","to provide evidence that supports a claim","Research may corroborate the theory.","پژوهش ممکن است نظریه را تأیید کند."],
      ["disparate","/ˈdɪspərət/","دیسپِرِت","adjective","ناهمگون و متفاوت","very different from one another","The study combines disparate sources.","پژوهش منابع ناهمگونی را ترکیب می‌کند."],
      ["equivocal","/ɪˈkwɪvəkəl/","ایکوویکِل","adjective","دوپهلو و مبهم","open to more than one interpretation","His answer was equivocal.","پاسخ او دوپهلو بود."],
      ["exhaustive","/ɪɡˈzɔːstɪv/","اِگزاستیو","adjective","جامع و فراگیر","including every possible detail","The report provides an exhaustive review.","گزارش بررسی جامعی ارائه می‌دهد."],
      ["fastidious","/fæˈstɪdiəs/","فَستیدیِس","adjective","بسیار سخت‌گیر در جزئیات","giving great attention to detail","She is fastidious about grammar.","او درباره دستور زبان بسیار سخت‌گیر است."],
      ["incongruous","/ɪnˈkɑːŋɡruəs/","اینکانگروئِس","adjective","ناهمخوان","strange because of not matching","The building looked incongruous there.","ساختمان آنجا ناهمخوان به نظر می‌رسید."],
      ["indispensable","/ˌɪndɪˈspensəbəl/","ایندی‌سپِنسِبُل","adjective","ضروری و غیرقابل‌جایگزین","absolutely necessary","Trust is indispensable in teamwork.","اعتماد در کار گروهی ضروری است."],
      ["ostensible","/ɑːˈstensəbəl/","آستِنسِبُل","adjective","ظاهری؛ ادعایی","appearing to be true but possibly not","The ostensible reason was cost.","دلیل ظاهری، هزینه بود."],
      ["reconcile","/ˈrekənsaɪl/","رِکِن‌سایل","verb","آشتی دادن؛ سازگار کردن","to make two ideas or situations agree","It is hard to reconcile the findings.","سازگار کردن یافته‌ها دشوار است."],
      ["tenuous","/ˈtenjuəs/","تِنیوئِس","adjective","سست و ضعیف","weak or not well supported","The claim has tenuous support.","این ادعا پشتوانه ضعیفی دارد."]
    ]
  };

  const placement=[
    ["I ___ from Iran.",["am","is","are","be"],0,"A1","I با am می‌آید."],
    ["She ___ coffee every morning.",["drink","drinks","drinking","is drink"],1,"A1","در Present Simple برای he/she/it به فعل s اضافه می‌شود."],
    ["There ___ two books on the table.",["is","are","be","am"],1,"A1","برای اسم جمع از are استفاده می‌کنیم."],
    ["We ___ TV at the moment.",["watch","watches","are watching","watched"],2,"A1","at the moment نشانه Present Continuous است."],
    ["They ___ to the park yesterday.",["go","goes","went","gone"],2,"A2","yesterday به Past Simple نیاز دارد؛ شکل دوم go برابر went است."],
    ["I have lived here ___ 2021.",["for","since","during","from"],1,"A2","since با نقطه شروع زمان و for با مدت می‌آید."],
    ["This exercise is ___ than the last one.",["easy","easier","easiest","more easy"],1,"A2","مقایسه صفت کوتاه با er ساخته می‌شود."],
    ["You ___ wear a seat belt. It is the law.",["might","must","would","could"],1,"A2","must برای الزام قوی به‌کار می‌رود."],
    ["If it rains, we ___ at home.",["stay","stayed","will stay","would stay"],2,"B1","شرطی نوع اول: If + حال ساده، will + فعل ساده."],
    ["The emails ___ every morning.",["send","are sent","sent","are sending"],1,"B1","مجهول حال ساده: am/is/are + V3."],
    ["She asked me where I ___.",["live","do I live","lived","am living"],2,"B1","در reported question ترتیب خبری می‌آید و زمان معمولاً یک مرحله عقب می‌رود."],
    ["I enjoy ___ new languages.",["learn","to learning","learning","learned"],2,"B1","بعد از enjoy فعل ing می‌آید."],
    ["By the time we arrived, the film ___.",["started","has started","had started","was start"],2,"B2","اتفاقی که زودتر از یک اتفاق گذشته کامل شده: Past Perfect."],
    ["If I ___ you, I would apologize.",["am","was","were","would be"],2,"B2","در شرطی نوع دوم، If I were you ساختار معیار است."],
    ["Despite ___ tired, he continued working.",["be","being","was","to be"],1,"B2","بعد از حرف اضافه despite فعل ing می‌آید."],
    ["The proposal, ___ was revised twice, was accepted.",["who","where","which","whose"],2,"B2","برای اشاره به چیز در جمله‌واره موصولی توضیحی از which استفاده می‌شود."],
    ["Rarely ___ such dedication.",["I have seen","have I seen","I saw","did I have seen"],1,"C1","پس از قید منفی Rarely وارونگی رخ می‌دهد."],
    ["The policy is likely to ___ significant changes.",["bring about","look after","put up","come across"],0,"C1","bring about یعنی باعث شدن یا به وجود آوردن."],
    ["Had I known about the delay, I ___ earlier.",["would leave","left","would have left","will leave"],2,"C1","وارونگی شرطی نوع سوم: Had + subject + V3, would have + V3."],
    ["Her explanation was so ___ that nobody misunderstood it.",["ambiguous","lucid","reluctant","arbitrary"],1,"C1","lucid یعنی روشن و قابل‌فهم."],
    ["The findings lend ___ to the argument.",["credibility","credible","credibly","creditable"],0,"C2","lend credibility to یعنی اعتبار بخشیدن به."],
    ["His account was detailed, albeit not entirely ___.",["impeccable","impeccably","impeccability","impeccate"],0,"C2","بعد از entirely صفت impeccable لازم است."],
    ["The manager's response was deliberately ___.",["equivocal","equivocate","equivocation","equivocally"],0,"C2","بعد از was و قید deliberately صفت equivocal می‌آید."],
    ["No sooner ___ the announcement than the crowd erupted.",["they heard","had they heard","they had heard","did they hear"],1,"C2","No sooner در ابتدای جمله با وارونگی Past Perfect می‌آید."],
    ["Choose the best reply: 'Would you like some tea?'",["Yes, please.","I like tea yesterday.","No, I wouldn't like.","Tea is drink."],0,"A1","برای پذیرفتن مؤدبانه پیشنهاد می‌توان گفت Yes, please."],
    ["In the sentence 'The small cat is under the chair', what does 'under' show?",["time","place","reason","frequency"],1,"A1","under حرف اضافه مکان است و جای چیزی را نشان می‌دهد."],
    ["Choose the correct sentence.",["He don't play tennis.","He doesn't plays tennis.","He doesn't play tennis.","He not play tennis."],2,"A2","در منفی حال ساده با he از doesn't و فعل ساده استفاده می‌کنیم."],
    ["Read: 'Mina missed the bus, so she walked to school.' Why did Mina walk?",["She wanted exercise.","She missed the bus.","The school was closed.","She had no shoes."],1,"A2","علت در جمله با so بیان شده است: اتوبوس را از دست داد."],
    ["Choose the closest meaning of 'put off' in: 'They put off the meeting.'",["cancel forever","postpone","organise","attend"],1,"B1","put off یعنی به تعویق انداختن."],
    ["Read: 'Although the task was difficult, Reza completed it before the deadline.' What can we infer?",["He gave up.","He finished it on time.","The task was cancelled.","He started after the deadline."],1,"B1","عبارت before the deadline نشان می‌دهد کار به‌موقع تمام شده است."],
    ["Choose the sentence with the correct reported speech.",["She said she is tired yesterday.","She said that she was tired.","She said that was she tired.","She told that she tired."],1,"B2","در نقل قول غیرمستقیم معمولاً زمان یک مرحله به گذشته برمی‌گردد."],
    ["Which phrase best completes the sentence? 'The new evidence ___ serious doubts about the theory.'",["raises","does","puts","takes"],0,"B2","raise doubts یک هم‌آیی رایج به معنی ایجاد تردید است."],
    ["Choose the most precise word: 'The report offers a ___ account of the causes.'",["comprehensive","comprehensively","comprehension","comprehend"],0,"C1","پیش از اسم account به صفت comprehensive نیاز داریم."],
    ["Read: 'The results were promising, albeit preliminary.' What does 'albeit' mean?",["because","although","therefore","unless"],1,"C1","albeit یعنی اگرچه؛ برای بیان تضاد به کار می‌رود."],
    ["Which sentence uses 'mitigate' correctly?",["The team mitigated the risk by testing the system.","She mitigated a beautiful song.","He mitigated to the station.","They mitigated the answer yesterday."],0,"C2","mitigate به معنی کاهش دادن شدت یا اثر چیزی، مانند risk، است."],
    ["Choose the best completion: 'His conclusion was _____ by the available evidence.'",["borne out","broken down","put aside","taken over"],0,"C2","bear out یعنی تأیید یا پشتیبانی شدن توسط شواهد."]
  ];
  const extraWords={"A1":[["arrive","/əˈraɪv/","اِرایو","verb","رسیدن","to get to a place","We arrive at school at eight.","ما ساعت هشت به مدرسه می‌رسیم."],["clean","/kliːn/","کلین","adjective/verb","تمیز؛ تمیز کردن","not dirty; to make something clean","Please clean your desk.","لطفاً میزت را تمیز کن."],["choose","/tʃuːz/","چوز","verb","انتخاب کردن","to decide which thing you want","You can choose a book.","می‌توانی یک کتاب انتخاب کنی."],["delicious","/dɪˈlɪʃəs/","دِلیشِس","adjective","خوشمزه","having a very pleasant taste","The soup is delicious.","سوپ خوشمزه است."],["empty","/ˈempti/","اِمپتی","adjective","خالی","with nothing inside","The classroom is empty.","کلاس خالی است."],["invite","/ɪnˈvaɪt/","این‌وایت","verb","دعوت کردن","to ask someone to come somewhere","I want to invite my cousin.","می‌خواهم پسرعمویم را دعوت کنم."],["kitchen","/ˈkɪtʃɪn/","کیچِن","noun","آشپزخانه","a room where food is prepared","My mother is in the kitchen.","مادرم در آشپزخانه است."],["minute","/ˈmɪnɪt/","مینیت","noun","دقیقه","a unit of time equal to sixty seconds","Wait a minute, please.","لطفاً یک دقیقه صبر کن."],["popular","/ˈpɑːpjələr/","پاپیولِر","adjective","محبوب","liked by many people","Football is popular here.","فوتبال اینجا محبوب است."],["visit","/ˈvɪzɪt/","ویزیت","verb","دیدار کردن؛ بازدید کردن","to go and spend time with someone or somewhere","We visit our grandparents on Fridays.","جمعه‌ها به دیدن پدربزرگ و مادربزرگمان می‌رویم."]],"A2":[["advice","/ədˈvaɪs/","اَدوایس","noun","نصیحت؛ توصیه","an opinion about what someone should do","My teacher gave me useful advice.","معلمم توصیه مفیدی به من کرد."],["avoid","/əˈvɔɪd/","اَوُید","verb","اجتناب کردن","to stay away from something","Try to avoid making the same mistake.","سعی کن از تکرار همان اشتباه دوری کنی."],["comfortable","/ˈkʌmftərbəl/","کامفِرتِبِل","adjective","راحت","making you feel relaxed","These shoes are comfortable.","این کفش‌ها راحت‌اند."],["environment","/ɪnˈvaɪrənmənt/","اِن‌وایرِنمِنت","noun","محیط‌زیست؛ محیط","the natural world or the place around us","We should protect the environment.","باید از محیط‌زیست محافظت کنیم."],["experience","/ɪkˈspɪriəns/","اکسپیریِنس","noun","تجربه","knowledge gained by doing something","It was a great learning experience.","تجربه یادگیری خوبی بود."],["healthy","/ˈhelθi/","هِـلثی","adjective","سالم","good for your health","Walking is a healthy activity.","پیاده‌روی فعالیت سالمی است."],["instead","/ɪnˈsted/","اینستِد","adverb","در عوض","in place of someone or something","We stayed home instead of going out.","به‌جای بیرون رفتن در خانه ماندیم."],["lend","/lend/","لِند","verb","قرض دادن","to give something for a short time","Could you lend me your dictionary?","می‌توانی فرهنگ لغتت را به من قرض بدهی؟"],["notice","/ˈnoʊtɪs/","نوتیس","verb/noun","متوجه شدن؛ اطلاعیه","to see or become aware of something","Did you notice the small sign?","تابلوی کوچک را دیدی؟"],["prepare","/prɪˈper/","پریپِر","verb","آماده کردن","to make something ready","We need to prepare for the trip.","باید برای سفر آماده شویم."]],"B1":[["achieve","/əˈtʃiːv/","اَچیو","verb","دستیابی پیدا کردن","to succeed in doing or getting something","She worked hard to achieve her goal.","او برای رسیدن به هدفش سخت تلاش کرد."],["challenge","/ˈtʃælɪndʒ/","چَلِنج","noun/verb","چالش","something difficult that tests your ability","Learning a new language can be a challenge.","یادگیری زبان جدید می‌تواند چالش‌برانگیز باشد."],["confident","/ˈkɑːnfɪdənt/","کانفیدِنت","adjective","بااعتمادبه‌نفس","feeling sure about your abilities","Practice makes me more confident.","تمرین مرا بااعتمادبه‌نفس‌تر می‌کند."],["consequence","/ˈkɑːnsəkwens/","کانسِکوِنس","noun","پیامد","a result of an action or situation","Every decision has a consequence.","هر تصمیمی پیامدی دارد."],["efficient","/ɪˈfɪʃənt/","اِفیشِنت","adjective","کارآمد","working well without wasting time or energy","This is an efficient way to study.","این روش مطالعه کارآمدی است."],["encourage","/ɪnˈkɜːrɪdʒ/","اِنکِریج","verb","تشویق کردن","to give someone support or confidence","Good teachers encourage questions.","معلمان خوب پرسیدن سؤال را تشویق می‌کنند."],["independent","/ˌɪndɪˈpendənt/","ایندیپِندِنت","adjective","مستقل","able to do things without help","The course helps learners become independent.","این دوره به زبان‌آموزان کمک می‌کند مستقل شوند."],["opportunity","/ˌɑːpərˈtuːnəti/","آپِرتونِتی","noun","فرصت","a situation in which it is possible to do something","The project gave us an opportunity to cooperate.","این پروژه فرصتی برای همکاری به ما داد."],["persuade","/pərˈsweɪd/","پِرسوِید","verb","متقاعد کردن","to make someone agree to do or believe something","He persuaded me to join the club.","او مرا متقاعد کرد به باشگاه بپیوندم."],["reliable","/rɪˈlaɪəbəl/","ریلایِبِل","adjective","قابل اعتماد","able to be trusted","Use reliable sources for your research.","برای پژوهشت از منابع قابل اعتماد استفاده کن."]],"B2":[["ambiguous","/æmˈbɪɡjuəs/","اَمبیگیوِس","adjective","مبهم","having more than one possible meaning","The instructions were ambiguous.","دستورالعمل‌ها مبهم بودند."],["compelling","/kəmˈpelɪŋ/","کِمپِلینگ","adjective","قانع‌کننده؛ جذاب","very interesting or convincing","She presented a compelling argument.","او استدلال قانع‌کننده‌ای ارائه کرد."],["conventional","/kənˈvenʃənəl/","کِن‌وِنشِنِل","adjective","متعارف؛ سنتی","usual and widely accepted","They chose a conventional approach.","آن‌ها رویکردی متعارف انتخاب کردند."],["demonstrate","/ˈdemənstreɪt/","دِمِنستریت","verb","نشان دادن؛ اثبات کردن","to show clearly that something is true","The results demonstrate clear progress.","نتایج پیشرفت آشکاری را نشان می‌دهند."],["diverse","/daɪˈvɜːrs/","دایوِرس","adjective","متنوع","including many different types","The city has a diverse population.","این شهر جمعیتی متنوع دارد."],["implement","/ˈɪmplɪment/","ایمپلی‌مِنت","verb","اجرا کردن","to put a plan or decision into action","The school will implement a new programme.","مدرسه برنامه جدیدی را اجرا خواهد کرد."],["inevitable","/ɪnˈevɪtəbəl/","اینِوِیتِبِل","adjective","اجتناب‌ناپذیر","certain to happen","Some changes are inevitable.","برخی تغییرات اجتناب‌ناپذیرند."],["justify","/ˈdʒʌstɪfaɪ/","جاستیفای","verb","توجیه کردن","to give a good reason for something","Can you justify your conclusion?","می‌توانی نتیجه‌گیری‌ات را توجیه کنی؟"],["maintain","/meɪnˈteɪn/","مِینتِین","verb","حفظ کردن؛ ادامه دادن","to keep something at the same level or condition","It is hard to maintain concentration.","حفظ تمرکز دشوار است."],["significant","/sɪɡˈnɪfɪkənt/","سیگنیفیکِنت","adjective","قابل‌توجه؛ مهم","large or important enough to be noticed","The study found a significant difference.","پژوهش تفاوت قابل‌توجهی یافت."]],"C1":[["advocate","/ˈædvəkeɪt/","اَدوِکِیت","verb/noun","حمایت کردن؛ مدافع","to publicly support an idea or policy","Many researchers advocate open access.","بسیاری از پژوهشگران از دسترسی آزاد حمایت می‌کنند."],["coherent","/koʊˈhɪrənt/","کوهیرِنت","adjective","منسجم","logical and well organised","Your essay presents a coherent argument.","مقاله‌ات استدلالی منسجم ارائه می‌دهد."],["comprehensive","/ˌkɑːmprɪˈhensɪv/","کامپریهِنسِو","adjective","جامع","including all or nearly all important details","The report provides a comprehensive overview.","گزارش نمایی جامع ارائه می‌کند."],["controversial","/ˌkɑːntrəˈvɜːrʃəl/","کانترووِرشِل","adjective","بحث‌برانگیز","causing disagreement or public discussion","The proposal remains controversial.","این پیشنهاد همچنان بحث‌برانگیز است."],["facilitate","/fəˈsɪlɪteɪt/","فَسیلیتِیت","verb","تسهیل کردن","to make an action or process easier","Technology can facilitate communication.","فناوری می‌تواند ارتباط را تسهیل کند."],["fundamental","/ˌfʌndəˈmentəl/","فاندَمِنتِل","adjective","بنیادی","forming the necessary basis of something","Trust is fundamental to teamwork.","اعتماد برای کار گروهی بنیادی است."],["inherent","/ɪnˈhɪrənt/","این‌هِرِنت","adjective","ذاتی؛ نهفته","existing as a natural or permanent part","There are inherent risks in the method.","در این روش خطرهای ذاتی وجود دارد."],["mitigate","/ˈmɪtɪɡeɪt/","میتیگِیت","verb","کاهش دادن؛ تعدیل کردن","to make something harmful less serious","Trees can help mitigate urban heat.","درختان می‌توانند گرمای شهری را کاهش دهند."],["notion","/ˈnoʊʃən/","نوشِن","noun","تصور؛ مفهوم","an idea or belief about something","The notion deserves further examination.","این تصور شایسته بررسی بیشتر است."],["underlying","/ˌʌndərˈlaɪɪŋ/","آندِرلایینگ","adjective","زیربنایی؛ اساسی","real but not immediately obvious","We need to understand the underlying cause.","باید علت زیربنایی را درک کنیم."]],"C2":[["aberration","/ˌæbəˈreɪʃən/","اَبِرِیشِن","noun","ناهنجاری؛ انحراف","something that differs from what is normal","The result was an aberration rather than a trend.","این نتیجه انحرافی بود، نه یک روند."],["conundrum","/kəˈnʌndrəm/","کِناندِرَم","noun","معمای دشوار","a confusing and difficult problem","The researchers faced a methodological conundrum.","پژوهشگران با معمایی روش‌شناختی روبه‌رو شدند."],["disparate","/ˈdɪspərət/","دیسپِرِت","adjective","ناهمگون؛ متفاوت","very different and not easily compared","The study combined disparate sources of evidence.","این مطالعه منابع شواهد ناهمگون را ترکیب کرد."],["equivocal","/ɪˈkwɪvəkəl/","ایکووِکِل","adjective","دوپهلو؛ نامشخص","open to more than one interpretation","The evidence remains equivocal.","شواهد همچنان دوپهلو هستند."],["exacerbate","/ɪɡˈzæsərbeɪt/","اِگزَسِربِیت","verb","تشدید کردن","to make a problem or situation worse","Poor planning may exacerbate the problem.","برنامه‌ریزی ضعیف ممکن است مشکل را تشدید کند."],["incongruous","/ɪnˈkɑːŋɡruəs/","اینکانگروئِس","adjective","ناهمخوان؛ نامتناسب","strange because it does not fit its surroundings","The modern building looked incongruous nearby.","ساختمان مدرن در آن محیط نامتناسب به نظر می‌رسید."],["nuance","/ˈnuːɑːns/","نوآنس","noun","ظرافت معنایی","a small but important difference","Translation must preserve every nuance.","ترجمه باید هر ظرافت معنایی را حفظ کند."],["ostensibly","/ɑːˈstensəbli/","آستِنسِبلی","adverb","ظاهراً","apparently, but perhaps not actually","The policy was ostensibly designed to help.","این سیاست ظاهراً برای کمک طراحی شده بود."],["pervasive","/pərˈveɪsɪv/","پِروِیسیو","adjective","فراگیر","present or noticeable throughout something","Digital technology has become pervasive.","فناوری دیجیتال فراگیر شده است."],["scrutinise","/ˈskruːtənaɪz/","اسکروتِنایز","verb","موشکافانه بررسی کردن","to examine something very carefully","Editors scrutinise every claim.","ویراستاران هر ادعایی را موشکافانه بررسی می‌کنند."]]};
  const extraExamQuestions=[["She ___ to music while she studies.",["listen","listens","is listen","listening"],1,"در Present Simple برای he/she/it به فعل s اضافه می‌شود."],["We ___ dinner when the lights went out.",["had","were having","have had","are having"],1,"عمل در جریان گذشته با Past Continuous می‌آید."],["I have known her ___ five years.",["since","for","from","during"],1,"for مدت زمان را نشان می‌دهد."],["The new library ___ next month.",["opens","will be opened","opened","has opening"],1,"مجهول آینده با will be + V3 ساخته می‌شود."],["If I ___ you, I would ask for clarification.",["am","was","were","be"],2,"در شرطی فرضی، If I were you ساختار رایج است."],["He asked me where I ___.",["live","lived","do live","am live"],1,"در نقل سؤال ترتیب خبری به کار می‌رود."],["There is ___ useful information in this report.",["many","a few","a lot of","several"],2,"information غیرقابل‌شمارش است."],["By the time we arrived, the film ___.",["started","has started","had started","starts"],2,"Past Perfect برای اتفاق زودتر در گذشته است."],["The woman ___ spoke to us was very helpful.",["which","whose","who","where"],2,"برای اشاره به شخص از who استفاده می‌شود."],["You ___ use your phone during the exam.",["mustn't","don't have","should to","couldn't to"],0,"mustn't ممنوعیت را بیان می‌کند."]];
  const vocabularyExamQuestions=[["What does 'borrow' mean?",["to give something forever","to take something and return it later","to buy something new","to break something"],1,"borrow یعنی چیزی را موقتاً گرفتن و پس دادن."],["Which word means 'a chance to do something'?",["opportunity","consequence","environment","advice"],0,"opportunity یعنی فرصت."],["Choose the opposite of 'empty'.",["quiet","full","clean","weak"],1,"متضاد empty واژه full است."],["A person who is 'confident' feels ___.",["sure about their abilities","afraid of every task","unable to decide","always tired"],0,"confident یعنی بااعتمادبه‌نفس."],["What does 'maintain' mean?",["to forget completely","to keep at the same level","to remove quickly","to explain briefly"],1,"maintain یعنی حفظ کردن."],["Which word means 'to examine very carefully'?",["invite","scrutinise","achieve","lend"],1,"scrutinise یعنی موشکافانه بررسی کردن."],["The closest meaning of 'inevitable' is ___.",["impossible to notice","certain to happen","easy to avoid","rarely useful"],1,"inevitable یعنی اجتناب‌ناپذیر."],["Which word describes a place full of people?",["crowded","reliable","comfortable","independent"],0,"crowded یعنی شلوغ."],["What is the noun form of 'decide'?",["decision","decisive","decidingly","decided"],0,"اسم decide، decision است."],["Which word means 'to make a problem worse'?",["facilitate","mitigate","exacerbate","justify"],2,"exacerbate یعنی تشدید کردن."]];

  const exams=[
    ["She ___ in London since 2020.",["lives","lived","has lived","is living"],2,"Present Perfect با since برای بازه‌ای که تا حال ادامه دارد."],
    ["When I arrived, they ___ dinner.",["had","were having","have","are having"],1,"Past Continuous برای کاری که هنگام رسیدن در جریان بود."],
    ["If I had studied, I ___ the exam.",["will pass","would pass","would have passed","passed"],2,"Third Conditional: If + Past Perfect, would have + V3."],
    ["The letter ___ yesterday.",["sent","was sent","is sending","has send"],1,"مجهول گذشته: was/were + قسمت سوم فعل."],
    ["He suggested ___ earlier.",["leave","to leave","leaving","left"],2,"بعد از suggest معمولاً فعل ing می‌آید."],
    ["By next June, she ___ here for ten years.",["works","will have worked","has worked","worked"],1,"Future Perfect برای کامل شدن تا زمان مشخص آینده."],
    ["I wish I ___ more free time.",["have","had","will have","am having"],1,"wish + Past Simple برای آرزوی غیرواقعی در زمان حال."],
    ["The man ___ car was stolen called the police.",["who","which","whose","where"],2,"whose مالکیت را نشان می‌دهد."],
    ["You ___ have told me; I could have helped.",["should","must","can","may"],0,"should have + V3 برای انتقاد یا پشیمانی درباره گذشته."],
    ["Not only ___ late, but he also forgot the documents.",["he was","was he","he is","is he"],1,"پس از Not only در ابتدای جمله، وارونگی رخ می‌دهد."]
  ];
  const listeningSets=[
    {title:"At the café",level:"A1",lines:[
      ["Emma","Hi, Daniel. Is this seat free?"],["Daniel","Yes, of course. Are you waiting for someone?"],
      ["Emma","I am meeting my sister, but her bus is late."],["Daniel","Would you like to order something while you wait?"],
      ["Emma","Yes, please. Can I have a cup of tea and a cheese sandwich?"],["Daniel","Good choice. I usually get coffee here. It is very good."],
      ["Emma","Do you come here often?"],["Daniel","Almost every Friday. It is quiet, and the staff are friendly."],
      ["Emma","Oh, there is my sister. Thanks for the conversation!"],["Daniel","You are welcome. Enjoy your afternoon!"]
    ],qs:[
      ["Why is Emma waiting?",["Her sister is late — خواهرش دیر کرده","Her friend is working — دوستش سر کار است","Her bus is late — اتوبوس خودش دیر کرده"],0,"اتوبوس خواهر Emma دیر کرده است."],
      ["What does Emma order?",["Coffee and cake — قهوه و کیک","Tea and a cheese sandwich — چای و ساندویچ پنیر","Juice and salad — آبمیوه و سالاد"],1,"او چای و ساندویچ پنیر سفارش می‌دهد."],
      ["What does Daniel usually drink?",["Tea — چای","Juice — آبمیوه","Coffee — قهوه"],2,"Daniel معمولاً قهوه می‌گیرد."],
      ["When does Daniel visit the café?",["Every Friday — هر جمعه","Every Monday — هر دوشنبه","Every evening — هر عصر"],0,"او تقریباً هر جمعه به کافه می‌آید."]
    ]},
    {title:"Making weekend plans",level:"A2",lines:[
      ["Lily","Have you decided what to do this weekend?"],["Sam","Not yet. I wanted to go hiking, but it may rain on Saturday."],
      ["Lily","We could visit the science museum. There is a new exhibition about space."],["Sam","That sounds interesting. Is it open on Sunday?"],
      ["Lily","Yes. It opens at ten, and the guided tour starts at eleven thirty."],["Sam","How much are the tickets?"],
      ["Lily","Students pay half price, but we need our school cards."],["Sam","I will bring mine. Shall we meet outside at half past ten?"],
      ["Lily","Perfect. We can have lunch nearby after the tour."],["Sam","I will check the bus times and message you tonight."]
    ],qs:[
      ["Why does Sam change his original plan?",["Rain is expected — انتظار باران می‌رود","He has homework — تکلیف دارد","The trail is closed — مسیر بسته است"],0,"احتمال باران برنامه پیاده‌روی را تغییر می‌دهد."],
      ["What is the exhibition about?",["Ancient history — تاریخ باستان","Space — فضا","Modern art — هنر مدرن"],1,"نمایشگاه درباره فضاست."],
      ["When does the guided tour start?",["At ten — ساعت ده","At ten thirty — ده و نیم","At eleven thirty — یازده و نیم"],2,"تور ساعت ۱۱:۳۰ شروع می‌شود."],
      ["What will Sam do tonight?",["Buy lunch — ناهار بخرد","Check the bus times — زمان اتوبوس را بررسی کند","Visit the museum — به موزه برود"],1,"او زمان اتوبوس‌ها را بررسی می‌کند."]
    ]},
    {title:"A school project",level:"B1",lines:[
      ["Nora","We need to finish our presentation about renewable energy by Thursday."],["Alex","I collected information about solar and wind power, but I am not sure how to organise it."],
      ["Nora","Let's explain why clean energy matters, then compare the two sources."],["Alex","Solar panels work well in sunny areas, while wind turbines need steady wind."],
      ["Nora","We should mention disadvantages too. Solar panels can be expensive to install."],["Alex","Wind farms may affect the landscape and produce noise for nearby residents."],
      ["Nora","I can create the slides if you prepare a comparison chart."],["Alex","I will do that tonight. We should include reliable sources."],
      ["Nora","Let's meet in the library tomorrow to practise and check the timing."],["Alex","Good idea. I think we can make the presentation clear and balanced."]
    ],qs:[
      ["What is the deadline?",["Wednesday — چهارشنبه","Thursday — پنجشنبه","Friday — جمعه"],1,"مهلت ارائه پنجشنبه است."],
      ["What will Nora prepare?",["The slides — اسلایدها","The chart — نمودار","The source list — منابع"],0,"Nora اسلایدها را آماده می‌کند."],
      ["What is one disadvantage of solar panels?",["They need steady wind — باد ثابت لازم دارند","They are expensive to install — نصبشان گران است","They make too much noise — صدای زیادی دارند"],1,"هزینه نصب پنل‌های خورشیدی بالاست."],
      ["Where will they meet?",["At the library — کتابخانه","At a café — کافه","At the school gate — جلوی مدرسه"],0,"قرار است در کتابخانه تمرین کنند."]
    ]},
    {title:"A job interview",level:"B2",lines:[
      ["Interviewer","Good morning, Priya. What attracted you to this position?"],["Priya","It combines problem solving with teamwork, and I enjoy learning new technologies."],
      ["Interviewer","Can you describe a difficult project you worked on?"],["Priya","Our team had a tight deadline. I divided the work into smaller tasks and arranged short check-ins."],
      ["Interviewer","How did you handle disagreements?"],["Priya","I encouraged everyone to explain their concerns. We compared the evidence and chose a solution that met our goals."],
      ["Interviewer","What skill would you like to develop?"],["Priya","I want to improve my presentation skills, especially when explaining technical ideas to non-experts."],
      ["Interviewer","Do you have any questions about the team?"],["Priya","How does the team share feedback and support professional development?"],
      ["Interviewer","We hold monthly reviews and offer training. We will be in touch next week."]
    ],qs:[
      ["Why is Priya interested in the position?",["It combines problem solving and teamwork — ترکیب حل مسئله و کار تیمی","It requires no learning — نیازی به یادگیری ندارد","It is close to home — نزدیک خانه است"],0,"او از ترکیب حل مسئله و کار تیمی خوشش می‌آید."],
      ["How did she manage the deadline?",["She worked alone — تنها کار کرد","She divided work into smaller tasks — کار را خرد کرد","She changed the deadline — مهلت را تغییر داد"],1,"او کار را به وظایف کوچک تقسیم کرد."],
      ["How did the team resolve disagreements?",["By ignoring concerns — نادیده گرفتن نگرانی‌ها","By comparing evidence and goals — مقایسه شواهد و اهداف","By voting without discussion — رأی‌گیری بدون بحث"],1,"آن‌ها نگرانی‌ها و شواهد را بررسی کردند."],
      ["Which skill does Priya want to improve?",["Presentation skills — مهارت ارائه","Programming speed — سرعت برنامه‌نویسی","Time management — مدیریت زمان"],0,"او می‌خواهد مهارت ارائه را بهتر کند."]
    ]},
    {title:"Designing a sustainable city",level:"C1",lines:[
      ["Maya","The city is growing rapidly, but our transport system has not kept pace with the population."],["Owen","Expanding roads alone could encourage more driving and make congestion worse."],
      ["Maya","We should prioritise reliable public transport, safe cycling routes, and walkable neighbourhoods."],["Owen","That could improve public health, although the initial investment would be substantial."],
      ["Maya","We should compare those costs with the long-term effects of pollution, traffic injuries, and lost working hours."],["Owen","We also need to consult residents. A plan may not work for people with limited mobility."],
      ["Maya","Accessibility should be part of the design from the beginning, not added as an afterthought."],["Owen","We could test the idea in one district and collect feedback before expanding it."],
      ["Maya","A pilot programme would help us identify unexpected problems."],["Owen","Then our proposal needs measurable targets, a realistic budget, and a clear evaluation plan."]
    ],qs:[
      ["What is the concern about expanding roads?",["It may increase driving and congestion — ممکن است رانندگی و ترافیک را بیشتر کند","It reduces pollution immediately — فوراً آلودگی را کم می‌کند","It improves every bus route — همه مسیرهای اتوبوس را بهتر می‌کند"],0,"Owen درباره افزایش رانندگی و ترافیک هشدار می‌دهد."],
      ["Why consult residents with limited mobility?",["Their needs must be considered — نیازهایشان باید در نظر گرفته شود","They should avoid transport — باید از حمل‌ونقل دوری کنند","They do not use public spaces — از فضاهای عمومی استفاده نمی‌کنند"],0,"او بر دسترس‌پذیری برای همه تأکید دارد."],
      ["What is the purpose of a pilot programme?",["To test the plan and find problems — آزمایش طرح و یافتن مشکلات","To avoid feedback — جلوگیری از بازخورد","To replace the budget — جایگزینی بودجه"],0,"طرح آزمایشی مشکلات احتمالی را روشن می‌کند."],
      ["What should the proposal include?",["Only attractive images — فقط تصاویر زیبا","Targets, budget, and evaluation — هدف، بودجه و ارزیابی","A promise without evidence — وعده بدون شواهد"],1,"سه مورد در جمله پایانی ذکر می‌شوند."]
    ]},
    {title:"Research and reliable evidence",level:"C2",lines:[
      ["Dr. Lee","The preliminary results look promising, but I would hesitate to draw a firm conclusion from such a small sample."],["Professor Grant","That is sensible. A noticeable pattern does not necessarily establish a meaningful effect."],
      ["Dr. Lee","We should examine how participants were recruited. The sample may overrepresent people already interested in the subject."],["Professor Grant","Exactly. That would introduce selection bias and limit how widely we can generalise the findings."],
      ["Dr. Lee","I suggest repeating the study with a more diverse group and publishing the method in advance."],["Professor Grant","Pre-registration helps distinguish planned analyses from explanations developed after seeing the results."],
      ["Dr. Lee","We should report uncertainty intervals. A single average could conceal substantial variation."],["Professor Grant","Transparency will clarify precisely what the findings can and cannot support."],
      ["Dr. Lee","Our report should separate observed results, limitations, and questions requiring further investigation."],["Professor Grant","Strong research is not about sounding certain; it is about matching claims to evidence."]
    ],qs:[
      ["Why is Dr. Lee cautious?",["The sample is small — نمونه کوچک است","The report is too long — گزارش طولانی است","The topic is unimportant — موضوع بی‌اهمیت است"],0,"او به اندازه کوچک نمونه اشاره می‌کند."],
      ["What could cause selection bias?",["Recruiting people already interested — انتخاب افراد علاقه‌مند از قبل","Publishing the method — انتشار روش","Reporting uncertainty — گزارش عدم قطعیت"],0,"نمونه ممکن است افراد علاقه‌مند را بیش از حد شامل شود."],
      ["What is the purpose of pre-registration?",["To hide the method — پنهان کردن روش","To distinguish planned analyses from later explanations — تمایز تحلیل‌های از پیش تعیین‌شده","To guarantee positive results — تضمین نتیجه مثبت"],1,"ثبت قبلی تحلیل‌های برنامه‌ریزی‌شده را مشخص می‌کند."],
      ["What is the central message?",["Confidence matters more than evidence — قطعیت مهم‌تر از شواهد است","Claims should match evidence — ادعاها باید با شواهد هماهنگ باشند","Research should avoid limitations — پژوهش نباید محدودیت داشته باشد"],1,"جمله پایانی بر هماهنگی ادعا و شواهد تأکید دارد."]
    ]}
    ,{title:"The lost backpack",level:"A2",lines:[["Mia","I think I left my backpack on the bus this morning."],["Noah","Have you contacted the bus company yet?"],["Mia","Yes. They asked for the route number."],["Noah","Do you remember which bus you took?"],["Mia","The number 24. I got off near the sports centre at eight fifteen."],["Noah","What was inside it?"],["Mia","My notebook, a water bottle, a blue pencil case, and a library book."],["Noah","You should contact the library too."],["Mia","The bus company said they would call if they found it."],["Noah","I hope you get it back soon."]],qs:[["Where did Mia leave her backpack?",["On the bus — داخل اتوبوس","At the library — در کتابخانه","At the sports centre — مرکز ورزشی"],0,"او کوله‌پشتی را در اتوبوس جا گذاشته است."],["Which bus did she take?",["14","24","42"],1,"اتوبوس شماره ۲۴ بود."],["What colour was the pencil case?",["Red — قرمز","Green — سبز","Blue — آبی"],2,"جامدادی آبی بود."],["What will the bus company do?",["Call if they find it — در صورت پیدا کردن تماس می‌گیرد","Send a new bag — کیف جدید می‌فرستد","Visit her school — به مدرسه می‌رود"],0,"شرکت در صورت پیدا کردن تماس می‌گیرد."]]} 
    ,["Choose the closest meaning of \"reliable\".",["easy to understand","able to be trusted","very expensive","quick to change"],1,"B1","reliable یعنی قابل اعتماد است.","واژگان"],
    ["The word \"purchase\" is closest in meaning to ___.",["borrow","buy","sell","repair"],1,"A2","purchase رسمی‌تر از buy و به معنی خریدن است.","واژگان"],
    ["Which word is the opposite of \"scarce\"?",["rare","limited","abundant","small"],2,"C1","abundant متضاد scarce و به معنی فراوان است.","واژگان"],
    ["In this sentence, \"reluctant\" means: She was reluctant to speak.",["eager","unwilling","prepared","pleased"],1,"B2","reluctant یعنی بی‌میل یا مردد.","واژگان"],
    ["Read: \"Mina usually cycles to school. Today, however, it is raining, so her father is driving her.\" How does Mina usually get to school?",["By car","By bus","By bicycle","On foot"],2,"A2","در متن گفته شده usually cycles؛ یعنی معمولاً با دوچرخه می‌رود.","درک مطلب"],
    ["Read: \"The library will close at 6 p.m. on Friday because of a staff meeting. Books can still be returned through the box outside.\" Why will the library close early?",["A public holiday","A staff meeting","Bad weather","Repairs"],1,"B1","علت تعطیلی زودهنگام، جلسه کارکنان است.","درک مطلب"],
    ["Read: \"Although the study involved only a small group, its findings may help researchers design a larger experiment.\" What is the main point?",["The study proves everything","The findings may guide future research","The experiment has been cancelled","The group was very large"],1,"C1","یافته‌های مطالعه می‌توانند به طراحی پژوهش بزرگ‌تر کمک کنند.","درک مطلب"],
    ["Read: \"The company postponed the launch, not because the product was faulty, but because its accessibility features required further testing.\" Why was the launch postponed?",["The product was broken","The team lacked funding","Accessibility features needed more testing","Customers rejected it"],2,"C2","متن صریحاً نیاز به آزمایش بیشتر قابلیت‌های دسترس‌پذیری را بیان می‌کند.","درک مطلب"],
    ["You arrive late to a meeting. What is the most appropriate response?",["Never mind.","I apologise for being late.","You are late too.","It doesn't matter what time."],1,"B1","برای عذرخواهی رسمی و مؤدبانه از I apologise for being late استفاده می‌شود.","کاربرد زبان"],
    ["A friend says, \"Would you mind opening the window?\" What do they want?",["You to close the door","You to open the window","You to leave","You to turn off the light"],1,"A2","Would you mind...? درخواست مؤدبانه است.","کاربرد زبان"],
    ["Which response politely disagrees in a discussion?",["That's nonsense.","I see your point, but I have a different view.","You are completely wrong.","I don't care."],1,"B2","این عبارت مخالفت محترمانه را نشان می‌دهد.","کاربرد زبان"],
    ["Which sentence best expresses a cautious conclusion based on limited evidence?",["This proves the theory beyond doubt.","The theory is unquestionably correct.","The evidence appears to suggest a possible link.","There is no need for further investigation."],2,"C2","appears to suggest و possible نشان‌دهنده نتیجه‌گیری محتاطانه‌اند.","کاربرد زبان"]  ,
    {title:"A new classmate",level:"A1",lines:[["Tom","Hello. Are you new in this class?"],["Sara","Yes, I am. My name is Sara."],["Tom","Nice to meet you, Sara. Where are you from?"],["Sara","I am from Spain, but I live here now."],["Tom","Do you like our school?"],["Sara","Yes. The teachers are kind, and the library is great."],["Tom","Would you like to sit with us at lunch?"],["Sara","That would be lovely. Thank you."]],qs:[["Who is new in the class?",["Sara","Tom","The teacher"],0,"Sara تازه‌وارد کلاس است."],["Where is Sara from?",["Italy","Spain","France"],1,"او اهل اسپانیاست."],["What does Tom invite Sara to do?",["Go to the library","Sit with them at lunch","Visit his home"],1,"Tom او را به ناهار خوردن با گروه دعوت می‌کند."]]},
    {title:"Planning a birthday surprise",level:"A2",lines:[["Ella","We should plan something special for Ben's birthday."],["Noah","How about a picnic in the park on Sunday?"],["Ella","Good idea, but we need to check the weather first."],["Noah","I can bring sandwiches and fruit."],["Ella","I will make a small cake. Can you invite our friends?"],["Noah","Of course. I will send them a message tonight."],["Ella","Let's meet at the park entrance at eleven."],["Noah","Perfect. We should keep it a surprise."]],qs:[["When is the picnic planned?",["Saturday","Sunday","Monday"],1,"قرار است یکشنبه برگزار شود."],["What will Ella make?",["A cake","Sandwiches","A fruit salad"],0,"Ella یک کیک درست می‌کند."],["What will Noah do tonight?",["Check the weather","Buy a present","Message their friends"],2,"او برای دوستان پیام می‌فرستد."]]},
    {title:"Choosing a school project",level:"B1",lines:[["Hana","We need a topic for our science project. Any ideas?"],["Leo","We could investigate how different materials keep water warm."],["Hana","That is practical. We should use the same amount of water in each test."],["Leo","Agreed. We also need to measure the temperature at regular intervals."],["Hana","I can prepare the equipment and record the results."],["Leo","I will write the method and explain why we chose those materials."],["Hana","Let's repeat each test to make the results more reliable."],["Leo","Good point. Repeating it should help us spot unusual results."]],qs:[["What will the students investigate?",["How materials keep water warm","How plants grow","How much water people drink"],0,"موضوع پروژه حفظ گرمای آب توسط مواد مختلف است."],["What will Hana do?",["Write the method","Prepare equipment and record results","Present the conclusion"],1,"Hana تجهیزات را آماده و نتایج را ثبت می‌کند."],["Why repeat each test?",["To save time","To make the results more reliable","To use less equipment"],1,"تکرار آزمایش به قابل‌اعتمادتر شدن نتایج کمک می‌کند."]]},
    {title:"Remote teamwork",level:"B2",lines:[["Ava","Our design team is spread across three time zones, so meetings are difficult to arrange."],["Mason","We could rely more on shared documents and record short updates."],["Ava","That would give everyone time to respond without interrupting their working day."],["Mason","We should still schedule one meeting each week for decisions that need discussion."],["Ava","Agreed. Let's also make responsibilities and deadlines visible to the whole team."],["Mason","I can set up a project board and add a brief summary after each meeting."],["Ava","Please include a place for questions, so people can raise issues early."],["Mason","I will do that. Clear communication should prevent small problems from growing."]],qs:[["What makes meetings difficult?",["Different time zones","A lack of computers","Too many project boards"],0,"اعضای تیم در سه منطقه زمانی متفاوت هستند."],["What does Mason suggest?",["More frequent long meetings","Shared documents and recorded updates","Working without deadlines"],1,"او استفاده بیشتر از اسناد مشترک و پیام‌های ضبط‌شده را پیشنهاد می‌دهد."],["What is the purpose of the project board?",["To make responsibilities and deadlines clear","To replace all communication","To evaluate employees"],0,"تابلو پروژه مسئولیت‌ها و مهلت‌ها را شفاف می‌کند."]]},
    {title:"Restoring a historic building",level:"C1",lines:[["Architect","The proposal aims to modernise the building without erasing its historical character."],["Planner","That balance will require careful choices about which features can be adapted."],["Architect","We should preserve the original façade and restore the timber where possible."],["Planner","What about accessibility? The current entrance is difficult for some visitors."],["Architect","A discreet ramp could improve access while respecting the original design."],["Planner","We should consult conservation specialists before finalising the materials."],["Architect","And local residents should have an opportunity to comment on the plans."],["Planner","Then the final report can explain how heritage, access, and long-term maintenance were considered."]],qs:[["What is the main aim of the proposal?",["To demolish the building","To modernise it while preserving its character","To turn it into a private home"],1,"هدف، نوسازی همراه با حفظ ویژگی تاریخی ساختمان است."],["Why is a ramp suggested?",["To improve accessibility","To change the façade","To reduce maintenance"],0,"رمپ دسترسی بازدیدکنندگان را بهتر می‌کند."],["Who should be consulted?",["Only tourists","Conservation specialists and local residents","Only construction workers"],1,"متخصصان حفاظت و ساکنان محلی باید نظر بدهند."]]},
    {title:"Interpreting conflicting findings",level:"C2",lines:[["Researcher","Two recent studies appear to reach different conclusions about the same intervention."],["Editor","Before treating them as contradictory, we should compare their methods and assumptions."],["Researcher","One study measured short-term outcomes, whereas the other followed participants for several years."],["Editor","That difference alone could account for some of the apparent disagreement."],["Researcher","Their samples also differed, and one analysis excluded participants who did not complete every session."],["Editor","That exclusion may have introduced attrition bias, particularly if withdrawals were not random."],["Researcher","We should present the limitations and avoid combining the results without qualification."],["Editor","Precisely. A careful synthesis explains the conditions under which each finding may hold."]],qs:[["Why might the studies appear to disagree?",["They measured outcomes over different periods","They used identical methods","One study had no participants"],0,"یکی پیامد کوتاه‌مدت و دیگری پیامد چندساله را سنجیده است."],["What concern is raised about excluding participants?",["It may introduce attrition bias","It guarantees accuracy","It removes all uncertainty"],0,"حذف افرادی که جلسات را کامل نکرده‌اند ممکن است سوگیری ریزش ایجاد کند."],["What should a careful synthesis do?",["Combine all results without explanation","Explain the conditions and limitations of findings","Choose the newest study automatically"],1,"ترکیب دقیق باید شرایط و محدودیت یافته‌ها را توضیح دهد."]]}];

  let userLevel=localStorage.getItem("eh_level")||"B1";
  let activeUtterance=null;
  let activeAudio=null;
  let audioRunId=0;
  const bilingualTitles={"مکالمه":"Speaking","گرامر":"Grammar","واژگان":"Vocabulary","درک مطلب":"Reading","شنیداری":"Listening","تلفظ":"Pronunciation","نوشتن":"Writing","کارگاه نوشتن":"Writing Workshop","آزمون‌ها":"Tests","آزمون جامع گرامر":"Grammar Test","آزمون تعیین سطح (Placement Test) CEFR":"CEFR Placement Test","پیشرفت من":"My Progress","پروفایل من":"My Profile","سؤال‌های شنیداری":"Listening Questions","سؤال‌های درک مطلب":"Reading Questions","تمرین مکالمه و پاسخ آزاد":"Speaking Practice","تمرین تلفظ":"Pronunciation Practice"};
  function panel(title,intro,html){
    const english=bilingualTitles[title]||"";
    const displayTitle=english?title+" ("+english+")":title;
    $("#page-heading").textContent=displayTitle;$("#current-section").textContent=displayTitle;
    $(".content-grid").innerHTML='<section class="learn-panel"><h2>'+esc(displayTitle)+'</h2><p class="learn-muted">'+esc(intro||"")+'</p>'+html+'</section>';
    $(".welcome-section").style.display="none";$(".stats-grid").style.display="none";
    document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===window.__ehPage));
  }
  async function saveAttempt(key,score,total,correct,answers){
    try{const u=await db().auth.getUser();if(!u.data.user)return;const {error}=await db().from("quiz_attempts").insert({user_id:u.data.user.id,quiz_key:key,score,total_questions:total,correct_answers:correct,answers});if(error)throw error;}catch(e){console.warn("Could not save quiz:",e);}
  }
  async function saveLesson(module,key,score=100){
    try{const u=await db().auth.getUser();if(!u.data.user)return;const {error}=await db().from("lesson_completions").upsert({user_id:u.data.user.id,module,lesson_key:key,score},{onConflict:"user_id,module,lesson_key"});if(error)throw error;}catch(e){console.warn("Could not save lesson:",e);}
  }
  async function saveLevel(level){
    userLevel=level;localStorage.setItem("eh_level",level);
    try{const u=await db().auth.getUser();if(!u.data.user)return;const {error}=await db().from("profiles").upsert({id:u.data.user.id,target_level:level},{onConflict:"id"});if(error)console.warn("Level save failed:",error);}catch(e){console.warn("Level save failed:",e);}
  }
  async function loadLevel(){
    try{const u=await db().auth.getUser();if(!u.data.user)return;const {data,error}=await db().from("profiles").select("target_level").eq("id",u.data.user.id).maybeSingle();if(!error&&levels.includes(data?.target_level)){userLevel=data.target_level;localStorage.setItem("eh_level",userLevel);}}catch(e){console.warn("Level load failed:",e);}
  }
  async function askAI(task,text,extra={}){
    const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({task,text,level:userLevel,...extra})});
    let j={};try{j=await r.json();}catch{}
    if(!r.ok)throw new Error(j.error||"ارتباط با هوش مصنوعی برقرار نشد.");
    if(typeof j.answer!=="string"||!j.answer.trim())throw new Error("پاسخ خالی از هوش مصنوعی دریافت شد.");
    return j.answer;
  }
  function showFeedback(target,answer){target.innerHTML='<div class="learn-result feedback-block">'+esc(answer).replace(/\n/g,"<br>")+'</div>';}
  function stopAudio(){
    audioRunId++;
    const synth=window.speechSynthesis;
    if(synth)try{synth.cancel();synth.resume();}catch(e){}
    if(activeAudio){try{activeAudio.pause();activeAudio.currentTime=0;}catch(e){}}
    activeAudio=null;
    activeUtterance=null;
  }
  function speak(text,rate=.9,handlers={}){
    const phrase=String(text||"").trim();
    if(!phrase)throw new Error("متنی برای پخش وجود ندارد.");
    const runId=++audioRunId;
    const synth=window.speechSynthesis;
    if(activeAudio){try{activeAudio.pause();activeAudio.currentTime=0;}catch(e){}activeAudio=null;}
    if(synth&&!handlers.keepQueue)try{synth.cancel();synth.resume();}catch(e){}
    const current=()=>runId===audioRunId;
    const notify=(event,arg={})=>{
      if(!current())return;
      if(typeof handlers[event]==="function")handlers[event](arg);
    };
    let fallbackStarted=false;
    let started=false;
    let startTimer=null;
    const startRemote=(reason)=>{
      if(!current()||fallbackStarted)return;
      fallbackStarted=true;
      if(startTimer)clearTimeout(startTimer);
      if(synth)try{synth.cancel();}catch(e){}
      activeUtterance=null;
      const fallback=new Audio("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q="+encodeURIComponent(phrase.slice(0,180)));
      activeAudio=fallback;
      fallback.preload="auto";
      fallback.playbackRate=Math.max(.7,Math.min(1.2,rate));
      fallback.onplaying=()=>{started=true;notify("start");};
      fallback.onended=()=>{if(!current())return;activeAudio=null;notify("end");};
      fallback.onerror=()=>{if(!current())return;activeAudio=null;notify("error",{error:reason||"audio-failed",message:"صدای مرورگر و صدای جایگزین هر دو ناموفق بودند. اتصال اینترنت و اجازه پخش صدا را بررسی کن."});};
      const p=fallback.play();
      if(p&&p.catch)p.catch(()=>{if(current()){activeAudio=null;notify("error",{error:"audio-blocked",message:"مرورگر پخش صدای جایگزین را مسدود کرد. صفحه را تازه‌سازی کن و دوباره امتحان کن."});}});
    };
    const hasNative=!!synth&&typeof window.SpeechSynthesisUtterance==="function";
    if(hasNative){
      const utterance=new SpeechSynthesisUtterance(phrase);
      activeUtterance=utterance;
      utterance.lang="en-US";
      utterance.rate=Math.max(.55,Math.min(1.15,rate));
      utterance.pitch=Number.isFinite(handlers.pitch)?handlers.pitch:1;
      utterance.volume=1;
      const englishVoices=synth.getVoices().filter(v=>/^en([-_]|$)/i.test(v.lang));
      const requested=Number.isInteger(handlers.voiceIndex)?Math.abs(handlers.voiceIndex)%Math.max(1,englishVoices.length):0;
      const preferredVoice=englishVoices.length>1?englishVoices[requested]:englishVoices.find(v=>/^en[-_]US/i.test(v.lang))||englishVoices.find(v=>/^en[-_]GB/i.test(v.lang))||englishVoices[0];
      if(preferredVoice)utterance.voice=preferredVoice;
      utterance.onstart=()=>{if(!current())return;started=true;if(startTimer)clearTimeout(startTimer);notify("start");};
      utterance.onend=()=>{if(!current()||fallbackStarted)return;if(startTimer)clearTimeout(startTimer);activeUtterance=null;notify("end");};
      utterance.onerror=(event)=>{if(!current()||fallbackStarted)return;startRemote(event.error||"speech-error");};
      try{
        synth.resume();
        synth.speak(utterance);
        // Some desktop browsers expose speechSynthesis but never start an utterance.
        // Fall back to an audio stream instead of leaving the controls stuck forever.
        startTimer=setTimeout(()=>{if(current()&&!started)startRemote("speech-start-timeout");},4000);
      }catch(error){startRemote(error.message||"speech-start-failed");}
      return utterance;
    }
    startRemote("speech-not-supported");
    return activeAudio;
  }
  function pauseAudio(){
    const synth=window.speechSynthesis;
    if(synth&&synth.speaking&&!synth.paused)try{synth.pause();}catch(e){}
    if(activeAudio&&!activeAudio.paused)try{activeAudio.pause();}catch(e){}
  }
  function resumeAudio(){
    const synth=window.speechSynthesis;
    if(synth&&synth.paused)try{synth.resume();}catch(e){}
    if(activeAudio&&activeAudio.paused)try{const p=activeAudio.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}
  }
  function playConversation(lines,rate,status,onComplete){
    stopAudio();let index=0;
    const next=()=>{
      if(index>=lines.length){status.textContent="مکالمه تمام شد؛ حالا به سؤال‌ها پاسخ بده. / Conversation finished.";if(onComplete)onComplete();return;}
      const line=lines[index];
      status.textContent=line[0]+" is speaking…";
      speak(line[1],rate,{keepQueue:true,voiceIndex:index%2,pitch:index%2===0?1.04:.94,start:()=>status.textContent="🔊 "+line[0]+" / در حال پخش…",end:()=>{index++;next();},error:e=>{status.textContent="خطای پخش: "+(e.error||"نامشخص")+" / Audio playback failed. روی «پخش مجدد» بزن یا متن مکالمه را باز کن.";}});
    };next();
  }

  const grammarMoreExamples={"Verb to be":["They are ready for the lesson. — آن‌ها برای درس آماده‌اند.","Is your brother at home? — آیا برادرت خانه است؟"],"Present Simple":["My father reads the news every morning. — پدرم هر صبح اخبار می‌خواند.","Do your friends play volleyball? — آیا دوستانت والیبال بازی می‌کنند؟"],"Present Continuous":["The students are working on a science project. — دانش‌آموزان مشغول پروژه علمی هستند.","Are you waiting for the bus? — منتظر اتوبوس هستی؟"],"Past Simple":["We watched a documentary last night. — دیشب مستندی تماشا کردیم.","Did they arrive on time? — آیا به‌موقع رسیدند؟"],"Future with will":["I think our team will win. — فکر می‌کنم تیم ما برنده شود.","Will people live on Mars one day? — آیا روزی انسان‌ها در مریخ زندگی خواهند کرد؟"],"Articles: a / an / the":["She bought an umbrella yesterday. — او دیروز یک چتر خرید.","He wants to become a doctor. — او می‌خواهد پزشک شود."],"Past Continuous":["They were having dinner at seven. — آن‌ها ساعت هفت شام می‌خوردند.","Was she studying while you were cooking? — وقتی آشپزی می‌کردی او درس می‌خواند؟"],"Present Perfect":["We have already booked the tickets. — ما قبلاً بلیت‌ها را رزرو کرده‌ایم.","Have you finished your assignment yet? — آیا تکلیفت را تمام کرده‌ای؟"],"Be going to":["They are going to build a new library. — قرار است کتابخانه جدیدی بسازند.","Look at those clouds; it is going to snow. — به ابرها نگاه کن؛ قرار است برف ببارد."],"Modal verbs":["You must wear a seat belt. — باید کمربند ایمنی ببندی.","Could you explain this rule? — می‌توانی این قانون را توضیح بدهی؟"],"Comparatives & superlatives":["This exercise is easier than the last one. — این تمرین از قبلی آسان‌تر است.","That was the best film of the year. — آن بهترین فیلم سال بود."],"Countable & uncountable nouns":["There aren't many chairs in the room. — صندلی‌های زیادی در اتاق نیست.","How much information do we need? — به چه مقدار اطلاعات نیاز داریم؟"],"Present Perfect Continuous":["She has been practising all afternoon. — او تمام بعدازظهر مشغول تمرین بوده است.","How long have you been waiting? — چه مدت است منتظری؟"],"Past Perfect":["They had eaten before the guests arrived. — پیش از رسیدن مهمان‌ها غذا خورده بودند.","I realised that I had left my keys at school. — فهمیدم کلیدهایم را در مدرسه جا گذاشته بودم."],"Passive voice":["The results will be announced tomorrow. — نتایج فردا اعلام خواهند شد.","This bridge was built in 1985. — این پل در سال ۱۹۸۵ ساخته شد."],"Zero & First Conditional":["If you mix blue and yellow, you get green. — اگر آبی و زرد را ترکیب کنی، سبز می‌شود.","If I have time, I will call you. — اگر وقت داشته باشم تماس می‌گیرم."],"Second Conditional":["If I lived near the sea, I would swim every day. — اگر نزدیک دریا زندگی می‌کردم هر روز شنا می‌کردم.","What would you do if you won a scholarship? — اگر بورسیه می‌گرفتی چه می‌کردی؟"],"Reported speech":["He said that he was feeling better. — او گفت حالش بهتر شده است.","Mina told me she would arrive late. — مینا گفت دیر می‌رسد."],"Relative clauses":["The book that you recommended was excellent. — کتابی که پیشنهاد کردی عالی بود.","This is the café where we first met. — این همان کافه‌ای است که اولین بار دیدار کردیم."],"Gerunds & infinitives":["He avoids driving in heavy traffic. — او از رانندگی در ترافیک سنگین اجتناب می‌کند.","We hope to visit the exhibition. — امیدواریم از نمایشگاه دیدن کنیم."],"Third Conditional":["If I had checked the map, I wouldn't have got lost. — اگر نقشه را بررسی کرده بودم گم نمی‌شدم.","If she had known, she would have helped us. — اگر می‌دانست به ما کمک می‌کرد."],"Future Perfect & Continuous":["By 2030, they will have completed the project. — تا ۲۰۳۰ پروژه را تکمیل کرده‌اند.","This time tomorrow, I will be flying to Rome. — فردا همین موقع در حال پرواز به رم خواهم بود."],"Wish & if only":["I wish I could speak Spanish fluently. — کاش می‌توانستم روان اسپانیایی صحبت کنم.","If only we had taken a camera. — کاش دوربین برده بودیم."],"Mixed Conditionals":["If I had accepted the offer, I would be working abroad now. — اگر پیشنهاد را پذیرفته بودم الان خارج از کشور کار می‌کردم.","I would feel better now if I had gone to bed earlier. — اگر زودتر خوابیده بودم الان حالم بهتر بود."],"Question forms & indirect questions":["Do you know what time the train leaves? — می‌دانی قطار چه ساعتی حرکت می‌کند؟","Could you tell me how this machine works? — می‌توانی بگویی این دستگاه چگونه کار می‌کند؟"],"Quantifiers":["There are a few seats left. — چند صندلی باقی مانده است.","We have very little time to finish. — زمان بسیار کمی برای تمام کردن داریم."],"Causative have/get":["She gets her hair cut every month. — او هر ماه موهایش را کوتاه می‌کند (به آرایشگر می‌سپارد).","We had the air conditioner repaired. — کولر را برای تعمیر دادیم."],"Past Perfect Continuous":["They had been travelling for hours before they reached the hotel. — پیش از رسیدن به هتل ساعت‌ها در سفر بودند.","How long had you been studying before the exam began? — پیش از شروع امتحان چه مدت درس خوانده بودی؟"],"Inversion for emphasis":["Not until midnight did the guests leave. — مهمان‌ها تا نیمه‌شب نرفتند.","Seldom have we seen such dedication. — به‌ندرت چنین تعهدی دیده‌ایم."],"Cleft sentences":["It was the final question that confused me. — این سؤال آخر بود که مرا گیج کرد.","What matters most is how we use our time. — چیزی که بیش از همه اهمیت دارد نحوه استفاده از زمان است."]};

  async function grammarPage(){
    await loadLevel();
    window.__ehPage="grammar";
    const list=grammar.filter(g=>levels.indexOf(g[1])<=levels.indexOf(userLevel));
    panel("گرامر","مسیر جامع گرامر از A1 تا C1؛ درس‌ها بر اساس سطح تعیین‌شده مرتب شده‌اند.",'<p>سطح فعلی: <b>'+userLevel+' — '+levelNames[userLevel]+'</b></p><div class="learn-grid">'+list.map((g,i)=>'<article class="learn-card"><span class="learn-chip">'+g[1]+'</span><h3>'+esc(g[0])+'</h3><p>'+esc(g[2])+'</p><button class="learn-btn" data-grammar="'+i+'">مشاهده درس کامل (View full lesson)</button></article>').join("")+'</div>');
    document.querySelectorAll("[data-grammar]").forEach(b=>b.onclick=()=>{
      const g=list[Number(b.dataset.grammar)];
      panel(g[0],"سطح "+g[1]+" | "+levelNames[g[1]],'<h3>کاربرد</h3><p>'+esc(g[2])+'</p><h3>ساختار (Structure)</h3><div class="grammar-structure">'+esc(g[3])+'</div><h3>مثال‌های اصلی</h3><div class="learn-english">' + esc(g[4]) + '</div><h3>مثال‌های بیشتر (More examples)</h3><div class="learn-card">' + (grammarMoreExamples[g[0]]||[]).map(x=>'<p dir="auto">'+esc(x)+'</p>').join("") + '</div><h3>معنی فارسی</h3><p>'+esc(g[5])+'</p><h3>نکته مهم</h3><p>'+esc(g[6])+'</p><button class="learn-btn" id="grammar-practice">تمرین این مبحث (Practice)</button><button class="learn-btn secondary" id="grammar-back">بازگشت به فهرست</button>');
      $("#grammar-back").onclick=grammarPage;$("#grammar-practice").onclick=()=>freeAnswer("grammar",g[0],"Write three original English sentences using "+g[0]+".");
    });
  }
  const topicVocabulary={"خانواده و روابط (Family & Relationships)":[["relative","خویشاوند","a member of your family","My relatives live nearby.","خویشاوندانم نزدیک اینجا زندگی می‌کنند.","رِلِتیو","/ˈrelətɪv/","noun"],["relationship","رابطه","the way people are connected","They have a strong relationship.","آن‌ها رابطه محکمی دارند.","ریلِیشنشیپ","/rɪˈleɪʃənʃɪp/","noun"],["neighbour","همسایه","a person living near you","Our neighbour is very friendly.","همسایه ما بسیار خوش‌برخورد است.","نِیبِر","/ˈneɪbər/","noun"],["colleague","همکار","a person you work with","I discussed it with a colleague.","با یکی از همکارانم درباره آن صحبت کردم.","کالیگ","/ˈkɑːliːɡ/","noun"],["generation","نسل","people born around the same time","Each generation faces new challenges.","هر نسل با چالش‌های تازه‌ای روبه‌رو می‌شود.","جِنِرِیشن","/ˌdʒenəˈreɪʃən/","noun"],["supportive","حمایتگر","giving help and encouragement","My teachers are supportive.","معلمانم حمایتگر هستند.","ساپورتیو","/səˈpɔːrtɪv/","adjective"],["trust","اعتماد کردن؛ اعتماد","to believe someone is honest","Good friends trust each other.","دوستان خوب به هم اعتماد می‌کنند.","تراست","/trʌst/","verb/noun"],["argument","بحث؛ مشاجره","a disagreement between people","They had an argument yesterday.","آن‌ها دیروز با هم بحث کردند.","آرگیومِنت","/ˈɑːrɡjumənt/","noun"],["acquaintance","آشنا","someone you know slightly","He is an acquaintance from school.","او آشنایی از مدرسه است.","اَکوِینتِنس","/əˈkweɪntəns/","noun"],["bond","پیوند","a close connection between people","The trip strengthened their bond.","این سفر پیوندشان را قوی‌تر کرد.","باند","/bɑːnd/","noun"]],"مدرسه و آموزش (Education)":[["assignment","تکلیف","a piece of work given to students","I finished my science assignment.","تکلیف علومم را تمام کردم.","اَساینمِنت","/əˈsaɪnmənt/","noun"],["scholarship","بورسیه تحصیلی","money awarded to support education","She received a university scholarship.","او بورسیه دانشگاهی گرفت.","اسکالِرشیپ","/ˈskɑːlərʃɪp/","noun"],["curriculum","برنامه درسی","the subjects taught in a school","The curriculum includes science and art.","برنامه درسی شامل علوم و هنر است.","کِریکولِم","/kəˈrɪkjələm/","noun"],["deadline","مهلت نهایی","the latest time to finish something","The deadline is Friday.","مهلت نهایی جمعه است.","دِدلاین","/ˈdedlaɪn/","noun"],["lecture","سخنرانی؛ کلاس دانشگاهی","an educational talk","We attended a lecture about technology.","در سخنرانی فناوری شرکت کردیم.","لِکچِر","/ˈlektʃər/","noun"],["revise","مرور کردن","to study something again","I revise my notes every evening.","هر عصر یادداشت‌هایم را مرور می‌کنم.","ریوایز","/rɪˈvaɪz/","verb"],["concentrate","تمرکز کردن","to give all your attention","It is easier to concentrate in a quiet room.","در اتاق ساکت تمرکز آسان‌تر است.","کانسِنتریت","/ˈkɑːnsəntreɪt/","verb"],["qualification","مدرک؛ صلاحیت","an exam or skill showing ability","This job requires a professional qualification.","این شغل به مدرک حرفه‌ای نیاز دارد.","کوالِفیکِیشن","/ˌkwɑːlɪfɪˈkeɪʃən/","noun"],["comprehension","درک مطلب","the ability to understand something","Reading improves comprehension.","خواندن درک مطلب را تقویت می‌کند.","کامپریهِنشِن","/ˌkɑːmprɪˈhenʃən/","noun"],["academic","تحصیلی؛ دانشگاهی","related to education and study","She has excellent academic results.","او نتایج تحصیلی عالی دارد.","اَکَدِمیک","/ˌækəˈdemɪk/","adjective"]],"خانه و وسایل (Home)":[["furniture","اثاثیه","large objects used in a home","The furniture is made of wood.","اثاثیه از چوب ساخته شده است.","فِرنِچِر","/ˈfɜːrnɪtʃər/","noun"],["drawer","کشو","a sliding box in a desk","The keys are in the top drawer.","کلیدها در کشوی بالایی هستند.","دراوِر","/drɔːr/","noun"],["ceiling","سقف داخلی","the inside upper surface of a room","The ceiling is very high.","سقف بسیار بلند است.","سیلینگ","/ˈsiːlɪŋ/","noun"],["appliance","وسیله برقی خانگی","a machine used at home","This kitchen appliance saves time.","این وسیله آشپزخانه در وقت صرفه‌جویی می‌کند.","اَپلایِنس","/əˈplaɪəns/","noun"],["laundry","لباس‌های شستنی؛ لباسشویی","clothes that need washing","I do the laundry on Sundays.","یکشنبه‌ها لباس‌ها را می‌شویم.","لاندری","/ˈlɔːndri/","noun"],["shelf","قفسه","a flat surface for keeping things","Put the books on the shelf.","کتاب‌ها را روی قفسه بگذار.","شِلف","/ʃelf/","noun"],["spacious","جَادار","having a lot of space","Their new apartment is spacious.","آپارتمان جدیدشان جادار است.","اِسپِیشِس","/ˈspeɪʃəs/","adjective"],["maintenance","نگهداری؛ تعمیر و رسیدگی","work needed to keep something working","The building needs regular maintenance.","ساختمان به نگهداری منظم نیاز دارد.","مِینتِنِنس","/ˈmeɪntənəns/","noun"],["renovate","بازسازی کردن","to repair and improve a building","They plan to renovate the kitchen.","آن‌ها قصد دارند آشپزخانه را بازسازی کنند.","رِنِوِیت","/ˈrenəveɪt/","verb"],["clutter","وسایل درهم‌وبرهم","a messy collection of things","Remove the clutter from your desk.","وسایل اضافی را از میزت جمع کن.","کلاتِر","/ˈklʌtər/","noun"]],"غذا و آشپزی (Food & Cooking)":[["ingredient","ماده اولیه","one of the foods used in a dish","Fresh ingredients make a better salad.","مواد اولیه تازه سالاد بهتری می‌سازند.","اینگریدیِنت","/ɪnˈɡriːdiənt/","noun"],["recipe","دستور پخت","instructions for preparing food","I found an easy cake recipe.","یک دستور ساده کیک پیدا کردم.","رِسِپی","/ˈresəpi/","noun"],["boil","جوشاندن؛ جوشیدن","to heat a liquid until it bubbles","Boil the water before adding pasta.","پیش از افزودن پاستا آب را بجوشان.","بویل","/bɔɪl/","verb"],["chop","خرد کردن","to cut food into small pieces","Chop the onions carefully.","پیازها را با دقت خرد کن.","چاپ","/tʃɑːp/","verb"],["flavour","طعم","the particular taste of food","Lemon adds a fresh flavour.","لیمو طعمی تازه اضافه می‌کند.","فِلِیوِر","/ˈfleɪvər/","noun"],["nutritious","مغذی","containing substances needed for health","Beans are nutritious.","لوبیا مغذی است.","نوتریشِس","/nuˈtrɪʃəs/","adjective"],["portion","وعده؛ مقدار غذا","an amount of food for one person","The portions are generous.","مقدار غذا زیاد است.","پورشِن","/ˈpɔːrʃən/","noun"],["raw","خام","not cooked","Some people eat raw vegetables.","بعضی افراد سبزیجات خام می‌خورند.","راو","/rɔː/","adjective"],["consume","مصرف کردن","to eat, drink, or use something","Try to consume enough water.","سعی کن آب کافی مصرف کنی.","کِنسوم","/kənˈsuːm/","verb"],["preserve","نگهداری کردن؛ حفظ کردن","to keep something in good condition","Salt can preserve some foods.","نمک می‌تواند بعضی غذاها را نگهداری کند.","پریزِرو","/prɪˈzɜːrv/","verb"]],"سفر و حمل‌ونقل (Travel)":[["destination","مقصد","the place someone is going to","Our destination is Berlin.","مقصد ما برلین است.","دِستینِیشن","/ˌdestɪˈneɪʃən/","noun"],["itinerary","برنامه سفر","a plan of a journey","I prepared a three-day itinerary.","برنامه سفر سه‌روزه‌ای آماده کردم.","آیتینِرِری","/aɪˈtɪnəˌreri/","noun"],["accommodation","محل اقامت","a place to stay","We booked our accommodation online.","محل اقامتمان را آنلاین رزرو کردیم.","اَکامِدِیشن","/əˌkɑːməˈdeɪʃən/","noun"],["departure","حرکت؛ عزیمت","the act of leaving a place","The departure time is 6 a.m.","زمان حرکت ساعت شش صبح است.","دیپارچِر","/dɪˈpɑːrtʃər/","noun"],["luggage","چمدان و بار سفر","bags and cases for a journey","My luggage is quite heavy.","بار سفرم نسبتاً سنگین است.","لاگِج","/ˈlʌɡɪdʒ/","noun"],["commute","رفت‌وآمد روزانه","to travel regularly between home and work","She commutes by train.","او با قطار رفت‌وآمد می‌کند.","کِمیوت","/kəˈmjuːt/","verb"],["platform","سکوی ایستگاه","the area beside a railway track","The train leaves from platform four.","قطار از سکوی چهار حرکت می‌کند.","پِلَتفورم","/ˈplætfɔːrm/","noun"],["delay","تأخیر","a situation in which something is late","The flight was delayed by an hour.","پرواز یک ساعت تأخیر داشت.","دیلِی","/dɪˈleɪ/","noun/verb"],["explore","کاوش کردن؛ گشتن","to travel around and discover","We explored the old town.","در شهر قدیمی گشتیم.","اکسپلور","/ɪkˈsplɔːr/","verb"],["scenic","دارای منظره زیبا","having beautiful natural views","We took a scenic route.","مسیر خوش‌منظره‌ای را انتخاب کردیم.","سینیک","/ˈsiːnɪk/","adjective"]],"سلامت و بدن (Health)":[["symptom","نشانه بیماری","a change that shows an illness","A fever can be a symptom.","تب می‌تواند یک نشانه باشد.","سیمپتِم","/ˈsɪmptəm/","noun"],["recover","بهبود یافتن","to become healthy again","It took him a week to recover.","یک هفته طول کشید تا بهبود یابد.","ریکاوِر","/rɪˈkʌvər/","verb"],["appointment","قرار ملاقات","an arranged meeting at a particular time","I have a doctor's appointment.","با پزشک قرار ملاقات دارم.","اَپوینتمِنت","/əˈpɔɪntmənt/","noun"],["treatment","درمان","medical care for an illness","The treatment was successful.","درمان موفقیت‌آمیز بود.","تریتمِنت","/ˈtriːtmənt/","noun"],["balanced","متعادل","having the right amounts of different things","A balanced diet includes variety.","رژیم متعادل تنوع دارد.","بَلِنست","/ˈbælənst/","adjective"],["dizzy","سرگیجه‌دار","feeling that everything is spinning","I felt dizzy after the ride.","بعد از آن وسیله احساس سرگیجه کردم.","دیزی","/ˈdɪzi/","adjective"],["prevent","پیشگیری کردن","to stop something from happening","Exercise can help prevent some problems.","ورزش می‌تواند به پیشگیری از بعضی مشکلات کمک کند.","پریوِنت","/prɪˈvent/","verb"],["diagnosis","تشخیص پزشکی","the identification of an illness","The doctor explained the diagnosis.","پزشک تشخیص را توضیح داد.","دایَگنوسیس","/ˌdaɪəɡˈnoʊsɪs/","noun"],["chronic","مزمن","continuing for a long time","The clinic supports people with chronic conditions.","درمانگاه از افراد دارای بیماری‌های مزمن حمایت می‌کند.","کرانیک","/ˈkrɑːnɪk/","adjective"],["well-being","سلامت و رفاه","the state of being comfortable and healthy","Sleep is important for well-being.","خواب برای سلامت مهم است.","وِل‌بیینگ","/ˌwel ˈbiːɪŋ/","noun"]],"فناوری و اینترنت (Technology)":[["device","دستگاه","a piece of electronic equipment","This device measures temperature.","این دستگاه دما را اندازه می‌گیرد.","دیوایس","/dɪˈvaɪs/","noun"],["software","نرم‌افزار","programs used by a computer","The software needs an update.","نرم‌افزار به به‌روزرسانی نیاز دارد.","سافت‌وِر","/ˈsɔːftwer/","noun"],["hardware","سخت‌افزار","the physical parts of a computer","The shop sells computer hardware.","فروشگاه سخت‌افزار رایانه می‌فروشد.","هاردوِر","/ˈhɑːrdwer/","noun"],["database","پایگاه داده","an organised collection of information","The app stores data in a database.","برنامه داده‌ها را در پایگاه داده ذخیره می‌کند.","دیتابِیس","/ˈdeɪtəbeɪs/","noun"],["privacy","حریم خصوصی","the right to keep personal information safe","Privacy matters online.","حریم خصوصی در اینترنت اهمیت دارد.","پرایوِسی","/ˈpraɪvəsi/","noun"],["algorithm","الگوریتم","a set of steps used to solve a problem","The algorithm sorts the results.","الگوریتم نتایج را مرتب می‌کند.","اَلگوریذِم","/ˈælɡərɪðəm/","noun"],["artificial","مصنوعی","made by people rather than nature","Artificial intelligence is developing quickly.","هوش مصنوعی به‌سرعت در حال پیشرفت است.","آرتیفیشِل","/ˌɑːrtɪˈfɪʃəl/","adjective"],["efficient","کارآمد","working well without wasting time","The new system is more efficient.","سامانه جدید کارآمدتر است.","اِفیشِنت","/ɪˈfɪʃənt/","adjective"],["cybersecurity","امنیت سایبری","the protection of systems and data online","Cybersecurity protects digital information.","امنیت سایبری از اطلاعات دیجیتال محافظت می‌کند.","سایبِرسِکیوریتی","/ˌsaɪbərsɪˈkjʊrəti/","noun"],["innovation","نوآوری","a new idea or method","Innovation can improve education.","نوآوری می‌تواند آموزش را بهتر کند.","اینوِیشن","/ˌɪnəˈveɪʃən/","noun"]],"محیط زیست و طبیعت (Environment)":[["wildlife","حیات وحش","animals and plants living naturally","The park protects local wildlife.","پارک از حیات وحش محلی محافظت می‌کند.","وایلدلایف","/ˈwaɪldlaɪf/","noun"],["habitat","زیستگاه","the natural home of an animal or plant","Pollution can damage a habitat.","آلودگی می‌تواند به زیستگاه آسیب بزند.","هَبیتَت","/ˈhæbɪtæt/","noun"],["drought","خشکسالی","a long period with little or no rain","The region suffered a severe drought.","منطقه خشکسالی شدیدی را تجربه کرد.","دراوت","/draʊt/","noun"],["renewable","تجدیدپذیر","naturally replaced and not used up","Solar power is renewable energy.","انرژی خورشیدی تجدیدپذیر است.","رینیوبِل","/rɪˈnuːəbəl/","adjective"],["emission","انتشار گاز","gas released into the air","The policy aims to reduce emissions.","این سیاست قصد کاهش انتشار گازها را دارد.","ایمیشِن","/ɪˈmɪʃən/","noun"],["conservation","حفاظت","the protection of nature","Conservation requires public support.","حفاظت به حمایت عمومی نیاز دارد.","کانسِروِیشن","/ˌkɑːnsərˈveɪʃən/","noun"],["sustainable","پایدار","able to continue without harming the future","We need sustainable solutions.","به راه‌حل‌های پایدار نیاز داریم.","ساستِینِبِل","/səˈsteɪnəbəl/","adjective"],["contaminate","آلوده کردن","to make something dirty or unsafe","Chemicals can contaminate water.","مواد شیمیایی می‌توانند آب را آلوده کنند.","کانتَمینِیت","/kənˈtæməneɪt/","verb"],["biodiversity","تنوع زیستی","the variety of living things","Forests support biodiversity.","جنگل‌ها از تنوع زیستی پشتیبانی می‌کنند.","بایودایوِرسِتی","/ˌbaɪoʊdaɪˈvɜːrsəti/","noun"],["depletion","کاهش شدید؛ تهی‌شدن","the reduction of a resource","Water depletion is a serious concern.","کاهش منابع آب مسئله‌ای جدی است.","دیپلیشِن","/dɪˈpliːʃən/","noun"]],"کار و کسب‌وکار (Work & Business)":[["career","مسیر شغلی","the job or profession someone follows","She is planning a career in engineering.","او برای مسیر شغلی مهندسی برنامه‌ریزی می‌کند.","کِریِر","/kəˈrɪr/","noun"],["interview","مصاحبه","a formal meeting to ask questions","I have a job interview tomorrow.","فردا مصاحبه شغلی دارم.","اینتِرویو","/ˈɪntərvjuː/","noun"],["salary","حقوق","money paid regularly for a job","The position offers a good salary.","این موقعیت حقوق خوبی دارد.","سَلِری","/ˈsæləri/","noun"],["colleague","همکار","someone you work with","My colleague helped with the project.","همکارم در پروژه کمک کرد.","کالیگ","/ˈkɑːliːɡ/","noun"],["negotiate","مذاکره کردن","to discuss in order to reach an agreement","They negotiated a new contract.","آن‌ها درباره قرارداد جدید مذاکره کردند.","نیگوشیِیت","/nɪˈɡoʊʃieɪt/","verb"],["recruit","استخدام کردن","to find and employ new workers","The company plans to recruit graduates.","شرکت قصد استخدام فارغ‌التحصیلان را دارد.","ریکروت","/rɪˈkruːt/","verb"],["productivity","بهره‌وری","the rate of producing useful work","A clear plan can improve productivity.","برنامه روشن می‌تواند بهره‌وری را افزایش دهد.","پروداکتیویتی","/ˌproʊdʌkˈtɪvəti/","noun"],["entrepreneur","کارآفرین","someone who starts a business","The entrepreneur launched an online service.","کارآفرین یک سرویس آنلاین راه‌اندازی کرد.","آنتِرپرِنِر","/ˌɑːntrəprəˈnɜːr/","noun"],["revenue","درآمد","money a business receives","The company's revenue increased.","درآمد شرکت افزایش یافت.","رِوِنیو","/ˈrevənuː/","noun"],["feasible","عملی و امکان‌پذیر","possible and practical to do","We need a feasible business plan.","به یک طرح تجاری عملی نیاز داریم.","فیزی‌بِل","/ˈfiːzəbəl/","adjective"]],"احساسات و شخصیت (Feelings & Personality)":[["anxious","نگران","worried or nervous","He felt anxious before the test.","او پیش از آزمون نگران بود.","اَنکشِس","/ˈæŋkʃəs/","adjective"],["curious","کنجکاو","wanting to know more","Children are naturally curious.","کودکان ذاتاً کنجکاوند.","کیوریِس","/ˈkjʊriəs/","adjective"],["generous","بخشنده","willing to give or share","That was generous of you.","این کار از سخاوت تو بود.","جِنِرِس","/ˈdʒenərəs/","adjective"],["stubborn","لجباز","unwilling to change an opinion","He can be stubborn sometimes.","او گاهی لجباز می‌شود.","اِستابِرن","/ˈstʌbərn/","adjective"],["resilient","تاب‌آور","able to recover after difficulty","Resilient people learn from setbacks.","افراد تاب‌آور از ناکامی‌ها یاد می‌گیرند.","ریزیلیِنت","/rɪˈzɪliənt/","adjective"],["compassionate","دلسوز","showing care for others","A compassionate leader listens carefully.","رهبر دلسوز با دقت گوش می‌دهد.","کَمپَشِنِت","/kəmˈpæʃənət/","adjective"],["reluctant","بی‌میل","not willing or eager to do something","She was reluctant to speak first.","او تمایلی نداشت اول صحبت کند.","ریلَکتِنت","/rɪˈlʌktənt/","adjective"],["confident","بااعتمادبه‌نفس","sure about your abilities","He feels confident about the presentation.","او درباره ارائه اعتمادبه‌نفس دارد.","کانفیدِنت","/ˈkɑːnfɪdənt/","adjective"],["empathetic","همدل","able to understand another person's feelings","An empathetic friend tries to understand.","دوست همدل تلاش می‌کند درک کند.","اِمپَثِتیک","/ˌempəˈθetɪk/","adjective"],["apprehensive","دلواپس","worried about something in the future","They were apprehensive about the change.","آن‌ها درباره تغییر دلواپس بودند.","اَپریهِنسِو","/ˌæprɪˈhensɪv/","adjective"]],"هنر و سرگرمی (Arts & Entertainment)":[["performance","اجرا","a show presented to an audience","The performance starts at seven.","اجرا ساعت هفت شروع می‌شود.","پِرفورمِنس","/pərˈfɔːrməns/","noun"],["audience","تماشاگران","people watching or listening to a show","The audience applauded loudly.","تماشاگران بلند تشویق کردند.","آدیِنس","/ˈɔːdiəns/","noun"],["exhibition","نمایشگاه","a public display of art or objects","We visited a photography exhibition.","از نمایشگاه عکاسی دیدن کردیم.","اِگزِبیشِن","/ˌeksɪˈbɪʃən/","noun"],["genre","گونه هنری","a type of art, film, or music","Comedy is my favourite film genre.","کمدی ژانر موردعلاقه من است.","ژانر","/ˈʒɑːnrə/","noun"],["masterpiece","شاهکار","a work of outstanding quality","The novel is considered a masterpiece.","این رمان شاهکار محسوب می‌شود.","مَستِرپیس","/ˈmæstərpiːs/","noun"],["inspiration","الهام","something that gives you ideas","Nature is a source of inspiration.","طبیعت منبع الهام است.","اینسپِرِیشن","/ˌɪnspəˈreɪʃən/","noun"],["depict","به تصویر کشیدن","to represent something in art","The painting depicts village life.","نقاشی زندگی روستایی را به تصویر می‌کشد.","دیپیکت","/dɪˈpɪkt/","verb"],["interpretation","تفسیر؛ برداشت","an explanation of meaning","The poem allows different interpretations.","این شعر برداشت‌های مختلفی دارد.","اینتِرپریتِیشن","/ɪnˌtɜːrprəˈteɪʃən/","noun"],["critique","نقد","a detailed evaluation","The review offers a thoughtful critique.","نقد، ارزیابی سنجیده‌ای ارائه می‌دهد.","کریتیک","/krɪˈtiːk/","noun"],["aesthetic","زیبایی‌شناختی","related to beauty or artistic taste","The design has a simple aesthetic.","طراحی زیبایی‌شناسی ساده‌ای دارد.","اِسثِتیک","/esˈθetɪk/","adjective"]],"شهر و مکان‌ها (Places & City)":[["neighbourhood","محله","an area of a town or city","This neighbourhood is quiet.","این محله آرام است.","نِیبِرهود","/ˈneɪbərhʊd/","noun"],["facility","امکانات","a place or service provided for a purpose","The sports facility is modern.","امکانات ورزشی مدرن است.","فَسیلِتی","/fəˈsɪləti/","noun"],["intersection","چهارراه؛ تقاطع","a place where roads meet","Turn left at the intersection.","در تقاطع به چپ بپیچ.","اینتِرسِکشِن","/ˌɪntərˈsekʃən/","noun"],["pedestrian","عابر پیاده","a person walking in a street","Pedestrians should use the crossing.","عابران باید از خط عابر استفاده کنند.","پِدِستریِن","/pəˈdestriən/","noun"],["suburb","حومه شهر","an area outside the centre of a city","They moved to a quiet suburb.","آن‌ها به حومه آرامی نقل مکان کردند.","سابِرب","/ˈsʌbɜːrb/","noun"],["landmark","بنای شاخص","a famous or easily recognised place","The tower is a city landmark.","برج نماد شاخص شهر است.","لَندمارک","/ˈlændmɑːrk/","noun"],["urban","شهری","related to a town or city","Urban areas are often busy.","مناطق شهری اغلب شلوغ‌اند.","اِربِن","/ˈɜːrbən/","adjective"],["infrastructure","زیرساخت","basic systems needed by a society","Transport is part of urban infrastructure.","حمل‌ونقل بخشی از زیرساخت شهری است.","اینفرااِسترَکچِر","/ˈɪnfrəˌstrʌktʃər/","noun"],["accessible","در دسترس","easy to reach or use","The library is accessible by bus.","کتابخانه با اتوبوس در دسترس است.","اَکسِسِبِل","/əkˈsesəbəl/","adjective"],["congested","پرترافیک","too crowded with traffic","The main road is congested.","جاده اصلی پرترافیک است.","کِنجِستید","/kənˈdʒestɪd/","adjective"]],"علم و پژوهش (Science & Research)":[["hypothesis","فرضیه","an idea tested through research","The experiment tested the hypothesis.","آزمایش فرضیه را بررسی کرد.","هایپاثِسیس","/haɪˈpɑːθəsɪs/","noun"],["evidence","شواهد","facts that support an idea","We need more evidence.","به شواهد بیشتری نیاز داریم.","اِویدِنس","/ˈevɪdəns/","noun"],["experiment","آزمایش","a scientific test","The experiment produced useful results.","آزمایش نتایج مفیدی به دست داد.","اِکسپِریمِنت","/ɪkˈsperɪmənt/","noun"],["variable","متغیر","a factor that can change","Temperature is one variable.","دما یکی از متغیرهاست.","وِریِبِل","/ˈveriəbəl/","noun"],["analyse","تحلیل کردن","to examine information carefully","Researchers analyse the data.","پژوهشگران داده‌ها را تحلیل می‌کنند.","اَنِلایز","/ˈænəlaɪz/","verb"],["data","داده‌ها","facts or information collected","The data supports the conclusion.","داده‌ها از نتیجه‌گیری پشتیبانی می‌کنند.","دِیتا","/ˈdeɪtə/","noun"],["significant","معنادار؛ قابل‌توجه","important or large enough to matter","The study found a significant difference.","مطالعه تفاوت قابل‌توجهی یافت.","سیگنیفیکِنت","/sɪɡˈnɪfɪkənt/","adjective"],["correlation","همبستگی","a connection between two things","The results show a correlation.","نتایج همبستگی را نشان می‌دهند.","کورِلِیشن","/ˌkɔːrəˈleɪʃən/","noun"],["methodology","روش‌شناسی","the system of methods used in a study","The paper explains its methodology.","مقاله روش‌شناسی خود را توضیح می‌دهد.","مِثادالِجی","/ˌmeθəˈdɑːlədʒi/","noun"],["replicate","تکرار کردن؛ بازتولید کردن","to repeat a study or result","Other teams tried to replicate the findings.","گروه‌های دیگر تلاش کردند یافته‌ها را تکرار کنند.","رِپلیکِیت","/ˈ replɪkeɪt/","verb"]]};

  const topicVocabularyExtra = {
    "خانواده و روابط (Family & Relationships)":[
      ["ancestor","نیا؛ جد","a person in your family who lived long ago","We learned about our ancestors.","درباره نیاکانمان یاد گرفتیم.","اَنسِستِر","/ˈænsestər/","noun"],
      ["sibling","خواهر یا برادر","a brother or sister","She has two siblings.","او دو خواهر یا برادر دارد.","سیبلینگ","/ˈsɪblɪŋ/","noun"],
      ["guardian","سرپرست","a person legally responsible for someone","His guardian signed the form.","سرپرست او فرم را امضا کرد.","گاردیِن","/ˈɡɑːrdiən/","noun"],
      ["household","خانوار؛ اهل خانه","all the people living in one home","The whole household joined the meal.","همه اعضای خانه در غذا شرکت کردند.","هاوس‌هُلد","/ˈhaʊshoʊld/","noun"],
      ["affection","محبت","a feeling of liking and caring","Children need affection and care.","کودکان به محبت و مراقبت نیاز دارند.","اَفِکشِن","/əˈfekʃən/","noun"],
      ["loyalty","وفاداری","the quality of being faithful","Loyalty is important in friendship.","وفاداری در دوستی مهم است.","لویَلتی","/ˈlɔɪəlti/","noun"],
      ["companion","همراه","a person who spends time with another","The dog was her constant companion.","سگ همیشه همراه او بود.","کَمپَنیِن","/kəmˈpænjən/","noun"],
      ["generation gap","شکاف نسلی","differences between age groups","A generation gap can affect communication.","شکاف نسلی می‌تواند بر ارتباط اثر بگذارد.","جِنِرِیشن گَپ","/ˌdʒenəˈreɪʃən ɡæp/","noun"],
      ["reconcile","آشتی کردن","to restore a friendly relationship","They reconciled after the disagreement.","آن‌ها پس از اختلاف آشتی کردند.","رِکِنسایل","/ˈrekənsaɪl/","verb"],
      ["empathy","همدلی","the ability to understand another person's feelings","Empathy helps people understand each other.","همدلی به درک متقابل کمک می‌کند.","اِمپَثی","/ˈempəθi/","noun"]
    ],
    "مدرسه و آموزش (Education)":[
      ["textbook","کتاب درسی","a book used for studying a subject","Open your textbook to page ten.","کتاب درسی‌ات را صفحه ده باز کن.","تِکست‌بوک","/ˈtekstbʊk/","noun"],
      ["timetable","برنامه زمانی کلاس‌ها","a schedule of lessons or events","Our timetable changes on Mondays.","برنامه کلاسی ما دوشنبه‌ها تغییر می‌کند.","تایم‌تِیبِل","/ˈtaɪmˌteɪbəl/","noun"],
      ["scholar","پژوهشگر؛ دانشمند","a person who studies a subject deeply","The scholar published a new paper.","پژوهشگر مقاله تازه‌ای منتشر کرد.","اسکالِر","/ˈskɑːlər/","noun"],
      ["tuition","شهریه؛ آموزش","teaching or the cost of teaching","Tuition fees vary between universities.","شهریه‌ها بین دانشگاه‌ها متفاوت است.","توییشِن","/tuˈɪʃən/","noun"],
      ["enrol","ثبت‌نام کردن","to officially join a course","I plan to enrol in a language course.","قصد دارم در دوره زبان ثبت‌نام کنم.","اِنرول","/ɪnˈroʊl/","verb"],
      ["semester","نیمسال تحصیلی","one of the periods in an academic year","The semester begins in September.","نیمسال تحصیلی در سپتامبر آغاز می‌شود.","سِمِستِر","/sɪˈmestər/","noun"],
      ["assessment","ارزشیابی","the process of judging progress or ability","The assessment includes a short project.","ارزشیابی شامل یک پروژه کوتاه است.","اَسِسمِنت","/əˈsesmənt/","noun"],
      ["literacy","سواد","the ability to read and write","Digital literacy is increasingly important.","سواد دیجیتال روزبه‌روز مهم‌تر می‌شود.","لیتِرِسی","/ˈlɪtərəsi/","noun"],
      ["plagiarism","سرقت علمی","using another person's work as your own","Plagiarism is not acceptable in research.","سرقت علمی در پژوهش پذیرفتنی نیست.","پلیجِریزم","/ˈpleɪdʒərɪzəm/","noun"],
      ["scholarly","علمی؛ دانشگاهی","connected with serious academic study","The article uses scholarly sources.","مقاله از منابع علمی استفاده می‌کند.","اسکالِرلی","/ˈskɑːlərli/","adjective"]
    ],
    "خانه و وسایل (Home)":[
      ["hallway","راهرو","a passage inside a building","Leave your shoes in the hallway.","کفش‌هایت را در راهرو بگذار.","هال‌وِی","/ˈhɔːlweɪ/","noun"],
      ["basement","زیرزمین","a room or floor below ground level","The boxes are in the basement.","جعبه‌ها در زیرزمین هستند.","بِیس‌مِنت","/ˈbeɪsmənt/","noun"],
      ["attic","اتاق زیرشیروانی","a space directly under a roof","Old photographs were stored in the attic.","عکس‌های قدیمی در زیرشیروانی نگهداری می‌شدند.","اَتیک","/ˈætɪk/","noun"],
      ["curtain","پرده","a piece of cloth covering a window","Please close the curtains.","لطفاً پرده‌ها را ببند.","کِرتِن","/ˈkɜːrtən/","noun"],
      ["cushion","کوسن","a soft object used for comfort","There are cushions on the sofa.","روی مبل کوسن‌هایی وجود دارد.","کوشِن","/ˈkʊʃən/","noun"],
      ["tap","شیر آب","a device that controls the flow of water","Turn off the tap after washing.","بعد از شستن شیر آب را ببند.","تَپ","/tæp/","noun"],
      ["insulation","عایق‌کاری","material that prevents heat or sound passing","Good insulation keeps a home warm.","عایق‌کاری مناسب خانه را گرم نگه می‌دارد.","اینسیولِیشن","/ˌɪnsəˈleɪʃən/","noun"],
      ["mortgage","وام مسکن","a loan used to buy a property","They applied for a mortgage.","آن‌ها برای وام مسکن درخواست دادند.","مورگِج","/ˈmɔːrɡɪdʒ/","noun"],
      ["residential","مسکونی","designed for people to live in","This is a quiet residential area.","این منطقه مسکونی آرامی است.","رِزیدِنشِل","/ˌrezɪˈdenʃəl/","adjective"],
      ["refurbish","نوسازی کردن","to clean and improve an old building or object","They refurbished the old apartment.","آن‌ها آپارتمان قدیمی را نوسازی کردند.","ریفِربیش","/ˌriːˈfɜːrbɪʃ/","verb"]
    ],
    "غذا و آشپزی (Food & Cooking)":[
      ["bake","در فر پختن","to cook food using dry heat in an oven","We bake bread every weekend.","ما هر آخر هفته نان می‌پزیم.","بِیک","/beɪk/","verb"],
      ["grill","کبابی کردن","to cook food over direct heat","They grilled vegetables for dinner.","آن‌ها برای شام سبزیجات کبابی کردند.","گریل","/ɡrɪl/","verb"],
      ["stir","هم زدن","to mix something with a spoon","Stir the soup slowly.","سوپ را آرام هم بزن.","اِستِر","/stɜːr/","verb"],
      ["slice","ورقه کردن؛ برش","a thin flat piece of food","Cut the tomato into thin slices.","گوجه را به ورقه‌های نازک برش بزن.","اِسلایس","/slaɪs/","noun/verb"],
      ["dairy","لبنیات","food made from milk","Yoghurt is a dairy product.","ماست یک محصول لبنی است.","دِری","/ˈderi/","noun/adjective"],
      ["fibre","فیبر","a substance in plant foods that helps digestion","Beans contain dietary fibre.","لوبیا فیبر غذایی دارد.","فایبِر","/ˈfaɪbər/","noun"],
      ["appetite","اشتها","the desire to eat food","Fresh air can improve your appetite.","هوای تازه می‌تواند اشتها را بهتر کند.","اَپِتایت","/ˈæpɪtaɪt/","noun"],
      ["leftovers","غذای باقی‌مانده","food remaining after a meal","We stored the leftovers in the fridge.","غذای باقی‌مانده را در یخچال گذاشتیم.","لِفت‌اووِرز","/ˈleftˌoʊvərz/","noun"],
      ["cuisine","سبک آشپزی","a style of cooking","Italian cuisine is popular worldwide.","آشپزی ایتالیایی در سراسر جهان محبوب است.","کویی‌زین","/kwɪˈziːn/","noun"],
      ["digest","هضم کردن","to break food down in the body","The body needs time to digest food.","بدن برای هضم غذا به زمان نیاز دارد.","دایجِست","/daɪˈdʒest/","verb"]
    ],
    "سفر و حمل‌ونقل (Travel)":[
      ["aisle","راهروی بین صندلی‌ها","a passage between rows of seats","I prefer an aisle seat on the plane.","من در هواپیما صندلی کنار راهرو را ترجیح می‌دهم.","آیل","/aɪl/","noun"],
      ["customs","گمرک","the place where baggage is checked at a border","We waited at customs.","در گمرک منتظر ماندیم.","کاستِمز","/ˈkʌstəmz/","noun"],
      ["visa","روادید","official permission to enter a country","She applied for a student visa.","او برای ویزای دانشجویی درخواست داد.","ویزا","/ˈviːzə/","noun"],
      ["boarding pass","کارت پرواز","a document allowing a passenger to board","Keep your boarding pass ready.","کارت پروازت را آماده نگه دار.","بوردینگ پَس","/ˈbɔːrdɪŋ pæs/","noun"],
      ["excursion","گردش کوتاه","a short journey made for pleasure","We took an excursion to the coast.","برای گردش به ساحل رفتیم.","اِکسکِرژِن","/ɪkˈskɜːrʒən/","noun"],
      ["heritage","میراث فرهنگی","traditions and buildings passed through generations","The city is known for its cultural heritage.","این شهر به میراث فرهنگی‌اش معروف است.","هِرِتیج","/ˈherɪtɪdʒ/","noun"],
      ["remote","دورافتاده","far away from towns or other places","They visited a remote village.","آن‌ها از روستایی دورافتاده دیدن کردند.","ریموت","/rɪˈmoʊt/","adjective"],
      ["hospitality","مهمان‌نوازی","friendly and generous treatment of visitors","We appreciated their hospitality.","از مهمان‌نوازی آن‌ها قدردانی کردیم.","هاسپیتَلِتی","/ˌhɑːspɪˈtæləti/","noun"],
      ["transit","عبور؛ حمل‌ونقل بین‌راهی","the process of travelling through a place","Our luggage is in transit.","بار ما در مسیر انتقال است.","تِرَنزیت","/ˈtrænzɪt/","noun"],
      ["unspoilt","دست‌نخورده","not damaged by development or people","They stayed in an unspoilt coastal village.","آن‌ها در روستای ساحلی دست‌نخورده‌ای اقامت کردند.","اَن‌اِسپویلد","/ˌʌnˈspɔɪlt/","adjective"]
    ],
    "سلامت و بدن (Health)":[
      ["pulse","نبض","the regular beat of the heart","The nurse checked my pulse.","پرستار نبضم را بررسی کرد.","پالس","/pʌls/","noun"],
      ["immune","ایمنی","protected against a particular disease","The immune system protects the body.","سیستم ایمنی از بدن محافظت می‌کند.","ایمیون","/ɪˈmjuːn/","adjective"],
      ["infection","عفونت","a condition caused by harmful organisms","The doctor treated the infection.","پزشک عفونت را درمان کرد.","اینفِکشِن","/ɪnˈfekʃən/","noun"],
      ["prescription","نسخه پزشکی","a written instruction for medicine","The pharmacist checked the prescription.","داروساز نسخه را بررسی کرد.","پریسکریپشِن","/prɪˈskrɪpʃən/","noun"],
      ["therapy","درمان؛ روش درمانی","treatment intended to improve health","The therapy helped her recover.","این روش درمانی به بهبود او کمک کرد.","ثِرَپی","/ˈθerəpi/","noun"],
      ["nutrition","تغذیه","the process of getting needed substances from food","Good nutrition supports growth.","تغذیه مناسب از رشد حمایت می‌کند.","نیوتریشِن","/nuˈtrɪʃən/","noun"],
      ["sedentary","کم‌تحرک","involving a lot of sitting","A sedentary routine can affect health.","زندگی کم‌تحرک می‌تواند بر سلامت اثر بگذارد.","سِدِنتِری","/ˈsedəˌteri/","adjective"],
      ["fatigue","خستگی مفرط","extreme tiredness","Lack of sleep may cause fatigue.","کمبود خواب ممکن است باعث خستگی مفرط شود.","فَتیگ","/fəˈtiːɡ/","noun"],
      ["rehabilitation","توان‌بخشی","the process of helping someone regain abilities","Rehabilitation can take time.","توان‌بخشی ممکن است زمان‌بر باشد.","ریهَبیلیتِیشن","/ˌriːhəˌbɪlɪˈteɪʃən/","noun"],
      ["precaution","اقدام احتیاطی","an action taken to prevent a problem","Wearing a helmet is a sensible precaution.","استفاده از کلاه ایمنی اقدامی منطقی است.","پریکاشِن","/prɪˈkɔːʃən/","noun"]
    ],
    "فناوری و اینترنت (Technology)":[
      ["interface","رابط کاربری","the way a user interacts with a system","The app has a simple interface.","این برنامه رابط کاربری ساده‌ای دارد.","اینترفِیس","/ˈɪntərfeɪs/","noun"],
      ["encrypt","رمزگذاری کردن","to change information into a secret code","The system encrypts private messages.","سامانه پیام‌های خصوصی را رمزگذاری می‌کند.","اِنکریپت","/ɪnˈkrɪpt/","verb"],
      ["bandwidth","پهنای باند","the amount of data a connection can transfer","Video calls need enough bandwidth.","تماس تصویری به پهنای باند کافی نیاز دارد.","بَندویدث","/ˈbændwɪdθ/","noun"],
      ["prototype","نمونه اولیه","an early model of a product","The team tested a prototype.","تیم یک نمونه اولیه را آزمایش کرد.","پروتوتایپ","/ˈproʊtətaɪp/","noun"],
      ["automate","خودکارسازی کردن","to make a process work automatically","The software can automate simple tasks.","نرم‌افزار می‌تواند کارهای ساده را خودکار کند.","آتومِیت","/ˈɔːtəmeɪt/","verb"],
      ["virtual","مجازی","created or experienced using computers","The students visited a virtual museum.","دانش‌آموزان از موزه‌ای مجازی دیدن کردند.","وِرچوئِل","/ˈvɜːrtʃuəl/","adjective"],
      ["dataset","مجموعه‌داده","a collection of related information","The model was trained on a large dataset.","مدل با یک مجموعه‌داده بزرگ آموزش داده شد.","دِیتَسِت","/ˈdeɪtəset/","noun"],
      ["machine learning","یادگیری ماشین","the study of computers learning from data","Machine learning can identify patterns.","یادگیری ماشین می‌تواند الگوها را شناسایی کند.","مَشین لِرنینگ","/məˈʃiːn ˈlɜːrnɪŋ/","noun"],
      ["infrastructure","زیرساخت","the basic systems supporting a technology","Cloud infrastructure supports the service.","زیرساخت ابری از این سرویس پشتیبانی می‌کند.","اینفرااِسترَکچِر","/ˈɪnfrəˌstrʌktʃər/","noun"],
      ["obsolete","منسوخ","no longer useful or commonly used","The old device is now obsolete.","آن دستگاه قدیمی اکنون منسوخ شده است.","آبسُلیت","/ˌɑːbsəˈliːt/","adjective"]
    ],
    "محیط زیست و طبیعت (Environment)":[
      ["ecosystem","بوم‌سازگان","a community of living things and their environment","Every species has a role in the ecosystem.","هر گونه‌ای در بوم‌سازگان نقشی دارد.","ایکوسیستِم","/ˈiːkoʊˌsɪstəm/","noun"],
      ["deforestation","جنگل‌زدایی","the removal of large areas of forest","Deforestation threatens many species.","جنگل‌زدایی گونه‌های زیادی را تهدید می‌کند.","دیفاریستِیشن","/diːˌfɔːrɪˈsteɪʃən/","noun"],
      ["fossil fuel","سوخت فسیلی","fuel formed from ancient organic material","Coal is a fossil fuel.","زغال‌سنگ سوخت فسیلی است.","فاسِل فیول","/ˈfɑːsəl ˌfjuːəl/","noun"],
      ["compost","کود آلی","decayed organic material used to improve soil","Food scraps can be turned into compost.","باقی‌مانده غذا را می‌توان به کود آلی تبدیل کرد.","کامپوست","/ˈkɑːmpoʊst/","noun"],
      ["erosion","فرسایش","the gradual wearing away of soil or rock","Heavy rain can cause soil erosion.","باران شدید می‌تواند باعث فرسایش خاک شود.","ایروژِن","/ɪˈroʊʒən/","noun"],
      ["endangered","در معرض خطر انقراض","at risk of disappearing forever","The animal is an endangered species.","این جانور گونه‌ای در معرض خطر انقراض است.","اِندِینجِرد","/ɪnˈdeɪndʒərd/","adjective"],
      ["recycle","بازیافت کردن","to process used materials for further use","We recycle paper and glass.","ما کاغذ و شیشه را بازیافت می‌کنیم.","ریسایکل","/ˌriːˈsaɪkəl/","verb"],
      ["degradable","تجزیه‌پذیر","able to break down naturally","Some packaging is biodegradable.","بعضی بسته‌بندی‌ها زیست‌تجزیه‌پذیرند.","دیگرِیدِبِل","/dɪˈɡreɪdəbəl/","adjective"],
      ["ecological","زیست‌محیطی","related to the environment and living things","The project has ecological benefits.","این پروژه مزایای زیست‌محیطی دارد.","ایکالاجیکِل","/ˌiːkəˈlɑːdʒɪkəl/","adjective"],
      ["scarcity","کمیابی","a situation in which there is not enough of something","Water scarcity affects dry regions.","کمبود آب بر مناطق خشک اثر می‌گذارد.","اِسکِرسِتی","/ˈskersəti/","noun"]
    ],
    "کار و کسب‌وکار (Work & Business)":[
      ["internship","کارآموزی","a period of work experience for training","She applied for an internship.","او برای یک دوره کارآموزی درخواست داد.","اینترن‌شیپ","/ˈɪntɜːrnʃɪp/","noun"],
      ["promotion","ارتقای شغلی","a move to a more senior job","He received a promotion last year.","او سال گذشته ارتقای شغلی گرفت.","پروموشِن","/prəˈmoʊʃən/","noun"],
      ["workload","حجم کار","the amount of work someone has","My workload is manageable this week.","حجم کارم این هفته قابل‌کنترل است.","وِرک‌لود","/ˈwɜːrkloʊd/","noun"],
      ["freelance","آزادکاری","working independently for different clients","She works as a freelance designer.","او به‌عنوان طراح آزادکار فعالیت می‌کند.","فریلَنس","/ˈfriːlæns/","adjective/verb"],
      ["stakeholder","ذی‌نفع","a person affected by a decision or business","The team consulted every stakeholder.","تیم با همه ذی‌نفعان مشورت کرد.","اِستِیک‌هُلدِر","/ˈsteɪkˌhoʊldər/","noun"],
      ["merger","ادغام شرکت‌ها","the joining of two companies","The merger created a larger company.","ادغام، شرکت بزرگ‌تری ایجاد کرد.","مِرجِر","/ˈmɜːrdʒər/","noun"],
      ["turnover","گردش مالی؛ جابه‌جایی کارکنان","the total sales or rate of staff changes","The company reported higher annual turnover.","شرکت گردش مالی سالانه بیشتری گزارش کرد.","تِرن‌اووِر","/ˈtɜːrnoʊvər/","noun"],
      ["competitive","رقابتی","involving competition or a strong desire to succeed","The market is highly competitive.","بازار بسیار رقابتی است.","کامپِتِتیو","/kəmˈpetətɪv/","adjective"],
      ["outsourcing","برون‌سپاری","using an outside company to do work","Outsourcing can reduce some costs.","برون‌سپاری می‌تواند بعضی هزینه‌ها را کاهش دهد.","اوت‌سورسینگ","/ˈaʊtˌsɔːrsɪŋ/","noun"],
      ["sustainable growth","رشد پایدار","growth that can continue over time","The company aims for sustainable growth.","شرکت به دنبال رشد پایدار است.","ساستِینِبِل گروث","/səˈsteɪnəbəl ɡroʊθ/","noun"]
    ],
    "احساسات و شخصیت (Feelings & Personality)":[
      ["confident","بااعتمادبه‌نفس","sure about your abilities","She feels confident before the presentation.","او پیش از ارائه اعتمادبه‌نفس دارد.","کانفیدِنت","/ˈkɑːnfɪdənt/","adjective"],
      ["frustrated","کلافه؛ ناکام","annoyed because something is difficult","He felt frustrated by the delay.","او از تأخیر کلافه شد.","فراستریتید","/ˈfrʌstreɪtɪd/","adjective"],
      ["compassion","دلسوزی","sympathy and concern for others","Compassion can motivate helpful actions.","دلسوزی می‌تواند انگیزه رفتارهای کمک‌کننده باشد.","کَمپَشِن","/kəmˈpæʃən/","noun"],
      ["resilient","تاب‌آور","able to recover after difficulties","Resilient people learn from setbacks.","افراد تاب‌آور از ناکامی‌ها درس می‌گیرند.","رِزیلیِنت","/rɪˈzɪliənt/","adjective"],
      ["reluctant","بی‌میل","not willing or eager to do something","She was reluctant to change her plan.","او تمایلی به تغییر برنامه‌اش نداشت.","ریلَکتِنت","/rɪˈlʌktənt/","adjective"],
      ["optimistic","خوش‌بین","expecting good things to happen","He remains optimistic about the future.","او نسبت به آینده خوش‌بین می‌ماند.","آپتیمیستیک","/ˌɑːptɪˈmɪstɪk/","adjective"],
      ["indifferent","بی‌تفاوت","having no particular interest or feeling","She seemed indifferent to the result.","او نسبت به نتیجه بی‌تفاوت به نظر می‌رسید.","ایندیفِرِنت","/ɪnˈdɪfrənt/","adjective"],
      ["self-conscious","معذب؛ نگران نگاه دیگران","uncomfortable because of what others may think","He felt self-conscious speaking in public.","او هنگام صحبت در جمع معذب بود.","سِلف کانشِس","/ˌself ˈkɑːnʃəs/","adjective"],
      ["integrity","درستکاری","the quality of being honest and having strong principles","Integrity matters in leadership.","درستکاری در رهبری اهمیت دارد.","اینتِگریتی","/ɪnˈteɡrəti/","noun"],
      ["apprehensive","دلواپس","worried about something in the future","They were apprehensive about the changes.","آن‌ها درباره تغییرات دلواپس بودند.","اَپریهِنسِو","/ˌæprɪˈhensɪv/","adjective"]
    ],
    "هنر و سرگرمی (Arts & Entertainment)":[
      ["exhibition","نمایشگاه","a public display of art or objects","The gallery opened a photography exhibition.","گالری نمایشگاه عکاسی افتتاح کرد.","اِگزیبیشِن","/ˌeksɪˈbɪʃən/","noun"],
      ["performer","اجراکننده","a person who entertains an audience","The performer received warm applause.","اجراکننده تشویق گرمی دریافت کرد.","پِرفورمِر","/pərˈfɔːrmər/","noun"],
      ["audition","آزمون بازیگری یا اجرا","a short performance to show ability","She prepared for the audition.","او برای آزمون اجرا آماده شد.","آدیشِن","/ɔːˈdɪʃən/","noun"],
      ["masterpiece","شاهکار","a work of outstanding artistic quality","The painting is considered a masterpiece.","این نقاشی یک شاهکار به شمار می‌رود.","مَستِرپیس","/ˈmæstərpiːs/","noun"],
      ["genre","گونه هنری","a category of art, music, or literature","Mystery is my favourite book genre.","داستان معمایی گونه ادبی موردعلاقه من است.","ژانر","/ˈʒɑːnrə/","noun"],
      ["documentary","مستند","a film presenting factual information","We watched a documentary about space.","مستندی درباره فضا تماشا کردیم.","داکیومِنتِری","/ˌdɑːkjuˈmentəri/","noun"],
      ["choreography","طراحی حرکات رقص","the arrangement of movements in a dance","The choreography was carefully planned.","طراحی حرکات رقص با دقت انجام شده بود.","کوریوگِرَفی","/ˌkɔːriˈɑːɡrəfi/","noun"],
      ["narrative","روایت","the spoken or written story of events","The novel has a complex narrative.","رمان روایت پیچیده‌ای دارد.","نَرِتیو","/ˈnærətɪv/","noun"],
      ["satirical","طنزآمیز و انتقادی","using humour to criticise people or society","The play is satirical.","این نمایش طنزآمیز و انتقادی است.","سَتیرِکِل","/səˈtɪrɪkəl/","adjective"],
      ["aesthetic","زیبایی‌شناختی","related to beauty or artistic appearance","The design has a simple aesthetic.","طراحی زیبایی‌شناسی ساده‌ای دارد.","اِسثِتیک","/esˈθetɪk/","adjective"]
    ],
    "شهر و مکان‌ها (Places & City)":[
      ["suburb","حومه شهر","an area outside the centre of a city","They moved to a quiet suburb.","آن‌ها به حومه‌ای آرام نقل مکان کردند.","سابِرب","/ˈsʌbɜːrb/","noun"],
      ["intersection","تقاطع","a place where roads meet","Turn left at the next intersection.","در تقاطع بعدی به چپ بپیچ.","اینتِرسِکشِن","/ˌɪntərˈsekʃən/","noun"],
      ["pedestrian","عابر پیاده","a person walking rather than travelling in a vehicle","The street is safe for pedestrians.","این خیابان برای عابران پیاده امن است.","پِدِستریِن","/pəˈdestriən/","noun"],
      ["municipal","شهرداری؛ شهری","related to a town or its local government","The municipal library is free.","کتابخانه شهرداری رایگان است.","میونیسیپِل","/mjuːˈnɪsɪpəl/","adjective"],
      ["district","ناحیه؛ منطقه","an area of a town or country","This district has many museums.","این منطقه موزه‌های زیادی دارد.","دیستریکت","/ˈdɪstrɪkt/","noun"],
      ["venue","محل برگزاری","a place where an event happens","The concert venue is near the station.","محل برگزاری کنسرت نزدیک ایستگاه است.","وِنیو","/ˈvenjuː/","noun"],
      ["bustling","پرجنب‌وجوش","full of busy activity","We walked through a bustling market.","از بازاری پرجنب‌وجوش عبور کردیم.","باسلینگ","/ˈbʌslɪŋ/","adjective"],
      ["derelict","متروکه","in very poor condition and not used","The factory has been derelict for years.","کارخانه سال‌هاست متروکه است.","دِرِلِکت","/ˈderəlɪkt/","adjective"],
      ["communal","مشترک؛ عمومی","shared by a group of people","The building has a communal garden.","ساختمان باغی مشترک دارد.","کِمیونِل","/kəˈmjuːnəl/","adjective"],
      ["urbanisation","شهرنشینی","the growth of towns and cities","Urbanisation changes local communities.","شهرنشینی جوامع محلی را تغییر می‌دهد.","اِربِنایزِیشن","/ˌɜːrbənəˈzeɪʃən/","noun"]
    ],
    "علم و پژوهش (Science & Research)":[
      ["observation","مشاهده","the act of watching something carefully","The observation was recorded in a notebook.","مشاهده در دفتر ثبت شد.","آبزِروِیشن","/ˌɑːbzərˈveɪʃən/","noun"],
      ["conclusion","نتیجه‌گیری","a judgement reached after considering evidence","The results support our conclusion.","نتایج از نتیجه‌گیری ما پشتیبانی می‌کنند.","کِنکلوژِن","/kənˈkluːʒən/","noun"],
      ["peer review","داوری همتا","evaluation of research by other experts","The paper went through peer review.","مقاله داوری همتا را پشت سر گذاشت.","پیر ریو","/ˌpɪr rɪˈvjuː/","noun"],
      ["theoretical","نظری","based on ideas rather than practical use","The concept has a strong theoretical basis.","این مفهوم پایه نظری محکمی دارد.","ثیِرِتیکِل","/ˌθiːəˈretɪkəl/","adjective"],
      ["empirical","تجربی","based on observation or experiment","The claim needs empirical evidence.","این ادعا به شواهد تجربی نیاز دارد.","اِمپیری‌کِل","/ɪmˈpɪrɪkəl/","adjective"],
      ["quantitative","کمّی","related to amounts or numbers","The study collected quantitative data.","مطالعه داده‌های کمّی جمع‌آوری کرد.","کوانتیتِیتیو","/ˈkwɑːntɪteɪtɪv/","adjective"],
      ["qualitative","کیفی","related to qualities rather than numbers","Researchers used qualitative interviews.","پژوهشگران از مصاحبه‌های کیفی استفاده کردند.","کوالیتِیتیو","/ˈkwɑːlɪteɪtɪv/","adjective"],
      ["inference","استنباط","a conclusion based on evidence and reasoning","The scientist made an inference from the results.","دانشمند بر اساس نتایج استنباطی انجام داد.","اینفِرِنس","/ˈɪnfərəns/","noun"],
      ["reproducible","تکرارپذیر","able to be repeated with the same results","Reliable findings should be reproducible.","یافته‌های معتبر باید تکرارپذیر باشند.","ریپرودیوسِبِل","/ˌriːprəˈduːsəbəl/","adjective"],
      ["breakthrough","پیشرفت بزرگ؛ کشف مهم","an important discovery or development","The team announced a scientific breakthrough.","تیم از یک پیشرفت علمی مهم خبر داد.","بریک‌ثرو","/ˈbreɪkθruː/","noun"]
    ]
  };

  async function vocabularyPage(){
    await loadLevel();
    window.__ehPage="vocabulary";
    const levels=["A1","A2","B1","B2","C1","C2"];
    const categories=Object.entries(topicVocabulary).map(([title,list])=>({title,list:[...list,...(topicVocabularyExtra[title]||[])]}));
    const toWord=w=>[w[0],w[6],w[5],w[7],w[1],w[2],w[3],w[4]];
    // Vocabulary is sourced from the selected CEFR bank only.
    // Shared topic lists are deliberately not injected into every level.
    const topicTerms={
      "خانواده و روابط":["family","friend","relative","relationship","neighbour","colleague","generation","supportive","trust","argument","ancestor","sibling","guardian","household","affection","loyalty","companion","invite","invitation","bond","acquaintance","care","kind"],
      "مدرسه و آموزش":["school","student","teacher","lesson","class","education","study","learn","exam","course","research","knowledge","academic","curriculum","scholar","lecture","homework","answer","question","assignment","scholarship","deadline","revise","concentrate","qualification","comprehension","important"],
      "خانه و وسایل":["home","house","room","kitchen","bedroom","furniture","door","window","household","apartment","residence","shelter","clean","empty","carry","shelf","drawer","ceiling","appliance","laundry","spacious","maintenance","renovate","clutter"],
      "غذا و آشپزی":["food","cook","eat","meal","drink","bread","rice","fruit","vegetable","delicious","recipe","ingredient","nutrition","cuisine","flavour","taste","hungry","breakfast","thirsty","raw","boil","chop","nutritious","portion","consume","preserve"],
      "سفر و حمل‌ونقل":["travel","trip","journey","holiday","visit","arrive","depart","airport","train","bus","car","transport","vehicle","destination","passenger","route","return","direction","luggage","commute","platform","delay","explore","scenic","itinerary","accommodation"],
      "سلامت و بدن":["health","body","head","hand","foot","doctor","hospital","medicine","ill","sick","healthy","disease","treatment","patient","symptom","wellbeing","appointment","recover","balanced","dizzy","prevent","diagnosis","care","pain"],
      "فناوری و اینترنت":["technology","computer","internet","website","online","digital","device","software","data","network","artificial","intelligence","algorithm","innovation","cyber","phone","screen","mobile","privacy","hardware","database","efficient"],
      "محیط زیست و طبیعت":["environment","nature","weather","rain","sun","tree","forest","river","animal","pollution","climate","ecosystem","biodiversity","conservation","sustainable","wildlife","habitat","drought","renewable","emission","contaminate","depletion","clean"],
      "کار و کسب‌وکار":["work","job","business","office","career","colleague","manager","employee","company","salary","profit","market","employer","internship","profession","entrepreneur","interview","negotiate","recruit","productivity","revenue","opportunity","achievement","manage"],
      "احساسات و شخصیت":["happy","sad","angry","afraid","feel","feeling","personality","kind","friendly","confident","anxious","emotion","attitude","generous","reliable","ambitious","surprised","careful","curious","stubborn","resilient","compassionate","reluctant","empathetic","apprehensive"],
      "هنر و سرگرمی":["art","music","movie","film","book","read","game","sport","hobby","painting","performance","theatre","creative","literature","audience","entertainment","favorite","popular","exhibition","genre","masterpiece","inspiration","depict","critique","aesthetic"],
      "شهر و مکان‌ها":["city","town","street","park","shop","store","bank","station","building","village","neighbourhood","facility","intersection","pedestrian","suburb","landmark","urban","rural","architecture","crowded","direction","available"],
      "علم و پژوهش":["science","research","experiment","theory","evidence","analysis","data","laboratory","scientific","hypothesis","method","discovery","observation","scholar","investigate","variable","analyse","significant","correlation","methodology","replicate","question","answer","different"]
    };
    let selectedLevel=levels.includes(userLevel)?userLevel:"B1";
    let activeCategory=null;
    let activeBank=[];
    const card=w=>'<article class="learn-question"><div class="vocab-word">'+esc(w[0])+'</div><div class="vocab-meta"><div><small>IPA</small><br>'+esc(w[1])+'</div><div><small>تلفظ فارسی</small><br>'+esc(w[2])+'</div><div><small>نقش دستوری</small><br>'+esc(w[3])+'</div><div><small>معنی</small><br>'+esc(w[4])+'</div></div><p><b>Definition:</b> <span dir="ltr">'+esc(w[5])+'</span></p><div class="learn-english">'+esc(w[6])+'</div><p>'+esc(w[7])+'</p><button class="learn-btn secondary" type="button" data-word="'+esc(w[0])+'">🔊 شنیدن واژه</button><button class="learn-btn secondary" type="button" data-example="'+esc(w[0])+'">شنیدن مثال</button></article>';
    function drawWords(items){
      const q=$("#vocab-search")?.value.trim().toLowerCase()||"";
      const filtered=items.filter(w=>w.slice(0,8).join(" ").toLowerCase().includes(q));
      $("#vocab-count").textContent=filtered.length+" واژه از "+items.length;
      $("#vocab-list").innerHTML=filtered.map(card).join("")||'<p class="learn-muted">برای این دسته در این سطح هنوز واژه‌ای ثبت نشده است.</p>';
      document.querySelectorAll("[data-word]").forEach(b=>b.onclick=()=>play(b.dataset.word));
      document.querySelectorAll("[data-example]").forEach(b=>b.onclick=()=>play(activeBank.find(w=>w[0]===b.dataset.example)?.[6]||""));
    }
    function play(value){
      const status=$("#vocab-status");
      try{speak(value,.88,{start:()=>status.textContent="🔊 در حال پخش…",end:()=>status.textContent="پخش تمام شد.",error:e=>status.textContent="پخش صدا ناموفق بود: "+(e.error||"خطای صوتی")});}
      catch(e){status.textContent=e.message;}
    }
    function getWordsForCategory(category){
      // Topic vocabulary is the category source of truth. Never let a sparse
      // keyword match in the general level bank shrink a category to 1–3 items.
      const levelBank=[...(words[selectedLevel]||[]),...(extraWords[selectedLevel]||[])];
      const baseTopic=(topicVocabulary[category.title]||[]);
      const extraTopic=(topicVocabularyExtra[category.title]||[]);
      const topic=[...baseTopic,...extraTopic].map(toWord);
      const terms=topicTerms[category.title.split(" (")[0]]||[];
      const matches=levelBank.filter(w=>{
        const hay=(w[0]+" "+w[4]+" "+w[5]+" "+w[6]+" "+w[7]).toLowerCase();
        return terms.some(term=>hay.includes(term));
      });
      const combined=[...matches,...topic];
      const seen=new Set();
      return combined.filter(w=>{
        const key=String(w[0]||"").toLowerCase();
        if(!key||seen.has(key))return false;
        seen.add(key);return true;
      });
    }
    function showCategories(){
      activeCategory=null;
      $("#vocab-search-wrap").hidden=true;
      $("#vocab-count").textContent="";
      $("#vocab-list").innerHTML='<div class="learn-grid">'+categories.map((c,i)=>{
        const count=getWordsForCategory(c).length;
        return '<button type="button" class="learn-card" data-vocab-category="'+i+'" style="text-align:right;cursor:pointer"><h3>'+esc(c.title)+'</h3><p class="learn-muted">'+count+' واژه در سطح '+selectedLevel+'</p><span class="learn-chip">مشاهده واژه‌ها ←</span></button>';
      }).join("")+'</div>';
      document.querySelectorAll("[data-vocab-category]").forEach(b=>b.onclick=()=>showCategory(Number(b.dataset.vocabCategory)));
    }
    function showCategory(index){
      activeCategory=categories[index];
      activeBank=getWordsForCategory(activeCategory);
      $("#vocab-search-wrap").hidden=false;
      $("#vocab-category-title").textContent=activeCategory.title+" — سطح "+selectedLevel;
      $("#vocab-back").hidden=false;
      $("#vocab-search").value="";
      drawWords(activeBank);
    }
    panel("واژگان","ابتدا سطح CEFR را انتخاب کن، سپس یکی از دسته‌بندی‌ها را بزن تا واژه‌های همان موضوع و همان سطح را ببینی.",'<div class="learn-card"><label for="vocab-level">سطح زبان (CEFR)</label><select class="learn-input" id="vocab-level">'+levels.map(l=>'<option value="'+l+'" '+(l===selectedLevel?"selected":"")+'>'+l+' — '+esc(levelNames[l]||"")+'</option>').join("")+'</select><p class="learn-muted">تمام دسته‌بندی‌ها در همه سطح‌ها در دسترس‌اند؛ واژه‌ها با سطح انتخاب‌شده تغییر می‌کنند.</p></div><div id="vocab-category-heading" class="learn-card"><h3 id="vocab-category-title">دسته‌بندی‌های سطح '+selectedLevel+'</h3><button class="learn-btn secondary" id="vocab-back" type="button" hidden>← بازگشت به دسته‌بندی‌ها</button></div><div id="vocab-search-wrap" hidden><label for="vocab-search">جست‌وجوی واژه یا معنی</label><input class="learn-input" id="vocab-search" type="search" placeholder="Search words or meanings..."></div><p class="learn-muted" id="vocab-count"></p><div id="vocab-list"></div><div id="vocab-status" class="learn-muted" aria-live="polite"></div>');
    $("#vocab-level").onchange=()=>{
      selectedLevel=$("#vocab-level").value;
      $("#vocab-category-title").textContent="دسته‌بندی‌های سطح "+selectedLevel;
      showCategories();
    };
    $("#vocab-back").onclick=showCategories;
    $("#vocab-search").oninput=()=>drawWords(activeBank);
    showCategories();
  }

  function quizPage(key,qs,title,intro){
    window.__ehPage=key==="placement"?"placement":key.startsWith("listening-")?"listening":"tests";
    panel(title,intro,'<form id="eh-quiz">'+qs.map((q,i)=>(!i||q[5]!==qs[i-1][5]?'<h3 class="learn-section-heading">'+esc(q[5]||"گرامر")+'</h3>':'')+'<div class="learn-question"><strong>'+(i+1)+'. '+esc(q[0])+'</strong>'+q[1].map((a,j)=>'<label class="learn-option"><input required type="radio" name="q'+i+'" value="'+j+'"> '+esc(a)+'</label>').join("")+'</div>').join("")+'<button class="learn-btn" type="submit">ثبت و بررسی پاسخ‌ها (Submit answers)</button></form><div id="eh-result"></div>');
    $("#eh-quiz").onsubmit=async e=>{
      e.preventDefault();const answers=qs.map((q,i)=>Number(new FormData(e.currentTarget).get("q"+i)));
      const wrong=qs.map((q,i)=>({q:q[0],selected:q[1][answers[i]],correct:q[1][q[2]],why:q[4]||q[3]||""})).filter((x,i)=>answers[i]!==qs[i][2]);
      const correct=qs.length-wrong.length,score=Math.round(correct/qs.length*100);
      $("#eh-result").innerHTML='<div class="learn-result"><b>نتیجه: '+score+' از ۱۰۰</b><p>'+correct+' پاسخ درست از '+qs.length+'</p></div>'+(wrong.length?'<h3>بررسی تمام پاسخ‌های اشتباه</h3>'+wrong.map(w=>'<div class="learn-question"><b>'+esc(w.q)+'</b><p>پاسخ تو: <span style="color:#b33">'+esc(w.selected)+'</span></p><p>پاسخ درست: <b style="color:#16834a">'+esc(w.correct)+'</b></p><p>'+esc(w.why)+'</p></div>').join(""):'<p class="learn-result">آفرین! همه پاسخ‌ها درست بود.</p>');
      await saveAttempt(key,score,qs.length,correct,answers);e.currentTarget.querySelector("button").disabled=true;
      if(key==="placement"){
        const pct=correct/qs.length;
        const level=pct<.22?"A1":pct<.35?"A2":pct<.52?"B1":pct<.70?"B2":pct<.87?"C1":"C2";
        await saveLevel(level);
        $("#eh-result").insertAdjacentHTML("afterbegin",'<div class="learn-result"><h3>سطح تخمینی: '+level+' — '+levelNames[level]+'</h3><p>این آزمون ۳۶ سؤال در بخش‌های گرامر، واژگان، درک مطلب و کاربرد زبان دارد؛ نتیجه یک تخمین آموزشی است و برای تعیین سطح دقیق‌تر باید شنیداری، نوشتن و مکالمه نیز سنجیده شوند.</p><button class="learn-btn" id="level-vocab">واژگان سطح '+level+'</button><button class="learn-btn secondary" id="level-grammar">گرامر سطح من</button></div>');
        $("#level-vocab").onclick=vocabularyPage;$("#level-grammar").onclick=grammarPage;
      }
    };
  }
  function placementPage(){
    const shuffled=placement.slice().sort(()=>Math.random()-.5).map(q=>{
      const options=q[1].map((option,index)=>({option,index})).sort(()=>Math.random()-.5);
      return [q[0],options.map(x=>x.option),options.findIndex(x=>x.index===q[2]),q[3],q[4]];
    });
    quizPage("placement",shuffled,"آزمون تعیین سطح (Placement Test) CEFR","۳۶ سؤال متنوع و تصادفی از سطح A1 تا C2؛ شامل تکمیل جمله، انتخاب پاسخ مناسب، معنی و کاربرد واژه، تشخیص ساختار درست و درک مطلب کوتاه. همه سؤال‌ها در یک آزمون پیوسته نمایش داده می‌شوند.");
  }
  function testsPage(){
    window.__ehPage="tests";
    const grammarBank=exams.concat(extraExamQuestions);
    const vocabularyBank=vocabularyExamQuestions;
    const mixedBank=grammarBank.concat(vocabularyBank);
    const types=[
      {id:"grammar",title:"آزمون گرامر",desc:"زمان‌ها، شرطی‌ها، مجهول و ساختار جمله",bank:grammarBank},
      {id:"vocabulary",title:"آزمون واژگان",desc:"معنی، کاربرد و واژه‌های هم‌معنی",bank:vocabularyBank},
      {id:"mixed",title:"آزمون ترکیبی",desc:"ترکیبی از گرامر و واژگان",bank:mixedBank},
      {id:"challenge",title:"آزمون چالشی",desc:"سؤال‌های دشوارتر",bank:mixedBank.slice(8)}
    ];
    panel("آزمون‌ها","هر بار یک آزمون تازه بساز! سؤال‌ها و ترتیب گزینه‌ها تصادفی انتخاب می‌شوند.",'<div class="learn-grid">'+types.map(t=>'<article class="learn-card"><span class="learn-chip">'+t.bank.length+' سؤال در بانک</span><h3>'+t.title+'</h3><p>'+t.desc+'</p><button class="learn-btn" data-exam-type="'+t.id+'">شروع آزمون جدید</button></article>').join("")+'</div><p class="learn-muted">هر آزمون شامل ۱۰ سؤال تصادفی است و با شروع دوباره، ترکیب سؤال‌ها تغییر می‌کند.</p>');
    document.querySelectorAll("[data-exam-type]").forEach(button=>button.onclick=()=>{
      const type=types.find(t=>t.id===button.dataset.examType);
      const shuffle=items=>{
        const copy=items.slice();
        for(let i=copy.length-1;i>0;i--){
          const j=Math.floor(Math.random()*(i+1));
          [copy[i],copy[j]]=[copy[j],copy[i]];
        }
        return copy;
      };
      const shuffled=shuffle(type.bank).slice(0,Math.min(10,type.bank.length)).map(q=>{
        const pairs=shuffle(q[1].map((option,index)=>({option,index})));
        return [q[0],pairs.map(p=>p.option),pairs.findIndex(p=>p.index===q[2]),q[3],q[4]];
      });
      quizPage("tests-"+type.id+"-"+Date.now(),shuffled,type.title,"۱۰ سؤال تصادفی — پاسخ درست و توضیح اشتباه‌ها پس از پایان نمایش داده می‌شود.");
    });
  }

  function listeningPage(){
    window.__ehPage="listening";let i=0;
    function draw(){
      const x=listeningSets[i];
      const transcript=x.lines.map((line,n)=>'<div class="learn-question"><b>'+esc(line[0])+'</b><p class="learn-english">'+esc(line[1])+'</p><button class="learn-btn secondary" data-listen-line="'+n+'">▶ پخش جمله (Play line)</button></div>').join("");
      panel("شنیداری","Listening practice: به مکالمه گوش بده، نکات را به خاطر بسپار و بعد به سؤال‌ها پاسخ بده.",'<div class="learn-card"><span class="learn-chip">CEFR '+x.level+' · Conversation '+(i+1)+' / '+listeningSets.length+'</span><h3>'+esc(x.title)+'</h3><p>مکالمه انگلیسی دو نفره (Two-speaker conversation)</p><div class="audio-controls"><button class="learn-btn" id="listen-play">▶ پخش مکالمه (Play)</button><button class="learn-btn secondary" id="listen-pause">⏸ مکث (Pause)</button><button class="learn-btn secondary" id="listen-resume">▶ ادامه (Resume)</button><button class="learn-btn secondary" id="listen-replay">↻ پخش مجدد (Replay)</button><button class="learn-btn secondary" id="listen-slow">پخش آهسته (Slow)</button><button class="learn-btn secondary" id="listen-stop">توقف (Stop)</button></div><div id="listen-status" class="learn-muted" aria-live="polite">برای شروع پخش را بزن. / Press Play to begin.</div><details><summary>نمایش متن مکالمه (Show transcript)</summary>'+transcript+'</details><button class="learn-btn" id="listen-quiz" disabled>شروع سؤال‌ها (Start questions)</button><button class="learn-btn secondary" id="listen-next">مکالمه بعدی (Next conversation)</button></div>');
      const status=$("#listen-status"),quiz=$("#listen-quiz");
      $("#listen-play").onclick=()=>playConversation(x.lines,.94,status,()=>{quiz.disabled=false;});
      $("#listen-pause").onclick=()=>{pauseAudio();status.textContent="مکث شد. / Paused.";};
      $("#listen-resume").onclick=()=>{resumeAudio();status.textContent="ادامه پخش. / Resuming…";};
      $("#listen-replay").onclick=()=>playConversation(x.lines,.94,status,()=>{quiz.disabled=false;});
      $("#listen-slow").onclick=()=>playConversation(x.lines,.72,status,()=>{quiz.disabled=false;});
      $("#listen-stop").onclick=()=>{stopAudio();status.textContent="پخش متوقف شد. / Playback stopped.";};
      document.querySelectorAll("[data-listen-line]").forEach(b=>b.onclick=()=>{const line=x.lines[Number(b.dataset.listenLine)];speak(line[1],.82,{voiceIndex:Number(b.dataset.listenLine)%2,pitch:Number(b.dataset.listenLine)%2===0?1.04:.94,start:()=>status.textContent="🔊 "+line[0],end:()=>status.textContent="جمله تمام شد. / Line finished.",error:e=>status.textContent="خطای پخش: "+(e.error||"نامشخص")});});
      quiz.onclick=()=>quizPage("listening-"+x.level,x.qs,"سؤال‌های شنیداری","Listening comprehension: بر اساس مکالمه‌ای که شنیدی پاسخ بده.");
      $("#listen-next").onclick=()=>{stopAudio();i=(i+1)%listeningSets.length;draw();};
    }draw();
  }
  function pronunciationPage(){
    window.__ehPage="pronunciation";let i=0;
    const drills=[
      {title:"تفاوت /iː/ و /ɪ/",items:[["sheep","/ʃiːp/","گوسفند"],["ship","/ʃɪp/","کشتی"],["leave","/liːv/","ترک کردن"],["live","/lɪv/","زندگی کردن"],["beach","/biːtʃ/","ساحل"],["bit","/bɪt/","ذره؛ کمی"]],sentences:["The sheep is near the green tree.","The ship is in the big harbour."],tip:"/iː/ کشیده‌تر است؛ /ɪ/ کوتاه‌تر و relaxed ادا می‌شود."},
      {title:"تفاوت /æ/ و /ʌ/",items:[["cat","/kæt/","گربه"],["cut","/kʌt/","بریدن"],["bad","/bæd/","بد"],["bus","/bʌs/","اتوبوس"],["cap","/kæp/","کلاه"],["cup","/kʌp/","فنجان"]],sentences:["The cat sat on the black bag.","Put the cup on the bus seat."],tip:"برای /æ/ دهان بازتر است؛ /ʌ/ کوتاه و مرکزی است."},
      {title:"صداهای /θ/ و /ð/",items:[["think","/θɪŋk/","فکر کردن"],["three","/θriː/","سه"],["this","/ðɪs/","این"],["mother","/ˈmʌðər/","مادر"],["thirty","/ˈθɜːrti/","سی"],["weather","/ˈweðər/","آب‌وهوا"]],sentences:["I think this is the right answer.","My mother checks the weather every morning."],tip:"نوک زبان کمی بین دندان‌ها قرار می‌گیرد؛ /θ/ بی‌صدا و /ð/ صدادار است."},
      {title:"تفاوت /w/ و /v/",items:[["west","/west/","غرب"],["vest","/vest/","جلیقه"],["wail","/weɪl/","شیون کردن"],["veil","/veɪl/","تور؛ پوشش نازک"],["wet","/wet/","خیس"],["vet","/vet/","دامپزشک"]],sentences:["We visited the village in the west.","The vet waited beside the window."],tip:"برای /w/ لب‌ها گرد می‌شوند؛ برای /v/ دندان بالا به لب پایین نزدیک می‌شود."},
      {title:"تکیهٔ واژه و جمله (Word & Sentence Stress)",items:[["PHOtograph","/ˈfoʊtəɡræf/","عکس"],["phoTOgrapher","/fəˈtɑːɡrəfər/","عکاس"],["photoGRAPHic","/ˌfoʊtəˈɡræfɪk/","عکاسی"],["PREsent","/ˈprezənt/","هدیه؛ حاضر"],["preSENT","/prɪˈzent/","ارائه کردن"],["REcord","/ˈrekərd/","رکورد؛ سابقه"]],sentences:["The photographer took a photograph.","I will present the results tomorrow."],tip:"بخش مهم واژه یا جمله را برجسته‌تر ادا کن؛ همه هجاها به یک اندازه قوی نیستند."},
      {title:"پایان واژه‌ها و خوشه‌های همخوانی (Final Sounds)",items:[["worked","/wɜːrkt/","کار کرد"],["played","/pleɪd/","بازی کرد"],["wants","/wɑːnts/","می‌خواهد"],["books","/bʊks/","کتاب‌ها"],["asked","/æskt/","پرسید"],["changed","/tʃeɪndʒd/","تغییر داد"]],sentences:["She worked hard and played well.","He asked three questions about the books."],tip:"صدای پایانی واژه‌ها را حذف نکن؛ به تفاوت /t/, /d/ و /ɪd/ در پایان افعال گذشته توجه کن."}
    ];
    function draw(){
      const d=drills[i];
      const words=d.items.map((w,n)=>'<article class="learn-question"><div class="vocab-word">'+esc(w[0])+'</div><p>'+esc(w[1])+' · '+esc(w[2])+'</p><button class="learn-btn secondary" data-pron-word="'+n+'">🔊 شنیدن واژه (Play word)</button><button class="learn-btn secondary" data-pron-word-slow="'+n+'">🐢 آهسته (Slow)</button></article>').join("");
      const sentences=d.sentences.map((s,n)=>'<article class="learn-question"><p class="learn-english">'+esc(s)+'</p><button class="learn-btn" data-pron-sentence="'+n+'">🔊 شنیدن جمله (Play sentence)</button><button class="learn-btn secondary" data-pron-sentence-slow="'+n+'">🐢 آهسته (Slow)</button></article>').join("");
      panel("تلفظ","Pronunciation practice: ابتدا صدای نمونه را گوش بده، سپس با صدای بلند تکرار کن. می‌توانی واژه‌ها و جمله‌های نمونه را با سرعت عادی یا آهسته پخش کنی.",'<div class="learn-card"><span class="learn-chip">تمرین '+(i+1)+' از '+drills.length+'</span><h3>'+esc(d.title)+'</h3><p>'+esc(d.tip)+'</p><h3>واژه‌ها (Words)</h3>'+words+'<h3>جمله‌های نمونه (Example sentences)</h3>'+sentences+'<div class="audio-controls"><button class="learn-btn secondary" id="pron-pause">⏸ مکث (Pause)</button><button class="learn-btn secondary" id="pron-resume">▶ ادامه (Resume)</button><button class="learn-btn secondary" id="pron-stop">■ توقف (Stop)</button></div><div id="pron-status" class="learn-muted" aria-live="polite">برای شنیدن روی یکی از دکمه‌های پخش بزن. / Choose an audio button.</div><button class="learn-btn secondary" id="pron-prev">قبلی (Previous)</button><button class="learn-btn" id="pron-next">تمرین بعدی (Next exercise)</button></div>');
      const status=$("#pron-status");
      const play=(text,rate)=>{try{status.textContent="در حال آماده‌سازی صدا… / Preparing audio…";speak(text,rate,{start:()=>status.textContent="🔊 در حال پخش / Playing: "+text,end:()=>status.textContent="پخش تمام شد؛ حالا تکرار کن. / Finished — now repeat.",error:e=>status.textContent="پخش صدا ناموفق بود: "+(e.error||"Audio error")+"؛ اتصال اینترنت و صدای مرورگر را بررسی کن."});}catch(e){status.textContent=e.message;}};
      document.querySelectorAll("[data-pron-word]").forEach(b=>b.onclick=()=>play(d.items[Number(b.dataset.pronWord)][0],.9));
      document.querySelectorAll("[data-pron-word-slow]").forEach(b=>b.onclick=()=>play(d.items[Number(b.dataset.pronWordSlow)][0],.68));
      document.querySelectorAll("[data-pron-sentence]").forEach(b=>b.onclick=()=>play(d.sentences[Number(b.dataset.pronSentence)],.9));
      document.querySelectorAll("[data-pron-sentence-slow]").forEach(b=>b.onclick=()=>play(d.sentences[Number(b.dataset.pronSentenceSlow)],.7));
      $("#pron-pause").onclick=()=>{pauseAudio();status.textContent="مکث شد. / Paused.";};
      $("#pron-resume").onclick=()=>{resumeAudio();status.textContent="ادامه پخش. / Resuming…";};
      $("#pron-stop").onclick=()=>{stopAudio();status.textContent="پخش متوقف شد. / Stopped.";};
      $("#pron-prev").onclick=()=>{stopAudio();i=(i-1+drills.length)%drills.length;draw();};
      $("#pron-next").onclick=()=>{stopAudio();i=(i+1)%drills.length;draw();};
    }
    draw();
  }
  async function reviewText(task,text,extra,out,btn){
    btn.disabled=true;btn.textContent="در حال بررسی…";out.textContent="هوش مصنوعی در حال بررسی پاسخ است…";
    try{const answer=await askAI(task,text,extra);showFeedback(out,answer);await saveLesson(task==="writing_review"?"writing":"speaking",task+"-"+Date.now());}
    catch(e){out.innerHTML='<div class="learn-error">'+esc(e.message)+'</div>';}
    finally{btn.disabled=false;btn.textContent="تصحیح کامل (Check and correct)";}
  }
  function writingPage(){
    window.__ehPage="writing";
    panel("کارگاه نوشتن","متنت را بنویس؛ خطاهای گرامری، واژگانی، املایی، جمله‌بندی و انسجام بررسی و اصلاح می‌شوند.",'<label>موضوع</label><input class="learn-input" id="write-topic" value="My goals for the future"><label>نوع نوشته</label><select class="learn-input" id="write-kind"><option value="paragraph">پاراگراف</option><option value="essay">مقاله</option><option value="email">ایمیل</option><option value="story">داستان</option></select><label>متن انگلیسی</label><textarea class="learn-textarea" id="write-text" placeholder="Write your paragraph or essay in English..."></textarea><button class="learn-btn" id="write-review">تصحیح کامل (Check and correct)</button><div id="write-feedback"></div>');
    $("#write-review").onclick=()=>{const t=$("#write-text").value.trim(),out=$("#write-feedback"),btn=$("#write-review");if(!t){out.innerHTML='<div class="learn-error">اول متن انگلیسی‌ات را بنویس.</div>';return;}reviewText("writing_review",t,{topic:$("#write-topic").value,writingType:$("#write-kind").value},out,btn);};
  }
  function freeAnswer(kind,title,prompt){
    window.__ehPage=kind==="speaking"?"speaking":"reading";
    panel(title,"پاسخت را به انگلیسی بنویس؛ سامانه خطاها را پیدا می‌کند و شکل درست را همراه دلیل نشان می‌دهد.",'<p>'+esc(prompt)+'</p><textarea class="learn-textarea" id="free-text" placeholder="Write your answer in English..."></textarea><button class="learn-btn" id="free-check">تصحیح کامل (Check and correct)</button><div id="free-feedback"></div>');
    $("#free-check").onclick=()=>{const t=$("#free-text").value.trim(),out=$("#free-feedback"),btn=$("#free-check");if(!t){out.innerHTML='<div class="learn-error">اول پاسخ خودت را بنویس.</div>';return;}reviewText(kind==="speaking"?"speaking_review":"answer_review",t,{prompt},out,btn);};
  }
  function speakingPage(){freeAnswer("speaking","تمرین مکالمه و پاسخ آزاد","Answer in English: What are your plans for the next five years? Explain your reasons and give examples.");}
  const readingSets=[
    {level:"A1",title:"A Day at the Library",text:"On Saturday morning, Anna went to the town library with her brother. They wanted to find books for a school project. Anna chose a book about animals, while her brother borrowed a book about space. After reading for an hour, they used the computers to search for information. Before leaving, they returned two old books and borrowed three new ones. Anna enjoyed the quiet place because she could concentrate easily.",translation:"صبح شنبه، آنا همراه برادرش به کتابخانه شهر رفت. آن‌ها برای پروژه مدرسه دنبال کتاب بودند. آنا کتابی درباره حیوانات انتخاب کرد و برادرش کتابی درباره فضا امانت گرفت. پس از یک ساعت مطالعه، با رایانه‌ها اطلاعات جست‌وجو کردند. پیش از رفتن، دو کتاب قدیمی را پس دادند و سه کتاب تازه امانت گرفتند. آنا از فضای آرام کتابخانه لذت برد، چون به‌راحتی تمرکز می‌کرد.",qs:[
      ["When did Anna go to the library?",["On Saturday morning — صبح شنبه","On Friday evening — عصر جمعه","On Sunday afternoon — بعدازظهر یکشنبه"],0,"جمله اول زمان مراجعه را مشخص می‌کند."],
      ["What kind of book did Anna choose?",["A book about space — کتابی درباره فضا","A book about animals — کتابی درباره حیوانات","A book about history — کتابی درباره تاریخ"],1,"آنا کتابی درباره حیوانات انتخاب کرد."],
      ["Why did they use the computers?",["To play games — برای بازی","To search for information — برای جست‌وجوی اطلاعات","To send messages — برای پیام دادن"],1,"آن‌ها برای پروژه اطلاعات جست‌وجو کردند."],
      ["How many new books did they borrow?",["Two — دو","Three — سه","Five — پنج"],1,"سه کتاب جدید امانت گرفتند."]
    ]},
    {level:"A2",title:"The Community Garden",text:"A group of neighbours decided to turn an empty piece of land into a community garden. At first, they had only a few tools and some seeds donated by a local shop. Every Saturday, volunteers watered the plants, removed weeds, and repaired the wooden boxes. After several months, the garden produced tomatoes, beans, and fresh herbs. The neighbours shared the vegetables and organised a small event to teach children how plants grow. The project made the area greener and helped people get to know one another.",translation:"گروهی از همسایه‌ها تصمیم گرفتند زمین خالی را به باغچه‌ای محلی تبدیل کنند. ابتدا فقط چند ابزار و مقداری بذر اهدایی از یک مغازه داشتند. هر شنبه داوطلبان به گیاهان آب می‌دادند، علف‌های هرز را جدا می‌کردند و جعبه‌های چوبی را تعمیر می‌کردند. چند ماه بعد باغچه گوجه‌فرنگی، لوبیا و سبزی تازه تولید کرد. همسایه‌ها محصولات را تقسیم کردند و برنامه‌ای برای آموزش رشد گیاهان به کودکان برگزار کردند. این پروژه محله را سرسبزتر کرد و مردم را به هم نزدیک‌تر ساخت.",qs:[
      ["What did the neighbours create?",["A sports centre — مرکز ورزشی","A community garden — باغچه محلی","A shopping area — مرکز خرید"],1,"آن‌ها زمین خالی را به باغچه محلی تبدیل کردند."],
      ["Who donated some seeds?",["A local shop — مغازه‌ای محلی","A school teacher — معلم مدرسه","A farmer from another city — کشاورزی از شهر دیگر"],0,"بذرها را یک مغازه محلی اهدا کرد."],
      ["How often did volunteers work?",["Every day — هر روز","Every Saturday — هر شنبه","Once a month — ماهی یک بار"],1,"داوطلبان هر شنبه به باغچه رسیدگی می‌کردند."],
      ["What was one social benefit?",["People got to know one another — مردم با هم آشنا شدند","People moved away — مردم نقل مکان کردند","Shops became larger — مغازه‌ها بزرگ‌تر شدند"],0,"پروژه باعث آشنایی بیشتر همسایه‌ها شد."]
    ]},
    {level:"B1",title:"Why Sleep Matters for Learning",text:"Sleep plays an important role in learning and memory. During the day, people collect information, solve problems, and practise new skills. While they sleep, the brain continues processing some of this information and strengthening useful connections. This does not mean that sleeping can replace studying. Instead, regular study and enough rest work together. Students who plan short study sessions and keep a consistent sleep schedule may find it easier to concentrate. A quiet evening routine can also help people prepare for a good night's rest.",translation:"خواب در یادگیری و حافظه نقش مهمی دارد. در طول روز افراد اطلاعات جمع می‌کنند، مسئله حل می‌کنند و مهارت‌های تازه را تمرین می‌کنند. هنگام خواب، مغز بخشی از این اطلاعات را پردازش می‌کند و ارتباط‌های مفید را تقویت می‌کند. این به معنی جایگزین شدن خواب با مطالعه نیست؛ مطالعه منظم و استراحت کافی در کنار هم عمل می‌کنند. دانش‌آموزانی که جلسات کوتاه مطالعه و برنامه خواب ثابتی دارند، ممکن است تمرکز بهتری داشته باشند. برنامه‌ای آرام در پایان روز نیز می‌تواند به خواب مناسب کمک کند.",qs:[
      ["What does the brain do during sleep?",["It stops working — کاملاً متوقف می‌شود","It processes some information — بخشی از اطلاعات را پردازش می‌کند","It forgets everything — همه‌چیز را فراموش می‌کند"],1,"مغز در خواب به پردازش اطلاعات ادامه می‌دهد."],
      ["Does sleep replace studying?",["Yes, completely — بله، کاملاً","No, they work together — نه، مکمل هم‌اند","Only before exams — فقط پیش از امتحان"],1,"نویسنده می‌گوید خواب جای مطالعه را نمی‌گیرد."],
      ["What may help students concentrate?",["A consistent sleep schedule — برنامه خواب منظم","Studying all night — تمام شب مطالعه کردن","Changing subjects every minute — تغییر مداوم درس"],0,"برنامه خواب ثابت یکی از پیشنهادهای متن است."],
      ["What is the main idea?",["Sleep and study both support learning — خواب و مطالعه هر دو به یادگیری کمک می‌کنند","Only sleep creates memory — فقط خواب حافظه می‌سازد","Students should stop practising — تمرین باید متوقف شود"],0,"ایده اصلی رابطه مکمل خواب و مطالعه است."]
    ]},
    {level:"B2",title:"The Rise of Repair Cafés",text:"Repair cafés are community events where volunteers help people fix broken household objects instead of throwing them away. Visitors may bring a lamp, a bicycle, or a small appliance and work alongside someone with practical experience. The goal is not simply to save money. Repair cafés also encourage people to understand how everyday products function and to question the habit of replacing items immediately. Although not every object can be repaired, these events can reduce waste and strengthen connections between neighbours. Their success often depends on sharing skills and making tools accessible.",translation:"کافه‌های تعمیر رویدادهایی محلی هستند که در آن داوطلبان به مردم کمک می‌کنند وسایل خراب خانه را به‌جای دور انداختن تعمیر کنند. بازدیدکنندگان ممکن است چراغ، دوچرخه یا وسیله‌ای کوچک بیاورند و کنار فردی باتجربه کار کنند. هدف فقط صرفه‌جویی مالی نیست؛ این رویدادها مردم را تشویق می‌کنند عملکرد وسایل را بشناسند و عادت جایگزین کردن فوری آن‌ها را زیر سؤال ببرند. هرچند همه وسایل قابل تعمیر نیستند، این رویدادها می‌توانند زباله را کاهش دهند و ارتباط همسایه‌ها را تقویت کنند.",qs:[
      ["What happens at a repair café?",["People exchange new products — محصولات نو مبادله می‌کنند","Volunteers help repair objects — داوطلبان در تعمیر وسایل کمک می‌کنند","People sell appliances — لوازم خانه می‌فروشند"],1,"تعریف ابتدای متن همین است."],
      ["What is another goal besides saving money?",["Understanding how products work — شناخت عملکرد وسایل","Buying more tools — خرید ابزار بیشتر","Designing buildings — طراحی ساختمان"],0,"متن به شناخت عملکرد وسایل اشاره می‌کند."],
      ["What does 'throwing them away' mean?",["Repairing objects — تعمیر وسایل","Discarding broken objects — دور انداختن وسایل خراب","Sharing tools — به اشتراک گذاشتن ابزار"],1,"عبارت به دور انداختن وسایل اشاره دارد."],
      ["What contributes to their success?",["Keeping skills private — پنهان کردن مهارت‌ها","Sharing skills and tools — به اشتراک گذاشتن مهارت و ابزار","Replacing objects quickly — جایگزینی سریع وسایل"],1,"موفقیت به اشتراک مهارت‌ها و ابزار وابسته است."]
    ]},
    {level:"C1",title:"When Cities Make Room for Nature",text:"Urban green spaces are sometimes treated as decorative additions, yet their value extends far beyond appearance. Trees can moderate local temperatures, absorb some air pollutants, and provide habitats for wildlife. Parks and green corridors may also encourage walking and create places where residents from different backgrounds meet. Nevertheless, the benefits are not distributed automatically. If improvements raise housing costs, long-term residents may be pushed out of the very neighbourhoods they helped shape. Effective planning therefore requires environmental goals to be considered alongside affordability, accessibility, and meaningful community participation.",translation:"فضاهای سبز شهری گاهی فقط عناصر تزئینی تلقی می‌شوند، اما ارزش آن‌ها فراتر از ظاهر است. درختان می‌توانند دمای محلی را تعدیل کنند، بخشی از آلاینده‌ها را جذب کنند و زیستگاه حیات‌وحش باشند. پارک‌ها ممکن است پیاده‌روی را تشویق کنند و مکانی برای دیدار ساکنان فراهم آورند. با این حال، مزایا خودبه‌خود عادلانه توزیع نمی‌شوند. اگر بهبودها هزینه مسکن را افزایش دهند، ساکنان قدیمی ممکن است از محله رانده شوند. بنابراین برنامه‌ریزی مؤثر باید اهداف زیست‌محیطی را همراه با استطاعت مالی، دسترس‌پذیری و مشارکت واقعی جامعه در نظر بگیرد.",qs:[
      ["What is the central argument?",["Green spaces are only decorative — فضاهای سبز فقط تزئینی‌اند","Urban nature has environmental and social value — طبیعت شهری ارزش زیست‌محیطی و اجتماعی دارد","Cities should remove parks — شهرها باید پارک‌ها را حذف کنند"],1,"نویسنده ارزش چندبعدی فضاهای سبز را توضیح می‌دهد."],
      ["How might improvements harm long-term residents?",["By increasing housing costs — با افزایش هزینه مسکن","By reducing tree growth — با کاهش رشد درختان","By closing public spaces — با بستن فضاهای عمومی"],0,"افزایش هزینه مسکن ممکن است ساکنان قدیمی را بیرون براند."],
      ["What should planners consider?",["Only tourism — فقط گردشگری","Affordability and accessibility — استطاعت مالی و دسترس‌پذیری","Private decoration — تزئینات خصوصی"],1,"جمله پایانی این عوامل را مشخص می‌کند."],
      ["What is the author's tone?",["Entirely negative — کاملاً منفی","Balanced and analytical — متعادل و تحلیلی","Humorous — طنزآمیز"],1,"متن مزایا و پیامدهای احتمالی را بررسی می‌کند."]
    ]},
    {level:"C2",title:"The Limits of Measurement",text:"Quantification can make complex phenomena appear manageable, but the precision of a measurement should not be confused with the completeness of an explanation. A metric captures only those dimensions that its designers have chosen to operationalise. Once institutions begin rewarding the metric itself, participants may adapt their behaviour to improve the score rather than the underlying outcome. This does not render measurement useless; it makes interpretation more demanding. Robust evaluation combines numerical indicators with contextual evidence, acknowledges uncertainty, and remains alert to what the chosen framework leaves out.",translation:"کمّی‌سازی می‌تواند پدیده‌های پیچیده را قابل مدیریت جلوه دهد، اما دقت اندازه‌گیری نباید با کامل بودن توضیح اشتباه گرفته شود. هر شاخص فقط ابعادی را ثبت می‌کند که طراحانش انتخاب کرده‌اند. وقتی نهادها خود شاخص را پاداش می‌دهند، افراد ممکن است رفتارشان را برای بهتر کردن امتیاز تغییر دهند، نه نتیجه واقعی. این موضوع اندازه‌گیری را بی‌فایده نمی‌کند؛ بلکه تفسیر را دشوارتر می‌سازد. ارزیابی نیرومند، شاخص‌های عددی را با شواهد زمینه‌ای ترکیب می‌کند، عدم قطعیت را می‌پذیرد و به چیزهایی که چارچوب انتخاب‌شده نادیده می‌گیرد توجه دارد.",qs:[
      ["What distinction does the passage emphasise?",["Precision is not explanatory completeness — دقت با کامل بودن توضیح یکسان نیست","Numbers explain everything — اعداد همه‌چیز را توضیح می‌دهند","Measurement should stop — اندازه‌گیری باید متوقف شود"],0,"جمله نخست تمایز اصلی را بیان می‌کند."],
      ["What may happen when institutions reward a metric?",["People optimise the score, not the outcome — افراد امتیاز را به‌جای نتیجه بهینه می‌کنند","The metric becomes complete — شاخص کامل می‌شود","Uncertainty disappears — عدم قطعیت ناپدید می‌شود"],0,"متن به تغییر رفتار برای بهبود امتیاز اشاره می‌کند."],
      ["Does the author say measurement is useless?",["Yes — بله","No, interpretation must be careful — نه، تفسیر باید دقیق باشد","Only numbers matter — فقط اعداد مهم‌اند"],1,"نویسنده اندازه‌گیری را بی‌فایده نمی‌داند."],
      ["What should robust evaluation combine?",["A single score — فقط یک امتیاز","Numerical indicators and contextual evidence — شاخص عددی و شواهد زمینه‌ای","Opinions without data — نظر بدون داده"],1,"جمله پایانی دو نوع شواهد را کنار هم قرار می‌دهد."]
    ]}
    ,{level:"B1",title:"A Small Change with a Big Effect",text:"When a secondary school noticed that many students arrived without breakfast, teachers and parents suggested creating a morning breakfast club. The school asked families which foods would be useful and affordable. Volunteers organised a rota, while local shops donated fruit and bread twice a week. After one term, teachers reported that students seemed more settled during the first lesson. The project did not solve every problem, but it showed how a practical idea and cooperation can improve the school day. The organisers now want to evaluate the programme before expanding it.",translation:"وقتی مدرسه‌ای متوجه شد بسیاری از دانش‌آموزان بدون صبحانه می‌آیند، معلمان و والدین پیشنهاد ایجاد برنامه صبحانه را مطرح کردند. مدرسه از خانواده‌ها درباره خوراکی‌های مفید و مقرون‌به‌صرفه پرسید. داوطلبان برنامه‌ای تنظیم کردند و مغازه‌های محلی هفته‌ای دو بار میوه و نان اهدا کردند. پس از یک ترم، معلمان گفتند دانش‌آموزان در درس اول آماده‌تر به نظر می‌رسند. پروژه همه مشکلات را حل نکرد، اما نشان داد همکاری می‌تواند روز مدرسه را بهتر کند. برگزارکنندگان می‌خواهند پیش از گسترش برنامه آن را ارزیابی کنند.",qs:[["Why was the breakfast club suggested?",["Many students arrived without breakfast — بسیاری بدون صبحانه می‌آمدند","The kitchen was closed — آشپزخانه تعطیل بود","Students wanted longer lessons — دانش‌آموزان درس طولانی‌تر خواستند"],0,"دلیل در جمله اول آمده است."],["What did the school ask families?",["To donate money — پول اهدا کنند","Which foods would be useful and affordable — چه خوراکی‌هایی مفید و مقرون‌به‌صرفه‌اند","To organise sports events — رویداد ورزشی برگزار کنند"],1,"مدرسه درباره نوع خوراکی‌ها نظر خواست."],["How often did shops donate food?",["Every day — هر روز","Once a month — ماهی یک بار","Twice a week — هفته‌ای دو بار"],2,"مغازه‌ها دو بار در هفته کمک می‌کردند."],["What do organisers plan to do next?",["Evaluate the programme — برنامه را ارزیابی کنند","Close the school — مدرسه را تعطیل کنند","Stop working with families — همکاری را متوقف کنند"],0,"قرار است برنامه را ارزیابی کنند."]]}   ];
  async function readingPage(){
    await loadLevel();
    window.__ehPage="reading";
    let index=Math.max(0,readingSets.findIndex(x=>x.level===userLevel));
    function draw(){
      const item=readingSets[index];
      panel("درک مطلب","Reading comprehension: متن را بخوان و به پرسش‌های مفهوم، جزئیات و استنباط پاسخ بده.",'<div class="learn-card"><span class="learn-chip">CEFR '+item.level+' · Reading '+(index+1)+' / '+readingSets.length+'</span><h3>'+esc(item.title)+'</h3><article class="learn-english reading-passage">'+esc(item.text)+'</article><details><summary>ترجمه و راهنمای فارسی (Persian translation)</summary><p>'+esc(item.translation)+'</p></details><button class="learn-btn" id="reading-questions">شروع سؤال‌های درک مطلب (Start questions)</button><button class="learn-btn secondary" id="reading-next">متن بعدی (Next reading)</button></div>');
      $("#reading-questions").onclick=()=>quizPage("reading-"+item.level,item.qs,"سؤال‌های درک مطلب","Reading comprehension: با توجه به متن پاسخ بده.");
      $("#reading-next").onclick=()=>{index=(index+1)%readingSets.length;draw();};
    }
    draw();
  }

  async function progressPage(){
    window.__ehPage="progress";panel("پیشرفت من","نتایج ثبت‌شده در حساب کاربری.",'<p>در حال دریافت آمار…</p>');
    try{const u=await db().auth.getUser();if(!u.data.user){panel("پیشرفت من","برای ذخیره و مشاهده پیشرفت در دستگاه‌های مختلف وارد حساب شو.","برای مشاهده پیشرفت باید وارد حساب کاربری شوی.");return;}
      const id=u.data.user.id;const [l,q]=await Promise.all([db().from("lesson_completions").select("*").eq("user_id",id),db().from("quiz_attempts").select("*").eq("user_id",id).order("completed_at",{ascending:false}).limit(30)]);
      if(l.error||q.error)throw l.error||q.error;const avg=q.data.length?Math.round(q.data.reduce((s,x)=>s+x.score,0)/q.data.length):0;
      panel("پیشرفت من","سطح فعلی: "+userLevel+" — "+levelNames[userLevel],'<div class="learn-grid"><div class="learn-card"><h2>'+l.data.length+'</h2><p>درس تکمیل‌شده</p></div><div class="learn-card"><h2>'+q.data.length+'</h2><p>آزمون انجام‌شده</p></div><div class="learn-card"><h2>'+avg+'%</h2><p>میانگین نمره</p></div></div><h3>آزمون‌های اخیر</h3>'+q.data.map(x=>'<div class="learn-question"><b>'+esc(x.quiz_key)+'</b> — '+x.score+'% <small>'+new Date(x.completed_at).toLocaleDateString("fa-IR")+'</small></div>').join(""));
    }catch(e){panel("پیشرفت من","خطا در دریافت اطلاعات.",'<div class="learn-error">'+esc(e.message)+'</div>');}
  }
  async function profilePage(){
    window.__ehPage="profile";await loadLevel();panel("پروفایل من","اطلاعات سطح و مسیر یادگیری.",'<div class="learn-card"><h3>سطح فعلی</h3><p>'+userLevel+' — '+levelNames[userLevel]+'</p><p>برای به‌روزرسانی سطح، آزمون تعیین سطح (Placement Test) را دوباره انجام بده.</p><button class="learn-btn" id="profile-placement">آزمون تعیین سطح (Placement Test)</button></div>');$("#profile-placement").onclick=placementPage;
  }

  const learningRouter=function(p){
    if(p==="dashboard"){location.reload();return;}
    if(p==="grammar")return grammarPage();
    if(p==="vocabulary")return vocabularyPage();
    if(p==="listening")return listeningPage();
    if(p==="pronunciation")return pronunciationPage();
    if(p==="tests")return testsPage();
    if(p==="placement")return placementPage();
    if(p==="writing")return writingPage();
    if(p==="speaking")return speakingPage();
    if(p==="progress")return progressPage();
    if(p==="profile")return profilePage();
    if(p==="reading")return readingPage();
  };
  window.__englishHubLearningOpenPage=learningRouter;
  window.__englishHubLearningReady=true;
  window.openPage=learningRouter;
  loadLevel();
  console.log("English Hub complete learning modules loaded.");
})();