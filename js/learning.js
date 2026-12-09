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
      ["weather","/ˈweðər/","وِذِر","noun","آب‌وهوا","the condition of the air outside","The weather is sunny today.","امروز هوا آفتابی است."]
    ],
    A2:[
      ["decide","/dɪˈsaɪd/","دیساید","verb","تصمیم گرفتن","to choose after thinking","We decided to stay home.","تصمیم گرفتیم خانه بمانیم."],
      ["crowded","/ˈkraʊdɪd/","کراودِد","adjective","شلوغ","full of people","The bus was very crowded.","اتوبوس خیلی شلوغ بود."],
      ["improve","/ɪmˈpruːv/","ایمپروو","verb","بهبود دادن","to become or make something better","I want to improve my English.","می‌خواهم انگلیسی‌ام را بهتر کنم."],
      ["appointment","/əˈpɔɪntmənt/","اَپوینتمِنت","noun","قرار ملاقات","an arrangement to meet someone","I have a doctor's appointment.","با پزشک وقت ملاقات دارم."],
      ["careful","/ˈkerfəl/","کِرفُل","adjective","مراقب، بادقت","giving attention to avoid mistakes or danger","Be careful when you cross the road.","هنگام عبور از خیابان مراقب باش."],
      ["available","/əˈveɪləbəl/","اَوِیلِبُل","adjective","در دسترس، موجود","able to be used or obtained","Is this room available?","این اتاق در دسترس است؟"]
    ],
    B1:[
      ["ambitious","/æmˈbɪʃəs/","اَمبیشِس","adjective","بلندپرواز","having a strong desire to succeed","She is an ambitious student.","او دانش‌آموزی بلندپرواز است."],
      ["reliable","/rɪˈlaɪəbəl/","ریلایِبُل","adjective","قابل اعتماد","able to be trusted","He is a reliable friend.","او دوست قابل اعتمادی است."],
      ["opportunity","/ˌɑːpərˈtuːnəti/","آپِرتونِتی","noun","فرصت","a situation that makes it possible to do something","This is a great opportunity.","این فرصت فوق‌العاده‌ای است."],
      ["achievement","/əˈtʃiːvmənt/","اَچیومِنت","noun","دستاورد","something important that you succeed in doing","Winning was a great achievement.","برنده شدن دستاورد بزرگی بود."],
      ["enthusiasm","/ɪnˈθuːziæzəm/","اِنثوزیَزِم","noun","اشتیاق","strong interest and excitement","She speaks with enthusiasm.","او با اشتیاق صحبت می‌کند."],
      ["environment","/ɪnˈvaɪrənmənt/","اِن‌وایرِنمِنت","noun","محیط زیست، محیط","the natural world or conditions around us","We should protect the environment.","باید از محیط زیست محافظت کنیم."]
    ],
    B2:[
      ["significant","/sɪɡˈnɪfɪkənt/","سیگنیفیکِنت","adjective","قابل‌توجه، مهم","large or important enough to have an effect","There has been a significant change.","تغییر قابل‌توجهی رخ داده است."],
      ["approach","/əˈproʊtʃ/","اَپروچ","noun/verb","رویکرد؛ نزدیک شدن","a way of dealing with something","We need a different approach.","به رویکرد متفاوتی نیاز داریم."],
      ["consequence","/ˈkɑːnsəkwens/","کانسِکوِنس","noun","پیامد","a result of an action or situation","Every choice has a consequence.","هر انتخابی پیامدی دارد."],
      ["maintain","/meɪnˈteɪn/","مِینتِین","verb","حفظ کردن","to keep something at the same level or condition","It is hard to maintain focus.","حفظ تمرکز دشوار است."],
      ["perspective","/pərˈspektɪv/","پِرسپِکتیو","noun","دیدگاه","a way of thinking about something","Try to see it from her perspective.","سعی کن از دیدگاه او نگاه کنی."],
      ["efficient","/ɪˈfɪʃənt/","اِفیشِنت","adjective","کارآمد","working well without wasting time or resources","This is an efficient method.","این روش کارآمدی است."]
    ],
    C1:[
      ["comprehensive","/ˌkɑːmprɪˈhensɪv/","کامپرِهِنسیو","adjective","جامع","including nearly all relevant details","The report provides a comprehensive analysis.","گزارش تحلیلی جامع ارائه می‌دهد."],
      ["ambiguous","/æmˈbɪɡjuəs/","اَمبیگیوئِس","adjective","مبهم، دوپهلو","having more than one possible meaning","The instructions were ambiguous.","دستورالعمل‌ها مبهم بودند."],
      ["undermine","/ˌʌndərˈmaɪn/","آندِرماین","verb","تضعیف کردن","to make someone or something weaker","Criticism can undermine confidence.","انتقاد می‌تواند اعتمادبه‌نفس را تضعیف کند."],
      ["inevitable","/ɪnˈevɪtəbəl/","اِنِوِیتِبُل","adjective","اجتناب‌ناپذیر","certain to happen and impossible to avoid","Change is inevitable.","تغییر اجتناب‌ناپذیر است."],
      ["persuasive","/pərˈsweɪsɪv/","پِرسوِیسیو","adjective","متقاعدکننده","good at making someone agree","She gave a persuasive argument.","او استدلالی متقاعدکننده ارائه کرد."],
      ["substantial","/səbˈstænʃəl/","سابستَنشِل","adjective","قابل‌توجه، چشمگیر","large in amount, value or importance","The project requires substantial investment.","این پروژه به سرمایه‌گذاری قابل‌توجه نیاز دارد."]
    ],
    C2:[
      ["meticulous","/məˈtɪkjələs/","مِتیکیولِس","adjective","بسیار دقیق","very careful about small details","She kept meticulous records.","او سوابق را با دقت موشکافانه نگه داشت."],
      ["ubiquitous","/juːˈbɪkwɪtəs/","یوبیکوئیتِس","adjective","همه‌جا حاضر","present or found everywhere","Smartphones have become ubiquitous.","گوشی‌های هوشمند همه‌جا فراگیر شده‌اند."],
      ["scrutinize","/ˈskruːtənaɪz/","اسکروتِنایز","verb","موشکافانه بررسی کردن","to examine something very carefully","The committee scrutinized the proposal.","کمیته پیشنهاد را موشکافانه بررسی کرد."],
      ["eloquent","/ˈeləkwənt/","اِلِکوِنت","adjective","شیوا و فصیح","able to express ideas clearly and effectively","He delivered an eloquent speech.","او سخنرانی شیوایی ارائه کرد."],
      ["pragmatic","/præɡˈmætɪk/","پِرَگمَتیک","adjective","عمل‌گرا","dealing with problems in a practical way","We need a pragmatic solution.","به راه‌حلی عمل‌گرایانه نیاز داریم."],
      ["resilient","/rɪˈzɪliənt/","ریزِیلیِنت","adjective","تاب‌آور","able to recover quickly from difficulties","The community proved resilient.","جامعه تاب‌آوری خود را نشان داد."]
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
    {title:"Technology and attention",level:"B2",text:"Although digital devices make information easier to access, constant notifications can interrupt concentration. One practical solution is to turn off nonessential alerts while working on demanding tasks.",qs:[["What problem do notifications cause?",["They reduce internet speed","They interrupt concentration","They delete information"],1,"interrupt concentration یعنی قطع کردن تمرکز."],["What solution is suggested?",["Buying a new device","Working longer","Turning off nonessential alerts"],2,"پیشنهاد متن خاموش کردن اعلان‌های غیرضروری است."]]}
  ];

  let userLevel=localStorage.getItem("eh_level")||"B1";
  let activeUtterance=null;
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
  function speak(text,rate=.9){
    if(!("speechSynthesis" in window))throw new Error("مرورگر این دستگاه پخش گفتار را پشتیبانی نمی‌کند.");
    speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang="en-US";u.rate=rate;
    const voices=speechSynthesis.getVoices();const v=voices.find(x=>x.lang==="en-US")||voices.find(x=>x.lang.startsWith("en"));if(v)u.voice=v;
    activeUtterance=u;speechSynthesis.speak(u);return u;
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
    window.__ehPage="vocabulary";const bank=words[userLevel]||words.B1;let i=0;
    function draw(){
      const w=bank[i];
      panel("واژگان","واژه‌ها بر اساس سطح "+userLevel+" انتخاب شده‌اند. تلفظ IPA و راهنمای فارسی، تعریف انگلیسی و مثال همراه ترجمه دارد.",'<div class="learn-card"><span class="learn-chip">'+userLevel+' · '+(i+1)+' از '+bank.length+'</span><div class="vocab-word">'+esc(w[0])+'</div><div class="vocab-meta"><div><small>IPA</small><br>'+esc(w[1])+'</div><div><small>تلفظ تقریبی فارسی</small><br>'+esc(w[2])+'</div><div><small>Part of speech</small><br>'+esc(w[3])+'</div><div><small>معنی</small><br>'+esc(w[4])+'</div></div><h3>Definition</h3><p dir="ltr">'+esc(w[5])+'</p><h3>Example</h3><div class="learn-english">'+esc(w[6])+'</div><h3>ترجمه مثال</h3><p>'+esc(w[7])+'</p><div class="audio-controls"><button class="learn-btn" id="word-audio">🔊 شنیدن تلفظ</button><button class="learn-btn secondary" id="word-slow">پخش آهسته</button><button class="learn-btn secondary" id="word-example">شنیدن مثال</button></div><div id="word-status" class="learn-muted"></div><button class="learn-btn secondary" id="word-prev">قبلی</button><button class="learn-btn" id="word-next">واژه بعدی</button></div>');
      $("#word-audio").onclick=()=>playWord(w[0],.9);$("#word-slow").onclick=()=>playWord(w[0],.65);$("#word-example").onclick=()=>playWord(w[6],.88);
      $("#word-prev").onclick=()=>{i=(i-1+bank.length)%bank.length;draw();};$("#word-next").onclick=async()=>{await saveLesson("vocabulary",userLevel+"-"+w[0]);i=(i+1)%bank.length;draw();};
    }
    function playWord(text,rate){try{const u=speak(text,rate);$("#word-status").textContent="در حال پخش صدای انگلیسی دستگاه…";u.onend=()=>$("#word-status").textContent="پخش تمام شد.";u.onerror=()=>$("#word-status").textContent="پخش صدا ناموفق بود.";}catch(e){$("#word-status").textContent=e.message;}}
    draw();
  }

  function quizPage(key,qs,title,intro){
    window.__ehPage=key==="placement"?"placement":"tests";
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
      panel("شنیداری","تمرین شنیداری با صدای انگلیسی تولیدشده در مرورگر؛ امکان تکرار و تغییر سرعت دارد. متن تا زمان باز کردن بخش نمایش متن مخفی می‌ماند.",'<div class="learn-card"><span class="learn-chip">'+x.level+'</span><h3>'+esc(x.title)+'</h3><p>اول گوش بده؛ چند بار پخش کن و بعد به پرسش‌ها جواب بده.</p><div class="audio-controls"><button class="learn-btn" id="listen-play">▶ پخش صدا</button><button class="learn-btn secondary" id="listen-slow">پخش آهسته</button><button class="learn-btn secondary" id="listen-stop">توقف</button></div><div id="listen-status" class="learn-muted" aria-live="polite"></div><details><summary>نمایش متن پس از گوش دادن</summary><p class="learn-english">'+esc(x.text)+'</p></details><button class="learn-btn" id="listen-quiz">شروع سؤال‌های شنیداری</button><button class="learn-btn secondary" id="listen-next">تمرین بعدی</button></div>');
      const play=rate=>{try{const u=speak(x.text,rate);$("#listen-status").textContent="در حال پخش صدای انگلیسی دستگاه…";u.onend=()=>$("#listen-status").textContent="پخش تمام شد؛ می‌توانی به سؤال‌ها پاسخ بدهی.";u.onerror=()=>$("#listen-status").textContent="پخش صدا ناموفق بود. مرورگر دیگری را امتحان کن.";}catch(e){$("#listen-status").textContent=e.message;}};
      $("#listen-play").onclick=()=>play(.9);$("#listen-slow").onclick=()=>play(.7);$("#listen-stop").onclick=()=>{speechSynthesis.cancel();$("#listen-status").textContent="پخش متوقف شد.";};
      $("#listen-quiz").onclick=()=>quizPage("listening-"+x.level,x.qs,"سؤال‌های شنیداری","بر اساس چیزی که شنیدی پاسخ بده.");
      $("#listen-next").onclick=()=>{i=(i+1)%listeningSets.length;draw();};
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