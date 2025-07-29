// Questions, Correct Answers, and Explanations Data
const examData = [
    { question: "بین دو عدد گویا .................... عدد گویا وجود دارد.", acceptableAnswers: ["بی شمار", "بیشمار", "بی نهایت"], displayAnswer: "بی شمار", explanation: "<h4>راه حل:</h4><p>یکی از ویژگی‌های اصلی مجموعه اعداد گویا این است که بین هر دو عدد گویای متمایز، می‌توان بی‌نهایت عدد گویای دیگر پیدا کرد. این خاصیت به چگالی اعداد گویا معروف است.</p>" },
    { question: "اعداد گویا را .................... با عضوهایش نمایش داد.", acceptableAnswers: ["نمی توان", "نمیتوان"], displayAnswer: "نمی‌توان", explanation: "<h4>راه حل:</h4><p>به دلیل خاصیت چگالی و وجود بی‌شمار عدد گویا بین هر دو عدد، نمایش مجموعه اعداد گویا با نوشتن تمام اعضا غیرممکن است. ما معمولاً آن‌ها را با نمادهای ریاضی مانند {x | x ∈ ℚ} یا با توصیف کلامی نمایش می‌دهیم.</p>" },
    { question: "در نمایش اعشاری کسر هر گاه تمام رقم‌های اعشار مشخص باشد، آن را اعشار .................... می‌گوییم.", acceptableAnswers: ["مختوم"], displayAnswer: "مختوم", explanation: "<h4>راه حل:</h4><p>اعشار مختوم (یا پایان‌پذیر) به نمایشی گفته می‌شود که تعداد ارقام اعشاری آن محدود و قابل شمارش است. برای مثال، 0.25 یک اعشار مختوم است.</p>" },
    { question: "در مقایسهٔ دو کسر <span class='fraction'><span class='numerator'>3</span><span class='denominator'>4</span></span> و <span class='fraction'><span class='numerator'>5</span><span class='denominator'>6</span></span> کسر .................... بزرگتر است.", acceptableAnswers: ["5/6", "پنج ششم"], displayAnswer: "۵/۶", explanation: "<h4>راه حل:</h4><p>برای مقایسه دو کسر، آن‌ها را هم‌مخرج می‌کنیم. ک.م.م مخرج‌ها (۴ و ۶) عدد ۱۲ است. کسر اول برابر <span class='fraction'><span class='numerator'>۹</span><span class='denominator'>۱۲</span></span> و کسر دوم برابر <span class='fraction'><span class='numerator'>۱۰</span><span class='denominator'>۱۲</span></span> می‌شود. بنابراین کسر <span class='fraction'><span class='numerator'>۵</span><span class='denominator'>۶</span></span> بزرگتر است.</p>" },
    { question: "اجتماع عددهای گویا و عددهای گنگ را مجموعه اعداد .................... می‌گویند.", acceptableAnswers: ["حقیقی", "واقعی"], displayAnswer: "حقیقی", explanation: "<h4>راه حل:</h4><p>مجموعه اعداد حقیقی (ℝ) از اجتماع مجموعه اعداد گویا (ℚ) و مجموعه اعداد گنگ (ℚ') تشکیل می‌شود. به عبارت دیگر: ℝ = ℚ ∪ ℚ'</p>" },
    { question: "فاصلهٔ نقطهٔ نظیر یک عدد حقیقی روی محور اعداد تا مبدأ را .................... آن عدد می‌نامند.", acceptableAnswers: ["قدر مطلق", "قدرمطلق"], displayAnswer: "قدر مطلق", explanation: "<h4>راه حل:</h4><p>این تعریف دقیق قدر مطلق یک عدد است. قدر مطلق همیشه یک مقدار نامنفی (مثبت یا صفر) است و فاصله را نشان می‌دهد.</p>" },
    { question: "قدر مطلق اعداد منفی برابر با .................... آن عدد است.", acceptableAnswers: ["قرینه"], displayAnswer: "قرینه", explanation: "<h4>راه حل:</h4><p>قدر مطلق یک عدد منفی، با حذف علامت منفی به دست می‌آید که معادل قرینه کردن آن عدد است. برای مثال: |-5| = 5.</p>" },
    { question: "حاصل عدد <span class='math-font'>0.03<sup>2</sup></span> از عدد <span class='math-font'>0.3<sup>2</sup></span> .................... است.", acceptableAnswers: ["کوچک تر", "کوچکتر"], displayAnswer: "کوچک‌تر", explanation: "<h4>راه حل:</h4><p>مقادیر را محاسبه می‌کنیم: <span class='math-font'>0.3<sup>2</sup> = 0.09</span> و <span class='math-font'>0.03<sup>2</sup> = 0.0009</span>. واضح است که 0.0009 از 0.09 کوچک‌تر است.</p>" },
    { question: "حاصل <span class='math-font'>| (10) &times; (-4) |</span> برابر با عدد .................... می‌شود.", acceptableAnswers: ["40", "۴۰", "چهل"], displayAnswer: "۴۰", explanation: "<h4>راه حل:</h4><p>ابتدا حاصل ضرب داخل قدر مطلق را محاسبه می‌کنیم: <span class='math-font'>10 &times; -4 = -40</span>. سپس قدر مطلق آن را به دست می‌آوریم: <span class='math-font'>|-40| = 40</span>.</p>" },
    { question: "اگر <span class='math-font'>a < 0</span> و <span class='math-font'>b > 0</span> باشد، آنگاه حاصل عبارت <span class='radical'><span class='radical-content'>(ab)<sup>2</sup></span></span> برابر با .................... می‌باشد.", acceptableAnswers: ["-ab", "- ab"], displayAnswer: "-ab", explanation: "<h4>راه حل:</h4><p>می‌دانیم <span class='radical'><span class='radical-content'>x<sup>2</sup></span></span> = <span class='math-font'>|x|</span>. پس <span class='radical'><span class='radical-content'>(ab)<sup>2</sup></span></span> = <span class='math-font'>|ab|</span>. چون a منفی و b مثبت است، حاصلضرب ab منفی خواهد بود. قدر مطلق یک عبارت منفی، قرینه آن است. پس <span class='math-font'>|ab| = -(ab) = -ab</span>.</p>" },
    { question: "عدد <span class='math-font'>3.14</span> یک عدد .................... است. (گویا ـ گنگ ـ صحیح)", acceptableAnswers: ["گویا"], displayAnswer: "گویا", explanation: "<h4>راه حل:</h4><p>عدد 3.14 یک نمایش اعشاری مختوم (پایان‌پذیر) است. هر عدد با نمایش اعشاری مختوم، گویا است زیرا می‌توان آن را به صورت کسر <span class='fraction'><span class='numerator'>۳۱۴</span><span class='denominator'>۱۰۰</span></span> نوشت.</p>" },
    { question: "عدد <span class='math-font'>3.<span class='overline'>13</span></span> از عدد <span class='math-font'>3.13</span> .................... است.", acceptableAnswers: ["بزرگ تر", "بزرگتر"], displayAnswer: "بزرگ‌تر", explanation: "<h4>راه حل:</h4><p>عدد <span class='math-font'>3.<span class='overline'>13</span></span> برابر با <span class='math-font'>3.131313...</span> است که از عدد مختوم <span class='math-font'>3.13</span> بزرگ‌تر می‌باشد.</p>" },
  {
"question": " <span class='radical'><span class='radical-content'>b</span></span> و <span class='math-font'>-</span><span class='radical'><span class='radical-content'>b</span></span> را .................... دوم عدد b می نامیم.",
"acceptableAnswers": ["ریشه های", "ریشههای"],
"displayAnswer": "ریشه‌های",
"explanation": "<h4>راه حل:</h4><p>هر عدد حقیقی مثبت مانند b، دو ریشه دوم دارد: یکی مثبت (<span class='radical'><span class='radical-content'>b</span></span>) و دیگری منفی (<span class='math-font'>-</span><span class='radical'><span class='radical-content'>b</span></span>).</p>"
},
    { question: "بین دو عدد <span class='fraction'><span class='numerator'>1</span><span class='denominator'>4</span></span> و <span class='fraction'><span class='numerator'>1</span><span class='denominator'>5</span></span> .................... عدد گویا وجود دارد.", acceptableAnswers: ["بی شمار", "بیشمار", "بی نهایت"], displayAnswer: "بی‌شمار", explanation: "<h4>راه حل:</h4><p>این سوال نیز به خاصیت چگالی اعداد گویا اشاره دارد. بین هر دو عدد گویای متمایز، بی‌شمار عدد گویای دیگر وجود دارد.</p>" },
    { question: "نمایش اعشاری عدد <span class='math-font'>-</span><span class='fraction'><span class='numerator'>3</span><span class='denominator'>4</span></span> به صورت .................... است.", acceptableAnswers: ["-0.75", "-۰.۷۵"], displayAnswer: "-0.75", explanation: "<h4>راه حل:</h4><p>برای تبدیل کسر به اعشار، صورت را بر مخرج تقسیم می‌کنیم: <span class='math-font'>3 ÷ 4 = 0.75</span>. با در نظر گرفتن علامت منفی، حاصل -0.75 می‌شود.</p>" },
    { question: "عدد <span class='math-font'>2 + </span><span class='radical'><span class='radical-content'>3</span></span> بین دو عدد صحیح .................... و .................... قرار دارد.", acceptableAnswers: ["3و4", "۳و۴", "4و3", "۴و۳"], displayAnswer: "۳ و ۴", explanation: "<h4>راه حل:</h4><p>مقدار تقریبی <span class='radical'><span class='radical-content'>3</span></span> حدود 1.73 است. پس <span class='math-font'>2 + 1.73 = 3.73</span>. این عدد بین دو عدد صحیح ۳ و ۴ قرار دارد.</p>" },
    { question: "بین هر دو عدد گویا می توان تعداد .................... عدد گویای دیگر پیدا کرد.", acceptableAnswers: ["بی شمار", "بیشمار", "بی نهایت"], displayAnswer: "بی‌شمار", explanation: "<h4>راه حل:</h4><p>این سوال تکرار خاصیت چگالی اعداد گویا است. بین هر دو عدد گویای متمایز، بی‌نهایت عدد گویای دیگر وجود دارد.</p>" },
    { question: "اجتماع مجموعۀ عددهای گویا و عددهای اصم را مجموعۀ عددهای .................... می نامیم.", acceptableAnswers: ["حقیقی", "واقعی"], displayAnswer: "حقیقی", explanation: "<h4>راه حل:</h4><p>این تعریف مجموعه اعداد حقیقی (ℝ) است که از اجتماع اعداد گویا (ℚ) و اعداد گنگ یا اصم (ℚ') تشکیل شده است.</p>" },
    { question: "اگر <span class='math-font'>b < 0</span> و <span class='math-font'>a < 0</span> باشد، آنگاه علامت عبارت <span class='radical'><span class='radical-content'>ab</span></span> همواره .................... است.", acceptableAnswers: ["مثبت"], displayAnswer: "مثبت", explanation: "<h4>راه حل:</h4><p>حاصل ضرب دو عدد منفی (a و b) یک عدد مثبت است. ریشه دوم (رادیکال با فرجه زوج) یک عدد مثبت، همیشه مثبت است. بنابراین حاصل عبارت مثبت خواهد بود.</p>" },
    { question: "عدد <span class='fraction'><span class='numerator'>12</span><span class='denominator'>250</span></span> به صورت اعشاری .................... است.", acceptableAnswers: ["0.048", "۰.۰۴۸"], displayAnswer: "0.048", explanation: "<h4>راه حل:</h4><p>با تقسیم ۱۲ بر ۲۵۰، به عدد 0.048 می‌رسیم. همچنین می‌توان صورت و مخرج را در ۴ ضرب کرد تا مخرج به ۱۰۰۰ تبدیل شود: <span class='fraction'><span class='numerator'>۴۸</span><span class='denominator'>۱۰۰۰</span></span> = 0.048.</p>" },
    { question: "عدد <span class='math-font'>0.373373337...</span> عددی .................... است. (گنگ، گویا)", acceptableAnswers: ["گنگ"], displayAnswer: "گنگ", explanation: "<h4>راه حل:</h4><p>این عدد اعشاری، نامختوم و غیرمتناوب است. الگوی تکرار شونده منظمی ندارد (تعداد ۳ ها افزایش می‌یابد). بنابراین، یک عدد گنگ است.</p>" },
    { question: "اعداد <span class='fraction'><span class='numerator'>3</span><span class='denominator'>4</span></span> و <span class='math-font'>-</span><span class='fraction'><span class='numerator'>3</span><span class='denominator'>4</span></span> ریشه دوم عدد .................... هستند.", acceptableAnswers: ["9/16", "نه شانزدهم"], displayAnswer: "۹/۱۶", explanation: "<h4>راه حل:</h4><p>برای پیدا کردن عددی که اینها ریشه دوم آن هستند، کافی است یکی از آنها را به توان ۲ برسانیم: <span class='math-font'>(3/4)<sup>2</sup> = 9/16</span>.</p>" },
    { question: "عدد <span class='math-font'>2 + </span><span class='radical'><span class='radical-content'>5</span></span> بین دو عدد صحیح .................... و .................... است.", acceptableAnswers: ["4و5", "۴و۵", "5و4", "۵و۴"], displayAnswer: "۴ و ۵", explanation: "<h4>راه حل:</h4><p>مقدار تقریبی <span class='radical'><span class='radical-content'>5</span></span> حدود 2.23 است. پس <span class='math-font'>2 + 2.23 = 4.23</span>. این عدد بین دو عدد صحیح ۴ و ۵ قرار دارد.</p>" },
    { question: "عدد <span class='math-font'>2 - </span><span class='radical'><span class='radical-content'>31</span></span> بین دو عدد صحیح متوالی .................... و .................... قرار دارد.", acceptableAnswers: ["-3و-4", "-۳و-۴", "-4و-3", "-۴و-۳"], displayAnswer: "-۳ و -۴", explanation: "<h4>راه حل:</h4><p><span class='radical'><span class='radical-content'>25</span></span> = 5 و <span class='radical'><span class='radical-content'>36</span></span> = 6، پس <span class='radical'><span class='radical-content'>31</span></span> بین ۵ و ۶ است (حدود ۵.۵). بنابراین <span class='math-font'>2 - 5.5 = -3.5</span>. این عدد بین -۳ و -۴ قرار دارد.</p>" },
    { question: "میانگین دو عدد <span class='math-font'>-</span><span class='fraction'><span class='numerator'>1</span><span class='denominator'>5</span></span> و <span class='math-font'>-</span><span class='fraction'><span class='numerator'>1</span><span class='denominator'>6</span></span> عدد .................... است.", acceptableAnswers: ["-11/60", "-یازده شصتم"], displayAnswer: "-۱۱/۶۰", explanation: "<h4>راه حل:</h4><p>میانگین دو عدد از طریق جمع آنها و تقسیم بر ۲ به دست می‌آید. <span class='math-font'>(-1/5 + -1/6) / 2 = (-6/30 - 5/30) / 2 = (-11/30) / 2 = -11/60</span>.</p>" },
    { question: ".................... عدد کسری با مخرج ۳۰ بین دو کسر <span class='fraction'><span class='numerator'>1</span><span class='denominator'>3</span></span> و <span class='fraction'><span class='numerator'>2</span><span class='denominator'>5</span></span> قرار دارد.", acceptableAnswers: ["1", "یک", "۱"], displayAnswer: "یک", explanation: "<h4>راه حل:</h4><p>دو کسر را با مخرج ۳۰ بازنویسی می‌کنیم: <span class='fraction'><span class='numerator'>1</span><span class='denominator'>3</span></span> = <span class='fraction'><span class='numerator'>10</span><span class='denominator'>30</span></span> و <span class='fraction'><span class='numerator'>2</span><span class='denominator'>5</span></span> = <span class='fraction'><span class='numerator'>12</span><span class='denominator'>30</span></span>. بین این دو، فقط کسر <span class='fraction'><span class='numerator'>11</span><span class='denominator'>30</span></span> قرار دارد. پس یک عدد کسری وجود دارد.</p>" },
    { question: "بین دو عدد <span class='math-font'>-2</span> و <span class='math-font'>-3</span> .................... عدد گنگ وجود دارد.", acceptableAnswers: ["بی شمار", "بیشمار", "بی نهایت"], displayAnswer: "بی‌شمار", explanation: "<h4>راه حل:</h4><p>مانند اعداد گویا، مجموعه اعداد گنگ نیز چگال است. یعنی بین هر دو عدد حقیقی متمایز، بی‌شمار عدد گنگ وجود دارد.</p>" },
    { question: "اگر <span class='math-font'>|x - 3| = x - 3</span> باشد، آنگاه ....................", acceptableAnswers: ["x>=3", "x>=۳", "x بزرگتر مساوی 3"], displayAnswer: "x ≥ 3", explanation: "<h4>راه حل:</h4><p>قدر مطلق یک عبارت برابر با خود آن عبارت شده است. این حالت تنها زمانی رخ می‌دهد که عبارت داخل قدر مطلق، نامنفی (بزرگتر یا مساوی صفر) باشد. پس <span class='math-font'>x - 3 ≥ 0</span> که نتیجه می‌دهد <span class='math-font'>x ≥ 3</span>.</p>" },
    { question: "عدد <span class='radical'><span class='radical-content'>56</span></span><span class='math-font'> - 3</span> بین دو عدد صحیح متوالی .................... و .................... قرار دارد.", acceptableAnswers: ["4و5", "۴و۵", "5و4", "۵و۴"], displayAnswer: "۴ و ۵", explanation: "<h4>راه حل:</h4><p><span class='radical'><span class='radical-content'>49</span></span> = 7 و <span class='radical'><span class='radical-content'>64</span></span> = 8، پس <span class='radical'><span class='radical-content'>56</span></span> بین ۷ و ۸ است (حدود ۷.۴). بنابراین <span class='math-font'>7.4 - 3 = 4.4</span>. این عدد بین ۴ و ۵ قرار دارد.</p>" },
    { question: "مجموع قدر مطلق های دو عدد از قدر مطلق مجموع دو عدد .................... یا .................... است.", acceptableAnswers: ["بزرگتر و مساوی", "بزرگترومساوی"], displayAnswer: "بزرگتر، مساوی", explanation: "<h4>راه حل:</h4><p>این بیانگر نامساوی مثلث است: <span class='math-font'>|a| + |b| ≥ |a + b|</span>. این مقدار همیشه بزرگتر یا مساوی است.</p>" },
    { question: "<span class='radical'><span class='radical-content'>12</span></span> بین دو عدد طبیعی .................... و .................... قرار دارد.", acceptableAnswers: ["3و4", "۳و۴", "4و3", "۴و۳"], displayAnswer: "۳ و ۴", explanation: "<h4>راه حل:</h4><p><span class='radical'><span class='radical-content'>9</span></span> = 3 و <span class='radical'><span class='radical-content'>16</span></span> = 4. چون ۱۲ بین ۹ و ۱۶ است، <span class='radical'><span class='radical-content'>12</span></span> نیز بین ۳ و ۴ قرار دارد.</p>" },
    { question: "حاصل <span class='math-font'>| (-3) &times; 5 |</span> برابر با .................... است.", acceptableAnswers: ["15", "۱۵", "پانزده"], displayAnswer: "۱۵", explanation: "<h4>راه حل:</h4><p>ابتدا حاصل ضرب داخل قدر مطلق را محاسبه می‌کنیم: <span class='math-font'>-3 &times; 5 = -15</span>. سپس قدر مطلق آن را به دست می‌آوریم: <span class='math-font'>|-15| = 15</span>.</p>" },
    { question: "حاصل عبارت <span class='math-font'>(</span><span class='fraction'><span class='numerator'>1</span><span class='denominator'>2</span></span><span class='math-font'> - </span><span class='fraction'><span class='numerator'>2</span><span class='denominator'>3</span></span><span class='math-font'>) &times; 3</span> برابر است با .................... .", acceptableAnswers: ["-0.5", "-۰.۵", "-1/2", "-یک دوم"], displayAnswer: "-0.5 یا -۱/۲", explanation: "<h4>راه حل:</h4><p>ابتدا داخل پرانتز را محاسبه می‌کنیم: <span class='math-font'>(1/2 - 2/3) = (3/6 - 4/6) = -1/6</span>. سپس در ۳ ضرب می‌کنیم: <span class='math-font'>(-1/6) &times; 3 = -3/6 = -1/2</span> یا -0.5.</p>" },
    { question: "اشتراک اعداد گویا و اصم .................... است.", acceptableAnswers: ["تهی", "{}"], displayAnswer: "تهی (∅)", explanation: "<h4>راه حل:</h4><p>اعداد اصم (گنگ) دقیقاً اعدادی هستند که گویا نیستند. بنابراین هیچ عدد مشترکی بین این دو مجموعه وجود ندارد و اشتراک آنها مجموعه تهی است.</p>" },
    { question: "عدد <span class='radical'><span class='radical-content'>5</span></span><span class='math-font'> - 1</span> بین دو عدد .................... و .................... قرار دارد.", acceptableAnswers: ["1و2", "۱و۲", "2و1", "۲و۱"], displayAnswer: "۱ و ۲", explanation: "<h4>راه حل:</h4><p>مقدار تقریبی <span class='radical'><span class='radical-content'>5</span></span> حدود 2.23 است. پس <span class='math-font'>2.23 - 1 = 1.23</span>. این عدد بین دو عدد صحیح ۱ و ۲ قرار دارد.</p>" },
    { question: "نمایش اعشاری کسر <span class='fraction'><span class='numerator'>2</span><span class='denominator'>3</span></span> به صورت .................... است. (مختوم - نامختوم متناوب)", acceptableAnswers: ["نامختوم متناوب", "نامختوم"], displayAnswer: "نامختوم متناوب", explanation: "<h4>راه حل:</h4><p>حاصل تقسیم ۲ بر ۳ برابر <span class='math-font'>0.666...</span> است که یک اعشار نامختوم با دوره گردش ۶ می‌باشد. به این نوع اعشار، متناوب می‌گویند.</p>" },
    { question: "عدد <span class='math-font'>5.232232223...</span> یک عدد .................... است. (گنگ - گویا)", acceptableAnswers: ["گنگ"], displayAnswer: "گنگ", explanation: "<h4>راه حل:</h4><p>این عدد اعشاری، نامختوم و غیرمتناوب است. چون الگوی تکرار شونده منظمی ندارد (تعداد ۲ ها افزایش می‌یابد)، یک عدد گنگ است.</p>" },
    { question: "اگر <span class='math-font'>a > b</span> باشد، آن گاه حاصل <span class='math-font'>|a - b|</span> برابر است با ....................", acceptableAnswers: ["a-b"], displayAnswer: "a - b", explanation: "<h4>راه حل:</h4><p>چون <span class='math-font'>a > b</span> است، حاصل <span class='math-font'>a - b</span> یک مقدار مثبت است. قدر مطلق یک عبارت مثبت، برابر با خود آن عبارت است. پس <span class='math-font'>|a - b| = a - b</span>.</p>" },
    { question: "مجموعه ی عددهای گویا بین دو عدد را روی محور .................... نشان داد. (می توان - نمی توان)", acceptableAnswers: ["نمی توان", "نمیتوان"], displayAnswer: "نمی‌توان", explanation: "<h4>راه حل:</h4><p>به دلیل وجود بی‌شمار عدد گویا بین هر دو نقطه، نمایش دقیق *تمام* آنها به صورت نقاط مجزا روی محور غیرممکن است. ما فقط می‌توانیم تعدادی از آنها را به عنوان نمونه مشخص کنیم.</p>" },
    { question: "عدد <span class='math-font'>1 + </span><span class='radical'><span class='radical-content'>5</span></span> بین دو عدد صحیح متوالی ، .................... و .................... قرار دارد.", acceptableAnswers: ["3و4", "۳و۴", "4و3", "۴و۳"], displayAnswer: "۳ و ۴", explanation: "<h4>راه حل:</h4><p>مقدار تقریبی <span class='radical'><span class='radical-content'>5</span></span> حدود 2.23 است. پس <span class='math-font'>1 + 2.23 = 3.23</span>. این عدد بین دو عدد صحیح ۳ و ۴ قرار دارد.</p>" },
    { question: "عدد <span class='math-font'>3 - </span><span class='radical'><span class='radical-content'>17</span></span> بین دو عدد صحیح .................... و .................... قرار دارد.", acceptableAnswers: ["-1و-2", "-۱و-۲", "-2و-1", "-۲و-۱"], displayAnswer: "-۱ و -۲", explanation: "<h4>راه حل:</h4><p><span class='radical'><span class='radical-content'>16</span></span> = 4 و <span class='radical'><span class='radical-content'>25</span></span> = 5، پس <span class='radical'><span class='radical-content'>17</span></span> بین ۴ و ۵ است (حدود ۴.۱). بنابراین <span class='math-font'>3 - 4.1 = -1.1</span>. این عدد بین -۱ و -۲ قرار دارد.</p>" },
    { question: "اگر <span class='math-font'>x < y</span> ، آن گاه <span class='math-font'>|x - y|</span> برابر است با .................... .", acceptableAnswers: ["y-x", "-x+y"], displayAnswer: "y - x", explanation: "<h4>راه حل:</h4><p>چون <span class='math-font'>x < y</span> است، حاصل <span class='math-font'>x - y</span> یک مقدار منفی است. قدر مطلق یک عبارت منفی، برابر با قرینه آن عبارت است. پس <span class='math-font'>|x - y| = -(x - y) = -x + y = y - x</span>.</p>" }
];
// Global variables
let currentAnswers = {};
let timeLeft = 30 * 60; // 30 minutes in seconds
let timerInterval;
let examFinished = false;

// --- Core Exam Functions ---

function initializeExam() {
    loadQuestions();
    startTimer();
    updateProgress();
    checkSubmitButton();
}

function loadQuestions() {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';

    examData.forEach((data, index) => {
        const i = index + 1;
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card p-6';

        questionCard.innerHTML = `
            <div class="mb-4">
                <h3 class="text-lg font-bold mb-3" style="color: var(--primary);">
                    سوال ${i}
                </h3>
                <div class="bg-gray-50 rounded-lg p-4 mb-6 text-center">
                    <p class="question-text">${data.question}</p>
                </div>
                <div class="answer-input-container">
                    <input type="text" id="q${i}_answer" class="answer-input" placeholder="پاسخ خود را اینجا بنویسید" autocomplete="off">
                </div>
            </div>
        `;
        container.appendChild(questionCard);

        const inputField = questionCard.querySelector(`#q${i}_answer`);
        inputField.addEventListener('input', () => {
            currentAnswers[i] = inputField.value.trim();
            updateProgress();
            checkSubmitButton();
        });
    });
}

function startTimer() {
    timerInterval = setInterval(() => {
        if (timeLeft <= 0) {
            finishExam();
            return;
        }
        timeLeft--;
        updateTimerDisplay();
    }, 1000);
}

function finishExam() {
    if (examFinished) return;
    examFinished = true;
    clearInterval(timerInterval);

    document.querySelectorAll('.question-card').forEach(card => card.classList.add('disabled'));
    document.getElementById('submit-btn').style.display = 'none';
    showResults();
}

// --- UI Update Functions ---

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('timer-display').textContent = display;

    const timerContainer = document.getElementById('timer-container');
    if (timeLeft <= 300) { // 5 minutes
        timerContainer.classList.add('timer-danger');
        timerContainer.classList.remove('timer-warning');
    } else if (timeLeft <= 600) { // 10 minutes
        timerContainer.classList.add('timer-warning');
    }
}

function updateProgress() {
    const answered = Object.keys(currentAnswers).filter(key => currentAnswers[key] && currentAnswers[key] !== '').length;
    const total = examData.length;
    const percentage = (answered / total) * 100;

    document.getElementById('progress-text').textContent = `${answered} از ${total}`;
    document.getElementById('progress-bar').style.width = `${percentage}%`;
}

function checkSubmitButton() {
    const answered = Object.keys(currentAnswers).filter(key => currentAnswers[key] && currentAnswers[key] !== '').length;
    document.getElementById('submit-btn').disabled = answered === 0;
}

// --- Results and Modal Functions ---

function showResults() {
    const resultsSection = document.getElementById('results-section');
    resultsSection.classList.remove('hidden');

    let correct = 0;
    let incorrect = 0;

    for (let i = 1; i <= examData.length; i++) {
        const data = examData[i - 1];
        if (currentAnswers.hasOwnProperty(i) && currentAnswers[i] !== '') {
            const userAns = currentAnswers[i].replace(/[\s\u200C]/g, '').toLowerCase();
            const correctAnsArray = data.acceptableAnswers.map(ans => ans.replace(/[\s\u200C]/g, '').toLowerCase());
            if (correctAnsArray.includes(userAns)) {
                correct++;
            } else {
                incorrect++;
            }
        }
    }
    const unanswered = examData.length - correct - incorrect;
    const percentage = Math.round((correct / examData.length) * 100);

    document.getElementById('correct-count').textContent = correct;
    document.getElementById('incorrect-count').textContent = incorrect;
    document.getElementById('unanswered-count').textContent = unanswered;
    document.getElementById('final-score').textContent = `${percentage}%`;

    populateResultsTable();
    resultsSection.scrollIntoView({ behavior: 'smooth' });

    if (percentage >= 70) showConfetti();
}

function populateResultsTable() {
    const tbody = document.getElementById('results-table-body');
    tbody.innerHTML = '';

    examData.forEach((data, index) => {
        const i = index + 1;
        const row = document.createElement('tr');
        const userAnswer = currentAnswers.hasOwnProperty(i) && currentAnswers[i] !== '' ? currentAnswers[i] : 'بدون پاسخ';

        let status, statusClass;
        if (userAnswer === 'بدون پاسخ') {
            status = 'بدون پاسخ';
            statusClass = 'result-unanswered-cell';
        } else {
            const userAnsTrimmed = userAnswer.replace(/[\s\u200C]/g, '').toLowerCase();
            const isCorrect = data.acceptableAnswers.map(ans => ans.replace(/[\s\u200C]/g, '').toLowerCase()).includes(userAnsTrimmed);
            status = isCorrect ? 'درست' : 'غلط';
            statusClass = isCorrect ? 'result-correct-cell' : 'result-incorrect-cell';
        }

        row.innerHTML = `
            <td>${i}</td>
            <td>${userAnswer}</td>
            <td>${data.displayAnswer}</td>
            <td class="${statusClass}">${status}</td>
        `;
        row.style.cursor = 'pointer';
        row.onclick = () => openQuestionDetailModal(i);
        tbody.appendChild(row);
    });
}

function openQuestionDetailModal(questionNumber) {
    const existingModal = document.querySelector('.explanation-modal');
    if (existingModal) existingModal.remove();

    const data = examData[questionNumber - 1];
    if (!data) return;

    const modal = document.createElement('div');
    modal.className = 'explanation-modal';

    const userAnswer = currentAnswers.hasOwnProperty(questionNumber) && currentAnswers[questionNumber] !== '' ? currentAnswers[questionNumber] : 'بدون پاسخ';
    const userAnsTrimmed = userAnswer.replace(/[\s\u200C]/g, '').toLowerCase();
    const isCorrect = data.acceptableAnswers.map(ans => ans.replace(/[\s\u200C]/g, '').toLowerCase()).includes(userAnsTrimmed);
    const userAnswerClass = userAnswer === 'بدون پاسخ' ? 'user-answer' : (isCorrect ? 'user-answer correct' : 'user-answer incorrect');

    modal.innerHTML = `
        <div class="explanation-content">
            <h3><i class="fas fa-chalkboard-teacher ml-3"></i>پاسخ تشریحی سوال ${questionNumber}</h3>
            <div class="original-question">
                <p class="question-text">${data.question}</p>
            </div>
            <div class="result-summary">
                <div class="summary-box">
                    <strong>پاسخ شما</strong>
                    <span class="${userAnswerClass}">${userAnswer}</span>
                </div>
                <div class="summary-box">
                    <strong>پاسخ صحیح</strong>
                    <span class="correct-answer">${data.displayAnswer}</span>
                </div>
            </div>
            <div class="explanation-body">
                ${data.explanation}
            </div>
            <div class="text-center mt-6">
                <button onclick="this.closest('.explanation-modal').remove()"
                        class="btn-header" style="background: var(--primary); color: white;">
                    بستن
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}

// --- Helper and Utility Functions ---

function showConfetti() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }, i * 50);
    }
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('hidden');
}

function showVideoAnalysis() {
    const videoContainer = document.getElementById('video-container');
    videoContainer.style.display = 'block';
    videoContainer.scrollIntoView({ behavior: 'smooth' });
}

async function downloadPdfReport() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let fontLoaded = false;
    try {
        const fontResponse = await fetch('https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/fonts/ttf/Vazirmatn-Regular.ttf'  );
        if (fontResponse.ok) {
            const fontArrayBuffer = await fontResponse.arrayBuffer();
            const fontBase64 = btoa(String.fromCharCode(...new Uint8Array(fontArrayBuffer)));
            doc.addFileToVFS('Vazirmatn-Regular.ttf', fontBase64);
            doc.addFont('Vazirmatn-Regular.ttf', 'Vazirmatn', 'normal');
            doc.setFont('Vazirmatn');
            fontLoaded = true;
        }
    } catch (error) {
        console.log('Persian font loading failed, using fallback approach');
    }

    if (!fontLoaded) {
        doc.setFont('helvetica');
    }

    doc.setFontSize(20);

    const title = 'کارنامه آزمون جای خالی - ریاضی نهم فصل دوم';
    const pageWidth = doc.internal.pageSize.getWidth();
    const titleWidth = doc.getTextWidth(title);
    doc.text(title, pageWidth / 2, 25, { align: 'center' });

    doc.setLineWidth(0.5);
    doc.setDrawColor(37, 99, 235);
    doc.line(30, 35, pageWidth - 30, 35);

    doc.setFontSize(14);
    const correct = document.getElementById('correct-count').textContent;
    const incorrect = document.getElementById('incorrect-count').textContent;
    const unanswered = document.getElementById('unanswered-count').textContent;
    const finalScore = document.getElementById('final-score').textContent;

    const summaryY = 50;
    const rightMargin = pageWidth - 30;

    doc.setFillColor(240, 248, 255);
    doc.rect(20, summaryY - 5, pageWidth - 40, 35, 'F');
    doc.setDrawColor(37, 99, 235);
    doc.rect(20, summaryY - 5, pageWidth - 40, 35, 'S');

    doc.setTextColor(0, 0, 0);
    doc.text(`نمره نهایی: ${finalScore}`, rightMargin, summaryY + 5, { align: 'right' });
    doc.text(`تعداد پاسخ صحیح: ${correct}`, rightMargin, summaryY + 13, { align: 'right' });
    doc.text(`تعداد پاسخ غلط: ${incorrect}`, rightMargin, summaryY + 21, { align: 'right' });
    doc.text(`تعداد بدون پاسخ: ${unanswered}`, rightMargin, summaryY + 29, { align: 'right' });

    const tableHeaders = ['شماره سوال', 'پاسخ شما', 'پاسخ صحیح', 'وضعیت'];
    const tableData = [];

    examData.forEach((data, index) => {
        const i = index + 1;
        const userAnswer = currentAnswers.hasOwnProperty(i) && currentAnswers[i] !== '' ? currentAnswers[i] : 'بدون پاسخ';
        const correctAnswer = data.displayAnswer;
        let status;
        if (userAnswer === 'بدون پاسخ') {
            status = 'بدون پاسخ';
        } else {
            const userAnsTrimmed = userAnswer.replace(/[\s\u200C]/g, '').toLowerCase();
            const isCorrect = data.acceptableAnswers.map(ans => ans.replace(/[\s\u200C]/g, '').toLowerCase()).includes(userAnsTrimmed);
            status = isCorrect ? 'درست' : 'غلط';
        }

        tableData.push([i.toString(), userAnswer, correctAnswer, status]);
    });

    doc.autoTable({
        head: [tableHeaders],
        body: tableData,
        startY: summaryY + 50,
        theme: 'grid',
        styles: {
            font: fontLoaded ? 'Vazirmatn' : 'helvetica',
            fontSize: 11,
            cellPadding: 5,
            textColor: [0, 0, 0],
            lineColor: [200, 200, 200],
            lineWidth: 0.2,
            halign: 'center',
            valign: 'middle',
            overflow: 'linebreak'
        },
        headStyles: {
            fillColor: [37, 99, 235],
            textColor: [255, 255, 255],
            fontStyle: 'bold',
            fontSize: 12,
            halign: 'center'
        },
        columnStyles: {
            0: { halign: 'center', cellWidth: 30 },
            1: { halign: 'center', cellWidth: 40 },
            2: { halign: 'center', cellWidth: 40 },
            3: { halign: 'center', cellWidth: 40 }
        },
        alternateRowStyles: {
            fillColor: [248, 249, 250]
        },
        margin: { left: 20, right: 20 },
        didParseCell: function(data) {
            if (data.column.index === 3 && data.section === 'body') {
                const cellText = data.cell.text[0];
                if (cellText === 'درست') {
                    data.cell.styles.fillColor = [220, 252, 231];
                    data.cell.styles.textColor = [22, 101, 52];
                } else if (cellText === 'غلط') {
                    data.cell.styles.fillColor = [254, 226, 226];
                    data.cell.styles.textColor = [153, 27, 27];
                } else if (cellText === 'بدون پاسخ') {
                    data.cell.styles.fillColor = [255, 251, 235];
                    data.cell.styles.textColor = [146, 64, 14];
                }
            }
        }
    });

    const finalY = doc.lastAutoTable.finalY + 20;
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);

    doc.setDrawColor(200, 200, 200);
    doc.line(20, finalY - 5, pageWidth - 20, finalY - 5);

    doc.text('تولید شده توسط سایت دانشدان', rightMargin, finalY + 5, { align: 'right' });
    doc.text('daneshdan.ir', rightMargin, finalY + 13, { align: 'right' });

    const currentDate = new Date().toLocaleDateString('fa-IR');
    doc.text(`تاریخ تولید: ${currentDate}`, 30, finalY + 5, { align: 'left' });

    doc.save('کارنامه-آزمون-جای-خالی-ریاضی-نهم-فصل-دوم.pdf');
}

function getShareText() {
    return `من در آزمون جای خالی عددهای حقیقی در سایت دانشدان شرکت کردم و نمره ${document.getElementById('final-score').textContent} گرفتم. تو هم خودت رو بسنج!`;
}
function shareToTelegram() { window.open(`https://t.me/share/url?url=${encodeURIComponent(window.location.href    )}&text=${encodeURIComponent(getShareText())}`); }
function shareToWhatsApp() { window.open(`https://wa.me/?text=${encodeURIComponent(getShareText(    ) + ' ' + window.location.href)}`); }
function shareToEmail() { window.location.href = `mailto:?subject=نتیجه آزمون&body=${encodeURIComponent(getShareText() + '\n' + window.location.href)}`; }
function shareToSMS() { window.location.href = `sms:?body=${encodeURIComponent(getShareText() + '\n' + window.location.href)}`; }
function shareToInstagram() { navigator.clipboard.writeText(getShareText() + '\n' + window.location.href).then(() => alert("متن کپی شد!")); }

function openShareModal() { document.getElementById("share-modal").style.display = "flex"; }
function closeShareModal() { document.getElementById('share-modal').style.display = 'none'; }

function restartExam() {
    if (confirm('آیا مطمئن هستید که می‌خواهید آزمون را از ابتدا شروع کنید؟')) {
        currentAnswers = {};
        timeLeft = 30 * 60;
        examFinished = false;
        clearInterval(timerInterval);
        document.getElementById('timer-container').className = 'timer-container';
        document.getElementById('results-section').classList.add('hidden');
        const submitBtn = document.getElementById('submit-btn');
        submitBtn.style.display = 'inline-flex';
        submitBtn.disabled = true;
        initializeExam();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}
// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    initializeExam();

    document.getElementById('submit-btn').addEventListener('click', finishExam);
    document.getElementById('restart-exam-btn').addEventListener('click', restartExam);

    document.getElementById("download-report-btn").addEventListener("click", downloadPdfReport);
    document.getElementById("share-report-btn").addEventListener("click", openShareModal);
    document.getElementById('video-analysis-btn').addEventListener('click', showVideoAnalysis);

    document.getElementById('share-modal').addEventListener('click', e => {
        if (e.target === e.currentTarget) {
            closeShareModal();
        }
    });

    // --- START: Javascript for New Header ---
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const overlay = document.querySelector('.overlay');

    if (mobileMenuToggle && mobileMenu && mobileMenuClose && overlay) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            overlay.classList.add('active');
            document.body.classList.add('modal-open');
        });

        const closeMenu = () => {
            mobileMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.classList.remove('modal-open');
        };

        mobileMenuClose.addEventListener('click', closeMenu);
        overlay.addEventListener('click', closeMenu);
    }

    const userAccountButton = document.querySelector('.navbar-menu .user-account-button');
    const userAccount = document.querySelector('.navbar-menu .user-account');
    if (userAccountButton && userAccount) {
        userAccountButton.addEventListener('click', (e) => {
            e.stopPropagation();
            userAccount.classList.toggle('active');
        });
    }

    const mobileUserBtn = document.querySelector('.mobile-user-btn');
    const mobileUserAccountContainer = document.querySelector('.mobile-user-account-container');
    if (mobileUserBtn && mobileUserAccountContainer) {
        mobileUserBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileUserAccountContainer.classList.toggle('active');
        });
    }

    document.addEventListener('click', (e) => {
        if (userAccount && !userAccount.contains(e.target)) {
            userAccount.classList.remove('active');
        }
        if (mobileUserAccountContainer && !mobileUserAccountContainer.contains(e.target)) {
            mobileUserAccountContainer.classList.remove('active');
        }
    });
    // --- END: Javascript for New Header ---
});
