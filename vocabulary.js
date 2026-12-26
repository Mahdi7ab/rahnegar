// Meanings are Persian glosses in the context of these interview cards, not exhaustive definitions.
const rows = `
ability|توانایی
accept|پذیرفتن
accessible|دسترس‌پذیر|/əkˈsesəbəl/
accessibility|دسترس‌پذیری|/əkˌsesəˈbɪləti/
achieve|دست یافتن به
actual|واقعی
add|اضافه کردن
additional|اضافی
agree|توافق کردن
alignment|هم‌ترازی
allow|اجازه دادن
aloud|با صدای بلند|/əˈlaʊd/
already|از قبل
angular|انگولار، چارچوب توسعهٔ رابط کاربری|/ˈæŋɡjələr/
answer|پاسخ؛ پاسخ دادن|/ˈænsər/
application|برنامه؛ درخواست استخدام|/ˌæplɪˈkeɪʃən/
approach|روش، رویکرد|/əˈproʊtʃ/
appropriate|مناسب|/əˈproʊpriət/
architecture|معماری|/ˈɑːrkɪtektʃər/
arrive|رسیدن
assume|فرض کردن|/əˈsuːm/
assumption|فرض|/əˈsʌmpʃən/
asynchronous|غیرهم‌زمان|/eɪˈsɪŋkrənəs/
attach|متصل کردن
avoid|پرهیز کردن|/əˈvɔɪd/
await|منتظر ماندن؛ کلیدواژهٔ انتظار ناهم‌زمان
backend|بخش سمت سرور|/ˈbæk end/
baseline|خط مبنا برای مقایسه|/ˈbeɪslaɪn/
behavior|رفتار|/bɪˈheɪvjər/
belong|تعلق داشتن
binding|اتصال داده یا ورودی به مقصد|/ˈbaɪndɪŋ/
body|بدنه، مثلاً بدنهٔ پاسخ HTTP
boundary|مرز|/ˈbaʊndəri/
breaking|ناسازگارکننده؛ تغییری که مصرف‌کنندهٔ قبلی را می‌شکند
briefly|به‌اختصار
browser|مرورگر|/ˈbraʊzər/
build|ساختن؛ خروجی ساخت برنامه
cache|حافظهٔ موقت؛ موقت ذخیره کردن|/kæʃ/
caching|ذخیره‌سازی موقت|/ˈkæʃɪŋ/
callback|تابعی که بعداً فراخوانی می‌شود
cancel|لغو کردن|/ˈkænsəl/
cancellation|لغو|/ˌkænsəˈleɪʃən/
carry|در بر داشتن؛ حمل کردن
catch|گرفتن یا مدیریت کردن، مثلاً خطا
cause|سبب شدن؛ علت
change|تغییر؛ تغییر دادن
check|بررسی کردن
choice|انتخاب
choose|انتخاب کردن|/tʃuːz/
claim|ادعا؛ ادعا کردن
clarify|روشن کردن|/ˈklærəfaɪ/
clean|تمیز؛ خوانا و مرتب (برای کد)
cleanup|پاک‌سازی، مثلاً آزاد کردن منابع
click|کلیک کردن
client|کلاینت؛ مصرف‌کنندهٔ سرویس|/ˈklaɪənt/
close|بستن؛ نزدیک
code|کد
compare|مقایسه کردن|/kəmˈper/
compatible|سازگار|/kəmˈpætəbəl/
compatibility|سازگاری|/kəmˌpætəˈbɪləti/
compile|کامپایل کردن|/kəmˈpaɪl/
compiler|کامپایلر
complete|کامل؛ کامل کردن
complex|پیچیده|/ˈkɑːmpleks/
complexity|پیچیدگی|/kəmˈpleksəti/
component|کامپوننت، جزء رابط کاربری|/kəmˈpoʊnənt/
compose|ترکیب کردن
composition|ترکیب
computed|محاسبه‌شده؛ مقدار مشتق‌شده
concurrent|هم‌زمان|/kənˈkɝːənt/
confirm|تأیید کردن
consistent|یکدست، سازگار|/kənˈsɪstənt/
constraint|محدودیت|/kənˈstreɪnt/
consumer|مصرف‌کننده|/kənˈsuːmər/
container|ظرف؛ محفظهٔ مدیریت وابستگی‌ها
contract|قرارداد؛ ساختار مورد توافق API|/ˈkɑːntrækt/
contribution|سهم، مشارکت|/ˌkɑːntrɪˈbjuːʃən/
control|کنترل کردن؛ کنترل فرم
convert|تبدیل کردن|/kənˈvɝːt/
coordinate|هماهنگ کردن
correctness|درستی، صحت
cost|هزینه
coupling|وابستگی نزدیک بین اجزا|/ˈkʌplɪŋ/
cover|پوشش دادن
current|فعلی|/ˈkɝːənt/
cursor|نشانگر؛ توکن ادامهٔ صفحه‌بندی
custom|سفارشی|/ˈkʌstəm/
data|داده‌ها|/ˈdeɪtə/
database|پایگاه داده|/ˈdeɪtəbeɪs/
deadline|مهلت
 debounce|صبر کوتاه پس از آخرین رویداد|/diːˈbaʊns/
debug|اشکال‌زدایی کردن|/diːˈbʌɡ/
decide|تصمیم گرفتن
declare|اعلان کردن
default|پیش‌فرض|/dɪˈfɔːlt/
defer|به تعویق انداختن
define|تعریف کردن
 delay|تأخیر؛ به تأخیر انداختن
 deliver|تحویل دادن|/dɪˈlɪvər/
depend|بستگی داشتن
dependency|وابستگی|/dɪˈpendənsi/
derive|به دست آوردن از دادهٔ دیگر|/dɪˈraɪv/
derived|مشتق‌شده
design|طراحی؛ طراحی کردن
detect|تشخیص دادن
developer|توسعه‌دهنده|/dɪˈveləpər/
development|توسعه|/dɪˈveləpmənt/
dialog|پنجرهٔ گفتگو|/ˈdaɪəlɑːɡ/
difference|تفاوت|/ˈdɪfrəns/
different|متفاوت
 direct|مستقیم
 disable|غیرفعال کردن
 disagreement|اختلاف نظر
 distinct|متمایز
 domain|دامنهٔ مسئله|/doʊˈmeɪn/
 downside|جنبهٔ منفی، عیب|/ˈdaʊnsaɪd/
 duplicate|تکراری؛ نسخهٔ تکراری|/ˈduːplɪkət/
 edit|ویرایش کردن
 effect|اثر|/ɪˈfekt/
 efficient|کارآمد|/ɪˈfɪʃənt/
 emit|منتشر کردن (مقدار یا رویداد)|/ɪˈmɪt/
 empty|خالی
 encourage|ترغیب کردن
 enforce|الزام کردن، اعمال قاعده
 enterprise|سازمانی؛ سازمان بزرگ|/ˈentərpraɪz/
 error|خطا|/ˈerər/
 evidence|شاهد، شواهد|/ˈevɪdəns/
 example|مثال
 execute|اجرا کردن
 execution|اجرا
 explicit|صریح، مشخص|/ɪkˈsplɪsɪt/
 expose|در دسترس قرار دادن
 extensive|گسترده، زیاد|/ɪkˈstensɪv/
 extension|افزونه؛ نقطهٔ گسترش
 external|خارجی
 fact|واقعیت
 fail|شکست خوردن؛ ناموفق بودن
 failure|شکست؛ خرابی|/ˈfeɪljər/
 familiarity|آشنایی
 feature|قابلیت|/ˈfiːtʃər/
 feedback|بازخورد|/ˈfiːdbæk/
 fetch|دریافت کردن (داده)
 field|فیلد، خانهٔ اطلاعاتی|/fiːld/
 filter|فیلتر؛ غربال کردن
 fix|رفع کردن؛ اصلاح
 flexibility|انعطاف‌پذیری|/ˌfleksəˈbɪləti/
 flow|جریان|/floʊ/
 focus|تمرکز؛ فوکوس رابط کاربری|/ˈfoʊkəs/
 follow|دنبال کردن
 form|فرم
 framework|چارچوب|/ˈfreɪmwɝːk/
 frontend|بخش رابط کاربر|/ˈfrʌnt end/
 goal|هدف
 group|گروه؛ گروه‌بندی کردن
 guard|محافظ؛ بررسی‌کنندهٔ شرط ورود
 handle|رسیدگی کردن، مدیریت کردن|/ˈhændəl/
 header|سربرگ؛ هدر درخواست
 hook|نقطهٔ اتصال به یک مرحله از چرخهٔ اجرا
 idempotency|تکرارپذیری بدون ایجاد اثر اضافه|/ˌaɪdəmˈpoʊtənsi/
 identify|شناسایی کردن|/aɪˈdentəfaɪ/
 identical|یکسان|/aɪˈdentɪkəl/
 impact|اثر، تأثیر|/ˈɪmpækt/
 implement|پیاده‌سازی کردن|/ˈɪmpləmənt/
 improve|بهبود دادن|/ɪmˈpruːv/
 include|شامل شدن
 index|شاخص؛ ایندکس
 infer|استنباط کردن
 infrastructure|زیرساخت|/ˈɪnfrəstrʌktʃər/
 initial|اولیه|/ɪˈnɪʃəl/
 injection|تزریق (مثلاً تزریق وابستگی)|/ɪnˈdʒekʃən/
 input|ورودی|/ˈɪnpʊt/
 inspect|بررسی دقیق کردن|/ɪnˈspekt/
 instance|نمونهٔ ساخته‌شده|/ˈɪnstəns/
 integrate|یکپارچه کردن|/ˈɪntəɡreɪt/
 integration|یکپارچه‌سازی|/ˌɪntəˈɡreɪʃən/
 interceptor|رهگیر درخواست یا پاسخ|/ˌɪntərˈseptər/
 interface|رابط|/ˈɪntərfeɪs/
 internal|داخلی
 interview|مصاحبه|/ˈɪntərvjuː/
 invalid|نامعتبر
 item|مورد، آیتم
 keyboard|صفحه‌کلید
 key|کلید؛ شناسهٔ کلیدی
 language|زبان
 large-scale|در مقیاس بزرگ|/ˈlɑːrdʒ skeɪl/
 layer|لایه
 layout|چیدمان|/ˈleɪaʊt/
 lazy|تنبل؛ به‌تعویق‌افتاده تا زمان نیاز|/ˈleɪzi/
 legacy|قدیمی و به‌جامانده|/ˈleɡəsi/
 library|کتابخانهٔ نرم‌افزاری|/ˈlaɪbreri/
 lifetime|طول عمر
 limit|محدود کردن؛ حد
 load|بارگذاری کردن
 loading|بارگذاری
 local|محلی
 log|ثبت گزارش؛ گزارش
 maintain|نگهداری کردن|/meɪnˈteɪn/
 maintainable|قابل‌نگهداری|/meɪnˈteɪnəbəl/
 manage|مدیریت کردن|/ˈmænɪdʒ/
 manual|دستی
 map|نگاشت کردن، تطبیق دادن
 match|مطابقت داشتن؛ جور کردن
 measure|اندازه‌گیری کردن|/ˈmeʒər/
 memory|حافظه
 merge|ادغام کردن
 middleware|میان‌افزار
 migrate|مهاجرت دادن|/ˈmaɪɡreɪt/
 migration|مهاجرت|/maɪˈɡreɪʃən/
 missing|مفقود؛ موجود نیست
 mock|بدل آزمایشی برای شبیه‌سازی وابستگی
 modal|پنجره‌ای که تعامل با پشت آن محدود است
 mutate|تغییر مستقیم مقدار موجود|/ˈmjuːteɪt/
 navigation|مسیریابی، جابه‌جایی|/ˌnævɪˈɡeɪʃən/
 nested|تودرتو|/ˈnestɪd/
 network|شبکه
 notice|متوجه شدن؛ اعلان
 observable|جریانی قابل‌اشتراک که می‌تواند مقدار منتشر کند|/əbˈzɝːvəbəl/
 offer|پیشنهاد دادن
 offline|بدون اتصال به اینترنت|/ˌɔːfˈlaɪn/
 open|باز کردن
 operator|عملگر|/ˈɑːpəreɪtər/
 optional|اختیاری|/ˈɑːpʃənəl/
 order|ترتیب؛ سفارش
 outcome|نتیجه|/ˈaʊtkʌm/
 output|خروجی|/ˈaʊtpʊt/
 ownership|مسئولیت و اختیار نگهداری
 paging|صفحه‌بندی|/ˈpeɪdʒɪŋ/
 payload|دادهٔ اصلی یک درخواست یا پیام|/ˈpeɪloʊd/
 pattern|الگو
 performance|کارایی، عملکرد|/pərˈfɔːrməns/
 persist|ماندگار کردن داده|/pərˈsɪst/
 practical|عملی
 predictable|قابل‌پیش‌بینی|/prɪˈdɪktəbəl/
 prefer|ترجیح دادن|/prɪˈfɝː/
 preload|پیش‌بارگذاری کردن
 prevent|جلوگیری کردن|/prɪˈvent/
 previous|قبلی|/ˈpriːviəs/
 procedure|رویه
 process|فرایند؛ پردازش کردن
 production|محیط عملیاتی؛ تولید
 professional|حرفه‌ای|/prəˈfeʃənəl/
 progress|پیشرفت
 projection|انتخاب و شکل‌دهی فیلدهای خروجی
 promise|قول؛ نتیجهٔ یکتای یک عملیات ناهم‌زمان|/ˈprɑːmɪs/
 provide|ارائه کردن، فراهم کردن|/prəˈvaɪd/
 provider|فراهم‌کننده؛ تعریف تأمین وابستگی
 public|عمومی
 query|پرس‌وجو|/ˈkwɪri/
 queue|صف|/kjuː/
 raise|مطرح کردن؛ بالا بردن
 range|بازه
 react|واکنش نشان دادن؛ React نام کتابخانهٔ رابط کاربری|/riˈækt/
 reactive|واکنشی|/riˈæktɪv/
 record|رکورد؛ ثبت کردن
 reduce|کاهش دادن|/rɪˈduːs/
 reference|مرجع|/ˈrefərəns/
 refresh|تازه‌سازی کردن
 reject|رد کردن|/rɪˈdʒekt/
 related|مرتبط
 reliable|قابل‌اعتماد|/rɪˈlaɪəbəl/
 render|رندر کردن، نمایش دادن|/ˈrendər/
 replace|جایگزین کردن
 rephrase|با کلمات دیگر بیان کردن|/ˌriːˈfreɪz/
 report|گزارش کردن
 reproduce|بازتولید کردن (مثلاً یک خطا)
 request|درخواست|/rɪˈkwest/
 require|نیاز داشتن؛ الزامی کردن|/rɪˈkwaɪər/
 resolve|حل کردن؛ تعیین کردن|/rɪˈzɑːlv/
 response|پاسخ|/rɪˈspɑːns/
 responsibility|مسئولیت|/rɪˌspɑːnsəˈbɪləti/
 result|نتیجه
 retry|دوباره تلاش کردن|/ˌriːˈtraɪ/
 return|برگرداندن
 reusable|قابل‌استفادهٔ مجدد|/ˌriːˈjuːzəbəl/
 reuse|دوباره استفاده کردن|/ˌriːˈjuːz/
 reveal|نمایان کردن
 review|مرور، بازبینی|/rɪˈvjuː/
 risk|ریسک، خطر
 rollback|بازگشت به نسخهٔ قبلی|/ˈroʊlbæk/
 route|مسیر|/ruːt/
 routing|مسیریابی|/ˈruːtɪŋ/
 rule|قاعده
 runtime|زمان اجرا|/ˈrʌntaɪm/
 safe|ایمن
 sample|نمونه
 scope|محدوده|/skoʊp/
 scoped|دارای محدودهٔ عمر مشخص
 scroll|پیمایش کردن
 search|جست‌وجو
 select|انتخاب کردن
 senior|ارشد|/ˈsiːnjər/
 separate|جدا؛ جدا کردن
 sequence|توالی
 server|سرور، سرویس‌دهنده
 service|سرویس|/ˈsɝːvɪs/
 shared|مشترک|/ʃerd/
 ship|منتشر کردن یا تحویل دادن نرم‌افزار
 shorten|کوتاه کردن
 side|سمت، طرف
 signal|سیگنال؛ مقدار واکنشی در Angular|/ˈsɪɡnəl/
 simple|ساده
 single|تکی
 singleton|سرویس با یک نمونهٔ مشترک|/ˈsɪŋɡəltən/
 skip|رد کردن، از قلم انداختن
 sort|مرتب کردن
 source|منبع
 specific|مشخص، ویژه|/spəˈsɪfɪk/
 stable|پایدار|/ˈsteɪbəl/
 stale|کهنه، از اعتبار افتاده|/steɪl/
 standalone|مستقل؛ بدون نیاز به اعلان در NgModule|/ˈstændəloʊn/
 startup|شروع کار برنامه
 state|وضعیت|/steɪt/
 status|وضعیت؛ کد وضعیت|/ˈsteɪtəs/
 step|گام
 storage|فضای ذخیره‌سازی|/ˈstɔːrɪdʒ/
 store|ذخیره کردن؛ مخزن وضعیت|/stɔːr/
 stream|جریان داده|/striːm/
 string|رشتهٔ متنی
 submit|ارسال کردن (فرم)|/səbˈmɪt/
 subscribe|عضو جریان شدن؛ اشتراک گرفتن|/səbˈskraɪb/
 subscriber|مشترک جریان
 subscription|اشتراک|/səbˈskrɪpʃən/
 suggest|پیشنهاد دادن
 suitable|مناسب
 support|پشتیبانی کردن
 sync|همگام کردن
 synchronous|هم‌زمان|/ˈsɪŋkrənəs/
 task|وظیفه؛ واحد کار
 teammate|هم‌تیمی|/ˈtiːmmeɪt/
 technical|فنی|/ˈteknɪkəl/
 template|قالب|/ˈtemplət/
 temporary|موقتی|/ˈtempəreri/
 terminology|اصطلاحات
 test|تست، آزمون؛ آزمودن
 testable|آزمون‌پذیر
 thread|رشتهٔ اجرایی|/θred/
 timing|زمان‌بندی
 token|توکن؛ نشانگر یا نشانه
 touch|لمس کردن
 trade-off|موازنه بین مزیت و هزینه|/ˈtreɪd ɔːf/
 trigger|فعال کردن، باعث شروع شدن
 type|نوع
 unaware|بی‌اطلاع
 unchanged|بدون تغییر
 underlying|زیربنایی؛ نهفته
 unexpected|غیرمنتظره
 unit|واحد
 unnecessary|غیرضروری|/ʌnˈnesəseri/
 unsubscribe|لغو اشتراک|/ˌʌnsəbˈskraɪb/
 update|به‌روزرسانی کردن؛ به‌روزرسانی|/ʌpˈdeɪt/
 upgrade|ارتقا دادن|/ʌpˈɡreɪd/
 usable|قابل‌استفاده
 user|کاربر
 validate|اعتبارسنجی کردن|/ˈvælədeɪt/
 validation|اعتبارسنجی|/ˌvæləˈdeɪʃən/
 validator|اعتبارسنج
 value|مقدار|/ˈvæljuː/
 version|نسخه|/ˈvɝːʒən/
 view|نما
 virtual|مجازی|/ˈvɝːtʃuəl/
 visible|قابل‌مشاهده|/ˈvɪzəbəl/
 wrap|پیچیدن، دربرگرفتن
 write|نوشتن؛ عملیات نوشتن|/raɪt/
 with|با
 while|در حالی که؛ تا وقتی که
 without|بدون
 when|وقتی که؛ چه زمانی
 which|کدام؛ که
 would|فعل کمکی برای حالت فرضی یا سؤال مؤدبانه
 should|باید، بهتر است
 could|می‌توانست؛ ممکن است
 and|و
 or|یا
 the|حرف تعریف برای چیز مشخص
 a|حرف تعریف برای یک چیز نامعین
 an|حرف تعریف نامعین قبل از صدای واکه
 our|مال ما
 their|مال آن‌ها
 my|مال من
 i|من
 we|ما
 you|تو، شما
 it|آن
 they|آن‌ها
 is|است
 are|هستند؛ هستید
 has|دارد
 have|داشتن؛ فعل کمکی
 does|فعل کمکی برای سؤال و نفی؛ انجام می‌دهد
 do|انجام دادن؛ فعل کمکی
 can|می‌تواند
 not|نه؛ نشانهٔ نفی
 only|فقط
 then|سپس، بعد
 first|اول؛ ابتدا
 again|دوباره
 each|هر یک
 every|هر؛ همهٔ موارد
 more|بیشتر
 less|کمتر
 most|بیشترِ؛ بیشترین
 many|زیاد؛ بسیاری
 same|همان؛ یکسان
 new|جدید
 old|قدیمی
 between|بین
 before|قبل از
 after|بعد از
 through|از طریق
 from|از
 into|به داخل؛ به
 to|به؛ برای؛ نشانهٔ مصدر
 for|برای
 as|به‌عنوان؛ همان‌طور که
 if|اگر
 because|چون، به این دلیل که
 these|این‌ها
 those|آن‌ها
 this|این
 that|آن؛ که
 there|آنجا؛ در ساختار there is/are یعنی «وجود دارد»
 what|چه، چه چیزی
 how|چطور
 why|چرا
 where|کجا
 javascript|جاوااسکریپت|/ˈdʒɑːvəskrɪpt/
 typescript|تایپ‌اسکریپت|/ˈtaɪpskrɪpt/
 rxjs|کتابخانهٔ جاوااسکریپت برای جریان‌های واکنشی
 api|رابط برنامه‌نویسی کاربردی
 http|پروتکل انتقال داده در وب
 .net|دات‌نت، پلتفرم توسعهٔ نرم‌افزار مایکروسافت
 asp.net|چارچوب توسعهٔ وب دات‌نت
 ngrx|کتابخانهٔ مدیریت وضعیت برای Angular
 onpush|راهبرد تشخیص تغییر Angular با بررسی محدودتر نما
 switchmap|عملگری که با ورودی جدید از جریان قبلی خارج می‌شود
 debouncetime|عملگری که بعد از یک مکث مقدار آخر را منتشر می‌کند
`;
const glossary = new Map(rows.trim().split('\n').map(line => {
  const [word, meaning, ipa] = line.trim().split('|');
  return [word, {meaning, ipa}];
}));
for (const [word, meaning] of Object.entries({"i'm":"من هستم","i've":"شکل کوتاه I have؛ من دارم / من انجام داده‌ام","i'd":"شکل کوتاه I would یا I had","it's":"شکل کوتاه it is یا it has","don't":"انجام نمی‌دهم؛ شکل کوتاه do not","doesn't":"شکل کوتاه does not؛ انجام نمی‌دهد","can't":"نمی‌تواند؛ شکل کوتاه cannot","won't":"شکل کوتاه will not؛ انجام نخواهد داد","let's":"بیا / بیایید؛ شکل کوتاه let us"})) glossary.set(word,{meaning});
const irregular = {built:'build', chose:'choose', chosen:'choose', made:'make', sent:'send', caught:'catch', kept:'keep', ran:'run', used:'use', using:'use', wrote:'write', written:'write', worked:'work', says:'say', said:'say', took:'take', taken:'take', went:'go', better:'good'};
for (const [word, meaning] of Object.entries({make:'ساختن؛ انجام دادن',send:'فرستادن',keep:'نگه داشتن',run:'اجرا کردن',use:'استفاده کردن',work:'کار کردن',say:'گفتن',take:'گرفتن، برداشتن',go:'رفتن',good:'خوب',learn:'یاد گرفتن',experience:'تجربه',learned:'یاد گرفتم؛ یاد گرفته',building:'ساختن، توسعه دادن',especially:'به‌خصوص',powerful:'قدرتمند',over:'در طول؛ روی؛ بیش از',time:'زمان',single:'تکی، یکی',multiple:'چندگانه، چندین',main:'اصلی',understand:'درک کردن',help:'کمک کردن'})) glossary.set(word,{meaning});
export const englishToken = /\.?[A-Za-z][A-Za-z0-9]*(?:[.'’\-][A-Za-z0-9]+)*/g;
export function lookupWord(text) {
  const key = text.trim().toLowerCase().replace(/’/g, "'").replace(/^[^a-z.]+|[^a-z0-9]+$/g, '');
  const suffix = key.match(/^(.+?)(ing|ed|es|s)$/);
  const base = suffix?.[1];
  const candidates = [key, irregular[key], key.replace(/'(?:s|m|re|ve|ll|d|t)$/, ''),
    key.replace(/(?:ies|ied)$/, 'y'), ...(base ? [base, base+'e', base.replace(/([^aeiou])\1$/, '$1')] : [])];
  for (const candidate of candidates) {
    if (!glossary.has(candidate)) continue;
    const entry = glossary.get(candidate);
    // Do not display the base word’s IPA as the inflected word’s pronunciation.
    return {meaning:entry.meaning, ipa: candidate === key ? entry.ipa : '', base:candidate};
  }
  return null;
}

export const dictionaryEntries = Object.freeze([...glossary].map(([word, value]) => Object.freeze({word, ...value})));
const normalize = text => text.toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک')
  .replace(/[\u064b-\u065f\u0640]/g,'').replace(/[’]/g,"'").replace(/[\s\u200c\u200d-]+/g,' ').trim();
const searchIndex = dictionaryEntries.map(entry => ({entry, en:normalize(entry.word), fa:normalize(entry.meaning)}));
export function searchDictionary(query) {
  const key = normalize(query);
  if (!key) return [];
  const persian = /[\u0600-\u06ff]/.test(key);
  const base = !persian && lookupWord(query)?.base;
  const compact = key.replaceAll(' ', '');
  const results = searchIndex.flatMap(({entry,en,fa}) => {
    const text = persian ? fa : en;
    const a = text.replaceAll(' ', ''), b = compact;
    const exactMeaning = persian && fa.split(/[؛،/]/).some(part => part.trim() === key);
    const score = text === key || exactMeaning ? 0 : (text === base || a === b) ? 1 : text.startsWith(key) ? 2 : (text.includes(key) || (persian && b.length > 2 && a.includes(b))) ? 3 : -1;
    return score < 0 ? [] : [{entry,score}];
  });
  return results.sort((a,b) => a.score-b.score || a.entry.word.localeCompare(b.entry.word,'en')).map(({entry}) => entry);
}
