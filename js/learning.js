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
    ["No sooner ___ the announcement than the crowd erupted.",["they heard","had they heard","they had heard","did they hear"],1,"C2","No sooner در ابتدای جمله با وارونگی Past Perfect می‌آید."]
  ];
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
    {title:"Daily routine",level:"A1",text:"I usually wake up at seven o'clock. I have breakfast with my family and then I walk to school. My classes start at eight.",qs:[["What time does the speaker usually wake up?",["At six","At seven","At eight"],1,"او می‌گوید ساعت هفت بیدار می‌شود."],["How does the speaker go to school?",["By bus","By car","On foot"],2,"walk to school یعنی پیاده به مدرسه رفتن."]]},
    {title:"A change of plans",level:"B1",text:"We had planned to have a picnic on Saturday, but the weather forecast said it would rain heavily. Instead, we booked a table at a small restaurant near the station.",qs:[["Why did they change their plan?",["Someone was ill","Heavy rain was expected","The restaurant was closed"],1,"دلیل تغییر برنامه، پیش‌بینی باران شدید بود."],["Where did they book a table?",["Near the station","At the park","At home"],0,"رستوران نزدیک ایستگاه بود."]]},
    {title:"A busy morning",level:"A1",text:"Tom gets up at six thirty. He takes a shower, eats eggs for breakfast, and leaves home at seven thirty. He walks to the bus stop with his sister.",qs:[["What time does Tom get up?",["Six thirty","Seven thirty","Eight"],0,"تام ساعت شش و نیم بیدار می‌شود."],["Who walks with Tom?",["His brother","His sister","His friend"],1,"او با خواهرش تا ایستگاه می‌رود."]]},
    {title:"Planning a weekend",level:"A2",text:"Mina wanted to visit a museum on Saturday, but she discovered that it was closed. She checked the website and found an art exhibition that opened on Sunday afternoon.",qs:[["Why couldn't Mina visit the museum on Saturday?",["It was closed","She was ill","It was too far"],0,"موزه شنبه تعطیل بود."],["When does the exhibition open?",["Saturday morning","Sunday afternoon","Monday evening"],1,"نمایشگاه یکشنبه بعدازظهر باز می‌شود."]]},
    {title:"Learning a new skill",level:"B1",text:"When Daniel started learning to code, he found it difficult to understand basic concepts. Instead of giving up, he divided each problem into smaller tasks and practised for thirty minutes every day. After a few months, he became more confident.",qs:[["What did Daniel do when coding felt difficult?",["He stopped studying","He broke problems into smaller tasks","He changed his teacher"],1,"او مسئله‌ها را به کارهای کوچک‌تر تقسیم کرد."],["What changed after a few months?",["He became more confident","He forgot the basics","He stopped practising"],0,"بعد از چند ماه اعتمادبه‌نفس بیشتری پیدا کرد."]]},
    {title:"A community project",level:"B2",text:"The local council has introduced a project to reduce food waste. Restaurants can donate unused meals to community centres, where volunteers distribute them to families. The organisers say the programme will be evaluated after six months.",qs:[["What is the main aim of the project?",["To increase restaurant profits","To reduce food waste","To build more restaurants"],1,"هدف اصلی کاهش دورریز غذاست."],["When will the programme be evaluated?",["After six months","After one year","Every week"],0,"پس از شش ماه ارزیابی می‌شود."]]},
    {title:"The value of curiosity",level:"C1",text:"Curiosity is often treated as a personal trait, yet it can also be cultivated through deliberate habits. Asking precise questions, examining unfamiliar viewpoints, and remaining open to contradictory evidence can deepen understanding. Intellectual humility is essential because confidence should never replace careful investigation.",qs:[["How can curiosity be developed?",["By avoiding unfamiliar ideas","Through deliberate habits and questioning","By accepting every claim"],1,"کنجکاوی با عادت‌های آگاهانه و پرسشگری پرورش می‌یابد."],["What should confidence not replace?",["Careful investigation","Open discussion","Creative thinking"],0,"اعتمادبه‌نفس نباید جای بررسی دقیق را بگیرد."]]},
    {title:"A helpful neighbour",level:"A2",text:"Last week, our new neighbour moved into the flat next door. She was carrying several boxes, so my brother and I offered to help. After we finished, she invited us in for tea.",qs:[["Why did they help their neighbour?",["She was carrying boxes","She had lost her keys","She needed a taxi"],0,"She was carrying several boxes."],["What did she do after they helped?",["She went shopping","She invited them for tea","She called a friend"],1,"She invited them in for tea."]]},
    {title:"A useful invention",level:"B2",text:"Many inventions begin with a simple observation. A designer notices a problem in everyday life and tries to develop a practical solution. However, a successful invention must be reliable, affordable, and easy for people to use.",qs:[["How do many inventions begin?",["With a simple observation","With a large company","With expensive materials"],0,"They begin with a simple observation."],["What qualities should a successful invention have?",["It should be complicated","It should be reliable and affordable","It should be difficult to use"],1,"It should be reliable and affordable."]]},
    {title:"The limits of prediction",level:"C2",text:"Although predictive models can reveal patterns that would otherwise remain obscure, their conclusions are only as dependable as the assumptions and evidence on which they rest. Responsible interpretation therefore requires scrutiny of uncertainty, potential bias, and the context in which the data were collected.",qs:[["What determines how dependable model conclusions are?",["The popularity of the model","The assumptions and evidence behind them","The length of the report"],1,"Their assumptions and evidence determine reliability."],["What should responsible interpretation examine?",["Only the final prediction","Uncertainty, bias, and data context","The model's appearance"],1,"It should examine uncertainty, bias, and context."]]}
  ];

  let userLevel=localStorage.getItem("eh_level")||"B1";
  let activeUtterance=null;
  let activeAudio=null;
  let audioRunId=0;
  function panel(title,intro,html){
    $("#page-heading").textContent=title;$("#current-section").textContent=title;
    $(".content-grid").innerHTML='<section class="learn-panel"><h2>'+esc(title)+'</h2><p class="learn-muted">'+esc(intro||"")+'</p>'+html+'</section>';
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
    if(synth)try{synth.cancel();synth.resume();}catch(e){}
    const hasNative=!!synth&&typeof window.SpeechSynthesisUtterance==="function";
    const u=hasNative?new SpeechSynthesisUtterance(phrase):{onstart:null,onend:null,onerror:null};
    activeUtterance=u;
    let started=false,finished=false,fallbackStarted=false,launchTimer=null;
    const current=()=>runId===audioRunId;
    const notify=(event,arg)=>{
      if(!current())return;
      const data=arg||{};
      const callback=handlers[event];
      if(typeof callback==="function")callback(data);
      const fn=u["on"+event];
      if(typeof fn==="function")fn(data);
    };
    const fallback=()=>{
      if(!current()||fallbackStarted||finished)return;
      fallbackStarted=true;
      if(launchTimer)clearTimeout(launchTimer);
      if(synth)try{synth.cancel();}catch(e){}
      const chunks=(phrase.match(/[^.!?]+[.!?]?/g)||[phrase]).map(x=>x.trim()).filter(Boolean);
      let chunkIndex=0;
      const playChunk=()=>{
        if(!current())return;
        const audio=new Audio("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q="+encodeURIComponent(chunks[chunkIndex]));
        activeAudio=audio;
        audio.playbackRate=Math.max(.7,Math.min(1.2,rate));
        audio.onplaying=()=>{if(!started){started=true;notify("start");}};
        audio.onended=()=>{
          if(!current())return;
          if(chunkIndex<chunks.length-1){chunkIndex++;playChunk();}
          else{finished=true;activeAudio=null;notify("end");}
        };
        audio.onerror=()=>{if(!current())return;finished=true;activeAudio=null;notify("error",{error:"audio-failed"});};
        const p=audio.play();
        if(p&&p.catch)p.catch(()=>{if(current()&&!finished){finished=true;activeAudio=null;notify("error",{error:"audio-blocked"});}});
      };
      playChunk();
    };
    if(!hasNative){fallback();return u;}
    u.lang="en-US";u.rate=Math.max(.55,Math.min(1.15,rate));u.pitch=1;u.volume=1;
    u.addEventListener("start",()=>{if(!current()||fallbackStarted)return;started=true;if(launchTimer)clearTimeout(launchTimer);notify("start");});
    u.addEventListener("end",()=>{if(!current()||fallbackStarted)return;finished=true;if(launchTimer)clearTimeout(launchTimer);activeUtterance=null;notify("end");});
    u.addEventListener("error",event=>{if(current()&&!fallbackStarted&&!finished)fallback();});
    const launch=()=>{
      if(!current()||finished||fallbackStarted)return;
      try{
        const voices=synth.getVoices()||[];
        const voice=voices.find(x=>/^en-US$/i.test(x.lang))||voices.find(x=>/^en/i.test(x.lang));
        if(voice)u.voice=voice;
        synth.resume();
        synth.speak(u);
        launchTimer=setTimeout(()=>{if(current()&&!started&&!finished&&!fallbackStarted)fallback();},5000);
      }catch(e){fallback();}
    };
    if(!synth.getVoices().length){
      let done=false;
      const ready=()=>{if(done||!current())return;done=true;synth.removeEventListener("voiceschanged",ready);launch();};
      synth.addEventListener("voiceschanged",ready);
      setTimeout(ready,1200);
    }else launch();
    return u;
  }

  async function grammarPage(){
    await loadLevel();
    window.__ehPage="grammar";
    const list=grammar.filter(g=>levels.indexOf(g[1])<=levels.indexOf(userLevel));
    panel("گرامر","مسیر جامع گرامر از A1 تا C1؛ درس‌ها بر اساس سطح تعیین‌شده مرتب شده‌اند.",'<p>سطح فعلی: <b>'+userLevel+' — '+levelNames[userLevel]+'</b></p><div class="learn-grid">'+list.map((g,i)=>'<article class="learn-card"><span class="learn-chip">'+g[1]+'</span><h3>'+esc(g[0])+'</h3><p>'+esc(g[2])+'</p><button class="learn-btn" data-grammar="'+i+'">مشاهده درس کامل</button></article>').join("")+'</div>');
    document.querySelectorAll("[data-grammar]").forEach(b=>b.onclick=()=>{
      const g=list[Number(b.dataset.grammar)];
      panel(g[0],"سطح "+g[1]+" | "+levelNames[g[1]],'<h3>کاربرد</h3><p>'+esc(g[2])+'</p><h3>ساختار (Structure)</h3><div class="grammar-structure">'+esc(g[3])+'</div><h3>مثال‌ها</h3><div class="learn-english">'+esc(g[4])+'</div><h3>معنی فارسی</h3><p>'+esc(g[5])+'</p><h3>نکته مهم</h3><p>'+esc(g[6])+'</p><button class="learn-btn" id="grammar-practice">تمرین این مبحث</button><button class="learn-btn secondary" id="grammar-back">بازگشت به فهرست</button>');
      $("#grammar-back").onclick=grammarPage;$("#grammar-practice").onclick=()=>freeAnswer("grammar",g[0],"Write three original English sentences using "+g[0]+".");
    });
  }
  async function vocabularyPage(){
    await loadLevel();
    window.__ehPage="vocabulary";
    const bank=words[userLevel]||words.B1;
    const render=items=>{
      const cards=items.map((w,n)=>'<article class="learn-question"><div class="vocab-word">'+(n+1)+'. '+esc(w[0])+'</div><div class="vocab-meta"><div><small>IPA</small><br>'+esc(w[1])+'</div><div><small>تلفظ فارسی</small><br>'+esc(w[2])+'</div><div><small>نقش دستوری</small><br>'+esc(w[3])+'</div><div><small>معنی</small><br>'+esc(w[4])+'</div></div><p><b>Definition:</b> <span dir="ltr">'+esc(w[5])+'</span></p><div class="learn-english">'+esc(w[6])+'</div><p>'+esc(w[7])+'</p><button class="learn-btn secondary" type="button" data-word-audio="'+n+'">🔊 شنیدن واژه</button><button class="learn-btn secondary" type="button" data-example-audio="'+n+'">شنیدن مثال</button></article>').join("");
      panel("واژگان","تمام "+bank.length+" واژه سطح "+userLevel+" در این فهرست آمده‌اند. می‌توانی تلفظ هر واژه و مثالش را جداگانه پخش کنی.",'<label for="vocab-search">جست‌وجوی واژه یا معنی</label><input class="learn-input" id="vocab-search" type="search" placeholder="Search words..."><p class="learn-muted" id="vocab-count">'+items.length+' واژه</p><div id="vocab-list">'+cards+'</div><div id="vocab-status" class="learn-muted" aria-live="polite"></div>');
      const search=$("#vocab-search");
      search.value=search.dataset.query||"";
      search.oninput=()=>{
        const q=search.value.trim().toLowerCase();
        const filtered=bank.map((w,n)=>({w,n})).filter(x=>x.w.slice(0,8).join(" ").toLowerCase().includes(q));
        $("#vocab-count").textContent=filtered.length+" واژه";
        $("#vocab-list").innerHTML=filtered.map(({w,n})=>'<article class="learn-question"><div class="vocab-word">'+(n+1)+'. '+esc(w[0])+'</div><div class="vocab-meta"><div><small>IPA</small><br>'+esc(w[1])+'</div><div><small>تلفظ فارسی</small><br>'+esc(w[2])+'</div><div><small>نقش دستوری</small><br>'+esc(w[3])+'</div><div><small>معنی</small><br>'+esc(w[4])+'</div></div><p><b>Definition:</b> <span dir="ltr">'+esc(w[5])+'</span></p><div class="learn-english">'+esc(w[6])+'</div><p>'+esc(w[7])+'</p><button class="learn-btn secondary" type="button" data-word-audio="'+n+'">🔊 شنیدن واژه</button><button class="learn-btn secondary" type="button" data-example-audio="'+n+'">شنیدن مثال</button></article>').join("")||'<p class="learn-muted">واژه‌ای پیدا نشد.</p>';
        bindAudio();
      };
      function bindAudio(){
        document.querySelectorAll("[data-word-audio]").forEach(b=>b.onclick=()=>play(bank[Number(b.dataset.wordAudio)][0]));
        document.querySelectorAll("[data-example-audio]").forEach(b=>b.onclick=()=>play(bank[Number(b.dataset.exampleAudio)][6]));
      }
      function play(text){
        const status=$("#vocab-status");
        try{
          status.textContent="در حال آماده‌سازی صدای انگلیسی…";
          speak(text,.88,{start:()=>status.textContent="🔊 صدا در حال پخش است…",end:()=>status.textContent="پخش تمام شد.",error:e=>status.textContent="پخش صدا ناموفق بود: "+(e.error||"خطای صوتی")});
        }catch(e){status.textContent=e.message;}
      }
      bindAudio();
    };
    render(bank);
  }

  function quizPage(key,qs,title,intro){
    window.__ehPage=key==="placement"?"placement":key.startsWith("listening-")?"listening":"tests";
    panel(title,intro,'<form id="eh-quiz">'+qs.map((q,i)=>'<div class="learn-question"><strong>'+(i+1)+'. '+esc(q[0])+'</strong>'+q[1].map((a,j)=>'<label class="learn-option"><input required type="radio" name="q'+i+'" value="'+j+'"> '+esc(a)+'</label>').join("")+'</div>').join("")+'<button class="learn-btn" type="submit">ثبت و بررسی پاسخ‌ها</button></form><div id="eh-result"></div>');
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
        $("#eh-result").insertAdjacentHTML("afterbegin",'<div class="learn-result"><h3>سطح تخمینی: '+level+' — '+levelNames[level]+'</h3><p>این آزمون ۲۴ سؤال گرامر و واژگان دارد؛ نتیجه یک تخمین آموزشی است و برای تعیین سطح دقیق‌تر باید شنیداری، خواندن، نوشتن و مکالمه نیز سنجیده شوند.</p><button class="learn-btn" id="level-vocab">واژگان سطح '+level+'</button><button class="learn-btn secondary" id="level-grammar">گرامر سطح من</button></div>');
        $("#level-vocab").onclick=vocabularyPage;$("#level-grammar").onclick=grammarPage;
      }
    };
  }
  function placementPage(){quizPage("placement",placement,"آزمون تعیین سطح CEFR","۲۴ سؤال از آسان به دشوار. بدون کمک پاسخ بده؛ سطح A1 تا C2 پس از پایان تخمین زده می‌شود.");}
  function testsPage(){quizPage("tests",exams,"آزمون جامع گرامر","۱۰ سؤال از مباحث مختلف. پس از ثبت، پاسخ درست و دلیل تمام پاسخ‌های اشتباه نمایش داده می‌شود.");}

  function listeningPage(){
    window.__ehPage="listening";let i=0;
    function draw(){
      const x=listeningSets[i];
      panel("شنیداری","ابتدا بدون دیدن متن گوش بده؛ امکان پخش آهسته، تکرار و شنیدن جمله‌به‌جمله وجود دارد.",'<div class="learn-card"><span class="learn-chip">'+x.level+' · تمرین '+(i+1)+' از '+listeningSets.length+'</span><h3>'+esc(x.title)+'</h3><p>برای شروع دکمه پخش را بزن.</p><div class="audio-controls"><button class="learn-btn" id="listen-play">▶ پخش کامل</button><button class="learn-btn secondary" id="listen-slow">پخش آهسته</button><button class="learn-btn secondary" id="listen-stop">توقف</button></div><div id="listen-status" class="learn-muted" aria-live="polite">آماده پخش</div><details><summary>نمایش متن و پخش جمله‌ای</summary><p class="learn-english">'+esc(x.text)+'</p>'+x.text.split(/(?<=[.!?])\s+/).map((s,n)=>'<button class="learn-btn secondary" data-sentence="'+n+'">▶ جمله '+(n+1)+'</button>').join("")+'</details><button class="learn-btn" id="listen-quiz">شروع سؤال‌های شنیداری</button><button class="learn-btn secondary" id="listen-next">تمرین بعدی</button></div>');
      const status=$("#listen-status");
      const play=(txt,rate)=>{try{status.textContent="در حال آماده‌سازی صدا…";speak(txt,rate,{start:()=>status.textContent="🔊 صدا در حال پخش است…",end:()=>status.textContent="پخش تمام شد؛ حالا به سؤال‌ها پاسخ بده.",error:e=>status.textContent="خطای پخش صدا: "+(e.error||"نامشخص")+"؛ صدای دستگاه یا اتصال اینترنت را بررسی کن."});}catch(e){status.textContent=e.message;}};
      $("#listen-play").onclick=()=>play(x.text,.92);$("#listen-slow").onclick=()=>play(x.text,.68);
      $("#listen-stop").onclick=()=>{stopAudio();status.textContent="پخش متوقف شد."};
      document.querySelectorAll("[data-sentence]").forEach(b=>b.onclick=()=>play(x.text.split(/(?<=[.!?])\s+/)[Number(b.dataset.sentence)],.82));
      $("#listen-quiz").onclick=()=>quizPage("listening-"+x.level,x.qs,"سؤال‌های شنیداری","بر اساس چیزی که شنیدی پاسخ بده.");
      $("#listen-next").onclick=()=>{stopAudio();i=(i+1)%listeningSets.length;draw();};
    }draw();
  }
  function pronunciationPage(){
    window.__ehPage="pronunciation";let i=0;
    const drills=[
      {title:"تفاوت /iː/ و /ɪ/",items:[["sheep","/ʃiːp/","گوسفند"],["ship","/ʃɪp/","کشتی"],["leave","/liːv/","ترک کردن"],["live","/lɪv/","زندگی کردن"]],tip:"/iː/ کشیده‌تر است؛ /ɪ/ کوتاه‌تر ادا می‌شود."},
      {title:"تفاوت /æ/ و /ʌ/",items:[["cat","/kæt/","گربه"],["cut","/kʌt/","بریدن"],["bad","/bæd/","بد"],["bus","/bʌs/","اتوبوس"]],tip:"در /æ/ دهان بازتر است؛ /ʌ/ کوتاه و مرکزی است."},
      {title:"صداهای /θ/ و /ð/",items:[["think","/θɪŋk/","فکر کردن"],["three","/θriː/","سه"],["this","/ðɪs/","این"],["mother","/ˈmʌðər/","مادر"]],tip:"نوک زبان کمی بین دندان‌ها قرار می‌گیرد؛ /θ/ بی‌صدا و /ð/ صدادار است."},
      {title:"تفاوت /w/ و /v/",items:[["west","/west/","غرب"],["vest","/vest/","جلیقه"],["wine","/waɪn/","شراب"],["vine","/vaɪn/","تاک"]],tip:"برای /w/ لب‌ها گرد می‌شوند؛ برای /v/ دندان بالا به لب پایین نزدیک می‌شود."},
      {title:"تکیه کلمه و جمله",items:[["PHOtograph","/ˈfoʊtəɡræf/","عکس"],["phoTOgrapher","/fəˈtɑːɡrəfər/","عکاس"],["I WANT to learn English.","sentence stress","می‌خواهم انگلیسی یاد بگیرم."],["She bought a NEW phone.","sentence stress","او یک گوشی جدید خرید."]],tip:"بخش یا واژه مهم را برجسته‌تر ادا کن؛ همه هجاها به یک اندازه قوی نیستند."}
    ];
    function draw(){const d=drills[i];panel("تلفظ","به نمونه گوش بده و سپس با صدای بلند تکرار کن. این بخش صدای نمونه را پخش می‌کند؛ ارزیابی خودکار صدای زبان‌آموز هنوز فعال نیست.",'<div class="learn-card"><span class="learn-chip">تمرین '+(i+1)+' از '+drills.length+'</span><h3>'+esc(d.title)+'</h3><p>'+esc(d.tip)+'</p>'+d.items.map((w,n)=>'<div class="learn-question"><div class="vocab-word">'+esc(w[0])+'</div><p>'+esc(w[1])+' · '+esc(w[2])+'</p><button class="learn-btn" data-pron="'+n+'">🔊 شنیدن تلفظ</button></div>').join("")+'<div id="pron-status" class="learn-muted" aria-live="polite"></div><button class="learn-btn secondary" id="pron-prev">قبلی</button><button class="learn-btn" id="pron-next">تمرین بعدی</button></div>');
      document.querySelectorAll("[data-pron]").forEach(b=>b.onclick=()=>{const w=d.items[Number(b.dataset.pron)][0];try{$("#pron-status").textContent="در حال آماده‌سازی…";speak(w,.78,{start:()=>$("#pron-status").textContent="🔊 در حال پخش: "+w,end:()=>$("#pron-status").textContent="حالا خودت تکرار کن: "+w,error:e=>$("#pron-status").textContent="خطای پخش: "+(e.error||"نامشخص")+"؛ اتصال اینترنت یا صدای مرورگر را بررسی کن."});}catch(e){$("#pron-status").textContent=e.message;}});
      $("#pron-prev").onclick=()=>{i=(i-1+drills.length)%drills.length;draw();};$("#pron-next").onclick=()=>{i=(i+1)%drills.length;draw();};
    }draw();
  }
  async function reviewText(task,text,extra,out,btn){
    btn.disabled=true;btn.textContent="در حال بررسی…";out.textContent="هوش مصنوعی در حال بررسی پاسخ است…";
    try{const answer=await askAI(task,text,extra);showFeedback(out,answer);await saveLesson(task==="writing_review"?"writing":"speaking",task+"-"+Date.now());}
    catch(e){out.innerHTML='<div class="learn-error">'+esc(e.message)+'</div>';}
    finally{btn.disabled=false;btn.textContent="تصحیح کامل";}
  }
  function writingPage(){
    window.__ehPage="writing";
    panel("کارگاه نوشتن","متنت را بنویس؛ خطاهای گرامری، واژگانی، املایی، جمله‌بندی و انسجام بررسی و اصلاح می‌شوند.",'<label>موضوع</label><input class="learn-input" id="write-topic" value="My goals for the future"><label>نوع نوشته</label><select class="learn-input" id="write-kind"><option value="paragraph">پاراگراف</option><option value="essay">مقاله</option><option value="email">ایمیل</option><option value="story">داستان</option></select><label>متن انگلیسی</label><textarea class="learn-textarea" id="write-text" placeholder="Write your paragraph or essay in English..."></textarea><button class="learn-btn" id="write-review">تصحیح کامل</button><div id="write-feedback"></div>');
    $("#write-review").onclick=()=>{const t=$("#write-text").value.trim(),out=$("#write-feedback"),btn=$("#write-review");if(!t){out.innerHTML='<div class="learn-error">اول متن انگلیسی‌ات را بنویس.</div>';return;}reviewText("writing_review",t,{topic:$("#write-topic").value,writingType:$("#write-kind").value},out,btn);};
  }
  function freeAnswer(kind,title,prompt){
    window.__ehPage=kind==="speaking"?"speaking":"reading";
    panel(title,"پاسخت را به انگلیسی بنویس؛ سامانه خطاها را پیدا می‌کند و شکل درست را همراه دلیل نشان می‌دهد.",'<p>'+esc(prompt)+'</p><textarea class="learn-textarea" id="free-text" placeholder="Write your answer in English..."></textarea><button class="learn-btn" id="free-check">تصحیح کامل</button><div id="free-feedback"></div>');
    $("#free-check").onclick=()=>{const t=$("#free-text").value.trim(),out=$("#free-feedback"),btn=$("#free-check");if(!t){out.innerHTML='<div class="learn-error">اول پاسخ خودت را بنویس.</div>';return;}reviewText(kind==="speaking"?"speaking_review":"answer_review",t,{prompt},out,btn);};
  }
  function speakingPage(){freeAnswer("speaking","تمرین مکالمه و پاسخ آزاد","Answer in English: What are your plans for the next five years? Explain your reasons and give examples.");}
  function readingPage(){freeAnswer("reading","تمرین درک مطلب و خلاصه‌نویسی","Read an English article or story, then write a short summary in English. The system will correct your summary.");}

  async function progressPage(){
    window.__ehPage="progress";panel("پیشرفت من","نتایج ثبت‌شده در حساب کاربری.",'<p>در حال دریافت آمار…</p>');
    try{const u=await db().auth.getUser();if(!u.data.user){panel("پیشرفت من","برای ذخیره و مشاهده پیشرفت در دستگاه‌های مختلف وارد حساب شو.","برای مشاهده پیشرفت باید وارد حساب کاربری شوی.");return;}
      const id=u.data.user.id;const [l,q]=await Promise.all([db().from("lesson_completions").select("*").eq("user_id",id),db().from("quiz_attempts").select("*").eq("user_id",id).order("completed_at",{ascending:false}).limit(30)]);
      if(l.error||q.error)throw l.error||q.error;const avg=q.data.length?Math.round(q.data.reduce((s,x)=>s+x.score,0)/q.data.length):0;
      panel("پیشرفت من","سطح فعلی: "+userLevel+" — "+levelNames[userLevel],'<div class="learn-grid"><div class="learn-card"><h2>'+l.data.length+'</h2><p>درس تکمیل‌شده</p></div><div class="learn-card"><h2>'+q.data.length+'</h2><p>آزمون انجام‌شده</p></div><div class="learn-card"><h2>'+avg+'%</h2><p>میانگین نمره</p></div></div><h3>آزمون‌های اخیر</h3>'+q.data.map(x=>'<div class="learn-question"><b>'+esc(x.quiz_key)+'</b> — '+x.score+'% <small>'+new Date(x.completed_at).toLocaleDateString("fa-IR")+'</small></div>').join(""));
    }catch(e){panel("پیشرفت من","خطا در دریافت اطلاعات.",'<div class="learn-error">'+esc(e.message)+'</div>');}
  }
  async function profilePage(){
    window.__ehPage="profile";await loadLevel();panel("پروفایل من","اطلاعات سطح و مسیر یادگیری.",'<div class="learn-card"><h3>سطح فعلی</h3><p>'+userLevel+' — '+levelNames[userLevel]+'</p><p>برای به‌روزرسانی سطح، آزمون تعیین سطح را دوباره انجام بده.</p><button class="learn-btn" id="profile-placement">آزمون تعیین سطح</button></div>');$("#profile-placement").onclick=placementPage;
  }

  window.openPage=function(p){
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
  loadLevel();
  console.log("English Hub complete learning modules loaded.");
})();