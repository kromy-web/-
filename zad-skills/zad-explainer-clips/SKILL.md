---
name: "zad-explainer-clips"
description: "Make short vertical Zad explainer clips. AUTOMATICALLY opens on the approved kinetic full-frame speaker display (cut-out speaker, speech turned into pictures behind, beside or in front of him), shrinks into the docked explanation card when the explanation needs room, then grows back. Uses the approved real-photo styles PNT-01..12 automatically, in the owner's EDITORIAL BOARD look by default (light paper, one real hero object, magazine type, one accent colour per clip; ED-01..09). Built in Remotion."
---

## OUTRO CARDS: THE OWNER PICKS 3 FRAMES (owner rule 2026-12-17, in ALL approved Zad skills: montage, explainer, Quran recitation; overrides every older rule about what the outro window and cards show)
«قبل إظهار البطاقات في الخاتمة اقترح عليّ فريمات من المقطع وأختار منها ثلاث صور للخاتمة الموحدة»
1. **Before building the outro**, once the main part of the clip is rendered (or its scenes are final), pick 8-12 candidate frames from THIS clip: spread over the whole clip, one per scene or key moment, the strongest visual beats first.
2. **Clean frames only:** none mid-transition, mid-blur or mid-flash; no half-shown or cut text; the speaker (where allowed) with mouth closed or natural; every hard rule still holds (no women except as the rules allow, no drawn faces; in recitation no living beings).
3. **Show them to the owner** as ONE numbered contact sheet (big numbers 1..N on each frame, the time under it, e.g. `٣ · 0:24`) and also send the frames themselves if he wants them at full size. Ask him to choose 3 and, if he likes, their order (right, centre, left).
4. **Wait for his choice.** Do not render the outro cards before he picks. If he says «اختر أنت», pick the 3 best yourself and say which.
5. **Use them in the unified outro (OUTRO v6 chain):** the centre pick is the iris window and then the centre card; the other two are the right and left cards, in his order. Crop each to the card shape without stretching, keep the faces and the main object inside the card, grade them gently to the outro palette (never tint a face). Everything else in the outro stays (hadith card where the skill has one, logo, wordmark, buttons that fill on tap per rule 16, loop to frame 0, no outro sound in recitation).
6. Check a still of the 3 cards at full size before the final render, and name the chosen frames (numbers and times) in the delivery note.


## NEW DEFAULT LOOK: EDITORIAL BOARD SYSTEM (ED) (owner 2026-12-09; overrides the older dark navy + glowing gold look wherever they differ)
The owner changed the design system radically to match his Pinterest board «Character sheet» (https://pin.it/s1UvHmmvT, 23 pins). Take the SYSTEM, never a pin's art, people, brands or text. Codes ED-01..09 are in `style-index.md` (فهرس ١٣). Use it automatically; he does not need to ask.
- **Background (ED-01):** light paper (off-white / light grey) with a faint paper texture and a fine grid or faint technical drawing. No dark navy, no glow, no fog.
- **Colour (ED-02):** black, white and greys plus ONE accent colour chosen from the clip's idea, different per clip (teal, red, green, blue, gold...). Write the chosen accent in the plan. Gold is just one option, not the fixed colour.
- **Hero object (ED-03):** one big real-photo object cut out in the centre with a soft shadow, usually black-and-white or in the accent only. Islamic replacements for the board's subjects: manuscript, inkwell and pen, lantern, old key, compass, hourglass, dinars, sheathed sword, door, Kaaba, Green Dome. Never women, living beings in focus, statues or celebrities.
- **Type (ED-04/05):** magazine mix in one line: a huge heavy Kufi key word, small light connectors (Tajawal light/regular), and one accent word in Ruqaa/Naskh or in the accent colour. Vertical side text sometimes. The object interlocks with the text (replaces a letter, sits between words, half behind / half in front).
- **Poster details (ED-06/07):** rotating dotted circle, + marks, barcode, crop corners, a small meta line (episode, source, year), torn paper edge, black brush stroke, thin curved line; a dashed selection box with a mouse cursor that grabs and scales a word; a small tilted sticker in the accent («فقط»، «لماذا؟»). Sparingly.
- **Speaker (ED-08):** the sheikh cut out WHOLE on the paper, in black-and-white OR natural colour, chosen per clip (owner allowed both 2026-12-09; this is the only exception to "never tint his face": a full B&W is allowed, a colour tint is still not). One accent shape behind him (sun circle, rectangle).
- **Layout and motion (ED-09):** centred poster composition, lots of empty space, calm precise motion (slide, slow push, line draw-on). Every frame works as a cover.
- Older codes (PNT, STY, TXT...) are still usable but translated into this system: paper instead of navy, the accent instead of glowing gold. All hard rules still hold (whole clean cut-out, real photos, calm rise for ayat/hadith/narration words, text off the face and out of the top 12% / bottom 20%, source line, no music).


## START HERE: AUTOMATIC DEFAULT (owner 2026-12-09; no need for him to explain again)
Given a speaker clip, do this without being told:
1. Transcribe it, get his confirmation, and verify any hadith or ayah in Shamela.
2. Write a beat table (time, words, visual, layer, camera) and show it briefly. Each sentence gets one visual idea: a place is a map, a number is a counter or fill, a list pulses in spoken order, a metaphor is drawn literally, a mood is a colour change on the graphic only.
3. Open on the full-frame kinetic display. The speaker is a cut-out, with words and graphics behind, beside or in front of him, and his face untouched.
4. Shrink smoothly into this skill's docked card when the explanation needs room. Graphics stand in the card's room and may break out of its edge. Then grow back.
5. Build it in Remotion.
6. Clean, whole cut-out. His full robe, hood, shoulders and arms stay in frame, and nothing is lost to the background. Scale the footage down rather than slice the body. Check every camera angle on red at full size and fix the mask before building. In the dock card he is shown whole.
7. Real photos for every real place or object; never draw them with code. Fetch them yourself: licensed, no people, no living beings in focus; pre-authorised by the owner 2026-12-09. Use each photo as a sticker (clean cut-out, thin cream border, soft shadow, slight tilt), as a background plate, or as a cut-out object in his room. Code only adds accents: edge highlight, glow, rays, labels, routes.
9. Approved Pinterest styles (style-index PNT-01..12): evidence board for isnad, manuscript and pen for a word, real map with stickers, sticker collage, documentary title for dates, floating object with counter, reflected gold word, profile dossier for a companion or place, freeze intro at the opening, layered big word for key points, editorial minimal for one idea, live background behind the speaker.
8. Style references for inspiration only: Pinterest (the owner's shared boards first; search in English, foreign work only, never 'arabic motion graphics', then adapt it to Arabic yourself; owner 2026-12-09), Savee, Cosmos, Behance, Dribbble, Motionographer.
Working example: `reference/kinetic_sample_Composition.tsx` and `reference/kinetic_sample_prep.py`; the study is in `reference/speech-to-picture-study.md`. The full method is in the zad-video-montage skill (sections START HERE, KINETIC TALKING-HEAD DISPLAY, SPEECH BECOMES PICTURE). The codes are in `style-index.md` (STY-10, TXT-18..24, LGT-11/12, CAM-12..14, TRN-10..12, PIP-06/07).

## Transcribe before montage (owner rule 2026-12-09)
- Before any montage starts, transcribe every clip and every design the owner gives (faster-whisper large-v3, language ar, word timestamps, CPU int8 if CUDA DLLs are missing). Save the transcript (JSON with segment and word times) and show it to him as a draft; he confirms before the captions are built.
- Captions are built only from the confirmed transcript, and the montage waits for it.
- Quran and hadith text is never taken from ASR (rule 6).

## Kinetic talking-head + shrink and return (owner APPROVED 2026-12-09)
- The default speaker display is now STY-10, the kinetic full-frame talking-head. Its full spec is in zad-video-montage SKILL.md, section "KINETIC TALKING-HEAD DISPLAY: STY-10".
- SPEECH BECOMES PICTURE applies here too: a beat table first (time, words, visual, layer, camera), metaphors drawn literally, graphics behind, beside or in front of him, and graphics that break out of the card edge (PIP-07). The method is in zad-video-montage SKILL.md; the study is in `Desktop/Zad/تدريب مونتاج/سكلات زاد للرفع/دراسة المقطعين.md`.
- The docked-card layout of this skill is used when an explanation needs room (texts, illustrations, maps, cards). The speaker shrinks smoothly into the dock while the information shows, then grows back to the full kinetic display. Both moves are one inOut camera move of 0.5-0.8 s, timed to his speech.

## تحديث معتمد 2026-12-06 (مسودة اعتمدها المالك، تُطبَّق على كل ما سبق وتلغي أي قاعدة تعارضها)

1. **أسلوب الملصقات (موشن الملصقات):** النمط المعتمد للمونتاج والشرح مستقبلاً: قص سريع (تغيير اللقطة كل ثانية إلى ثانيتين حسب الكلام)، صور مقصوصة كملصقات (بطاقات مائلة بحواف ذهبية تدخل وتخرج بحركة)، ارتدادات وومضات خفيفة عند القطع، وارتجاج عند الكلمة المفصلية فقط.
2. **الألوان حسب فكرة المقطع:** لا توليفة ألوان معتمدة ثابتة. التوليفات القديمة محفوظة للاستخدام عند الحاجة فقط. لون كل مقطع يُستوحى من فكرته وصوره وتصميمه.
3. **أدوات المنصات المتاحة:** توليد الصور عند الحاجة، قص الشخصيات وتعتيم الخلفية خلفها، تعتيم أجزاء من الصورة وإضاءة جزء محدد، تحريك النصوص من خلف الشخص أو الصورة. تُضاف الأدوات الأخرى عند اكتشافها.
4. **مكتبة المقاطع المرجعية:** يرسل المالك مقاطع إضافية للتعلم منها، وتُستخدم لتنويع المونتاج حسب فكرة كل مقطع.
5. **البطاقات:** تصاميم بديلة للبطاقة التي فيها اسم المتحدث، وللخاتمة، وللأزرار، تُعرض على المالك لاختيار الأجمل والأفخم قبل اعتمادها.
6. **سكل القرآن:** الخلفية صورة أو مقطع لمنظر طبيعي ثابت فيه حركة خفيفة فقط (أوراق شجر أو ماء أو غيرها) تتحرك أثناء التلاوة. التوليفة اللونية تُستخدم للبطاقات الظاهرة وللانترو والاوترو إذا كانا بخلفية شفافة ملونة فوق الصورة أو المقطع. هذا التصور قابل للتعديل بحسب ما يناسب.
7. **تحليل الحسابات الاجتماعية:** عند توفر موصل الحساب، تُدرس بيانات الحسابات لمعرفة ما يحبه الجمهور، وتُستخدم لتحسين الانتشار حسب خوارزمية كل تطبيق. النشر قرار المالك، ولا يُنشر شيء بدون طلب صريح.
8. **فهرس الأساليب (2026-12-08):** المرجع: الملف `style-index.md` المرفق مع هذا السكل (النسخة الأم على جهاز المالك: `Desktop/Zad/تدريب مونتاج/فهرس الأساليب.md`، وعند إضافة أسلوب تُحدَّث الاثنتان). قبل كل مقطع اقرأ الفهارس كلها: STY عالم بصري، TXT نصوص وبطاقات، LGT إضاءة، CAM كاميرا وإيقاع، TRN انتقالات، PIP تصغير الشخص، OBJ/MAP أغراض وخرائط واقعية، END خاتمة. اختر رمزاً من كل فهرس يحتاجه المقطع، وسجّل الرموز في خطة المقطع، ولا تكرر نفس الـSTY في مقطعين متتاليين. أي أسلوب جديد يُرى أو يُبتكر يُضاف للفهرس برمز جديد.
   - **للشرح:** المفضّل STY-04 مكتب الكاتب و STY-05 البطاقة الورقية و STY-06 الزجاج؛ النصوص TXT-02/03/04/05/10/13؛ اللقطة المتصلة CAM-03 (الكاميرا تتنقل على لوحة واحدة)؛ PIP-01/02/05؛ لكل جملة لوحة أو كلمة كبيرة واحدة، والأغراض الرمزية الواقعية بظل صحيح (OBJ، LGT-08).
9. **تغيير العالم البصري داخل المقطع (2026-12-08):** يجوز أن ينتقل المشاهد إلى عالم بصري ثانٍ (STY آخر) في نفس المقطع، عند تحوّل حقيقي في الفكرة (من المشكلة إلى الحل، من الماضي إلى الحاضر، من القصة إلى العبرة). يحتاج دقة: اختيار العالم الثاني وتوقيته عند جملة مفصلية، وانتقال مقصود بينهما (TRN). لا يُغيَّر العالم بلا سبب ولا أكثر من مرتين في المقطع القصير. **عند رؤية أن المقطع يحتاج تغيير العالم: اسأل المالك قبل البناء** واعرض عليه: العالمين، ولحظة الانتقال (الثانية والجملة)، وطريقة الانتقال.
10. **صور وأغراض حقيقية لا رسم بالكود (2026-12-08):** المالك لا يريد الأغراض والمشاهد المرسومة بالكود (SVG/CSS) نهائياً كعنصر أساسي. كل غرض أو مكان أو مشهد يظهر في المقطع يكون صورة حقيقية أو مولَّدة واقعية بجودة عالية، بالأدوات المتاحة: توليد الصور (Figma generate_image، Canva generate-image، Adobe Firefly)، صور حقيقية من Unsplash، مجسمات 3D من Meshy، ثم إزالة الخلفية (Adobe/Canva) ودمجها بظل وإضاءة ولون المشهد (OBJ، LGT-08). الرسم بالكود مسموح فقط كمساعد: خطوط، دوائر HUD، توهج، ضباب، انتقالات، إطارات، أشرطة ونصوص وتخطيط. تنزيل أي صورة أو ملف يحتاج موافقة المالك حسب قاعدة التنزيل، فاعرض عليه المصدر واسم الملف قبل التنزيل.
11. **الواقعية المعتمدة: REAL-01 (اعتمدها المالك 2026-12-08):** هذا هو مستوى الجودة المطلوب في كل مشهد فيه عالم أو غرض. المرجع: `Desktop/Zad/تدريب مونتاج/عينات العوالم/عالم_الساعة_5ث.mp4` (ساعة جيب ذهبية في ضباب فيروزي، 5 ث). الوصفة:
   - **الطبقة 1، الخلفية:** صورة مولَّدة واقعية 9:16 (مكان، ضباب، ضوء علوي) بدقة 1080×1920 كاملة. من Canva: generate-image ثم create-design بالصورة مرجعاً ثم export-design PNG 1080×1920، لأن الصورة المصغّرة وحدها لا تكفي.
   - **الطبقة 2، الغرض:** صورة حقيقية (Adobe Stock مجاني بعد موافقة المالك على الترخيص، Unsplash) أو مولَّدة. اختره على خلفية بيضاء أو سادة ليسهل قصه. القص: Adobe/Canva remove-background، وإن رفضت الرابط فقص محلي بملء من الحواف عبر البكسلات شبه البيضاء (`عينات العوالم/cutout.py`، والقالب الكامل في `عينات العوالم/REAL-01_قالب/scene.html`: عتبة min>238 والتباين <14، ونقطة بذرة داخل الفتحات المغلقة كحلقة الساعة)، ثم افحص الحواف مكبَّرة.
   - **الدمج:** صبغة بلون المشهد على الغرض (multiply مقنَّعة بشكله، تغمق نحو الأسفل)، وإضاءة حافة من جهة مصدر الضوء (screen)، وظل تلامس بيضاوي مموَّه تحته، وخفض السطوع قليلاً حتى لا يبدو ملصقاً.
   - **طبقات مساعدة بالكود فقط:** شعاع ضوء يتنفس، ضباب منسوخ من الخلفية يتحرك ببطء أمام الغرض وخلفه، غبار داخل الشعاع فقط، حبيبات فيلم 6%، تظليل أطراف (vignette).
   - **الحركة:** دفع كاميرا واحد متصل بمنحنى بطيء ثم سريع ثم بطيء (CAM-01، cubic-bezier(.7,0,.2,1)، تكبير نحو 1.16)، دخول الغرض إلى الضوء من الضبابية إلى الوضوح مع تمايل خفيف، لمعة ضوء تمر على الغرض مرة واحدة، العنوان كلمة كلمة من الضبابية إلى الوضوح، ثم خط ذهبي، ثم سطر فرعي. تلاشٍ من السواد في البداية.
   - **الفحص قبل التسليم:** لقطات ثابتة عند 0.6 و1.4 و3.0 و4.9 ث، وقص مكبَّر على الغرض، وورقة لقطات كل نصف ثانية. النصوص داخل المنطقة الآمنة. صفحة HTML بـ `dir` يسار-يمين، و`direction:rtl` على النصوص فقط، وإلا انزاح المشهد.
   - **عند نفاد الأرصدة:** أخبر المالك فوراً واعرض البدائل (Figma generate_image بأرصدة مدفوعة، Adobe Stock، Unsplash) ولا تعد إلى الرسم بالكود.
12. **لا تتجاهل ما تحتاجه للجودة (قاعدة المالك 2026-12-08):** أهم شيء عند المالك جودة الفيديو. إن احتجت شيئاً لرفع الجودة ولم يكن متاحاً (خط غير مثبت، صورة أو شعار بدقة أعلى، رصيد أداة، ملف أصلي، ترخيص، تنزيل، أداة أو مكتبة)، فلا تتجاوزه بحل أضعف بصمت ولا تهمله. اسأل المالك فوراً: ما الذي تحتاجه، ولماذا، ومصدره واسمه وحجمه إن كان تنزيلاً، والبديل إن رفض، ثم نصل معه إلى حل. وكذلك كل ملاحظة يرسلها أثناء العمل: نفّذها أو أجب عنها صراحة، ولا تتركها.
13. **أزرار الخاتمة تمتلئ بعد النقر (قاعدة المالك 2026-12-08، في السكلات المعتمدة الثلاثة: الشرح والمونتاج والقرآن؛ المرجع المعتمد: خاتمة مقطع النجم ٣١–٣٢):** كل زر من الأزرار الثلاثة (حفظ، مشاركة، اشتراك/جرس) يمتلئ لحظة نقر المؤشر عليه ويبقى ممتلئاً إلى آخر الخاتمة، بالترتيب حفظ ثم مشاركة ثم اشتراك. الامتلاء: أيقونة SVG الخطية تُملأ بالذهبي مع بقاء خطها، وإطار الزر ذهبي فاتح، وتوهج ذهبي حوله، والتسمية ذهبية فاتحة، وضغطة 0.92 حول النقرة، والجرس يهتز بدوران متناقص. كان هذا يُنسى أو يُخطأ في مقاطع سابقة: انسخ هذا الكود كما هو داخل setT/render (R = t - OUT0، والأزرار بالترتيب [حفظ، مشاركة، اشتراك]، وكل زر فيه `svg path` و`.lb`)، ثم افحص لقطة بعد كل نقرة:
```js
const TAPS=[6.2,7.0,7.9];TAPS.forEach((tp,i)=>{const k=Math.min(1,Math.max(0,(R-tp)/.25));const b=btn[i];
 b.style.borderColor=k>0?'rgba(251,231,184,1)':'';
 b.style.boxShadow=k>0?('0 0 '+(30*k)+'px rgba(233,190,110,.55),0 18px 40px rgba(0,0,0,.55)'):'';
 const p=b.querySelector('svg path');if(p)p.setAttribute('fill',k>0?('rgba(233,190,110,'+(.85*k)+')'):'none');
 const lb=b.querySelector('.lb');if(lb)lb.style.color=k>0?'#FBE7B8':'';
 if(i==2&&R>tp){const a=Math.exp(-(R-tp)*4)*Math.sin((R-tp)*28)*14;b.querySelector('svg').style.transform='rotate('+a+'deg)';}
 const press=R>tp-.08&&R<tp+.15?.92:1;b.style.transform+=' scale('+press+')';});
```
14. **كلمة «زاد» المتجهية مُصلَحة (2026-12-08):** ذيل الدال كان مقطوعاً إلى قطع بينها فراغات، فأُضيف مسار جسر يصلها خطاً واحداً. استخدم فقط المسار المحفوظ في `zad-video-montage` (قسم Brand and logo) مع `fill-rule="nonzero"` (لا evenodd)، في كل سكل وكل خاتمة.



# Zad explainer clips

## Motion design mode (added 2026-12-08; the owner's rules below still win)

Three engines are available. Pick one by the request, and keep the Zad brand inputs (palette, logo, fonts, intro/outro) in every case:

1. **Recipes A, B and C (unchanged):** Quran recitation, lecture/sirah clips, recited verses with commentary. Keep the existing pipeline and its quality gates.
2. **Code-rendered motion design, use `motion-reel`** (`~/.claude/skills/motion-reel`): kinetic type, showreel-style sequences, product or app demos, 3-D objects, data graphics, music and SFX on the beat grid. Follow its pipeline: scaffold, gather real assets, beat grid, shot list signed off by the owner, build, critique loop, render, -14 LUFS mix. Its Arabic review lessons are in `~/.claude/skills/motion-reel/references/bassam_guide.md`.
2b. **Realistic scenes (the latest level, REAL-01):** a shot that shows a world or an object is built as a real-looking scene (generated background, cut-out subject, matched light and shadow). Follow `~/.claude/skills/motion-reel/references/realistic_design.md`. REAL-01 is the bar.
3. **Cloning a reference animation, use `reanimate`** (`~/.claude/skills/reanimate`): when the owner supplies a reference (URL, video, gif or Lottie) and wants it matched. Its fidelity levels and frame-by-frame verification apply. Take motion and timing from the reference, never its brand, art, music or copy.

Rules for all three:
- The owner's hard rules above win, especially real product only, no invented numbers or screens, the source and download rules (REAL-01), and the PRE-DELIVERY GATE.
- Show the owner the shot list (or the storyboard for a clone) and wait for approval before building.
- Keep the Signature intro and outro unless the owner asks otherwise.
- Existing data is read-only for this mode: style-index entries, palettes, logo, intro files and reference libraries stay as they are.
- These skills need their tools installed on the machine: uv, ffmpeg and Node for motion-reel; Bun and Playwright for reanimate.

**Approved skills.** This and `zad-video-montage` are the owner's two main skills. On "حدّث السكلات المعتمدة" (or either skill's name) update BOTH: read each live SKILL.md, carry over what was decided, send each COMPLETE with `propose_skills`. Keep both lean: one line per rule, no repeated rules, a new feature is a short entry (see "Adding a feature" in the montage skill).

**Base: read `zad-video-montage` first.** REMOTION IS THE MAIN ENGINE for explainers too (owner 2026-12-09): build each explainer as a Remotion project and follow the REMOTION: MAIN ENGINE section there; the canvas pipeline below is only for explainers already built. Everything not stated here comes from it: Hard rules 1-14, brand and logo, the DEFAULT PALETTE ليل البحر from the montage skill (owner 2026-11-27; it overrides every Ink/Sand/Brass and Night/Dawn mention here: alternate #071E3C and #0D3550, no Dawn unless he asks; no diamond on the intro title rule), intro/outro v2, pipeline (720x1280 `setT(t)` page, Playwright, 30 fps, 2 workers), quality gates, effects library (items 20-22). Differences:
- Outro (updated 2026-11-13 to match the montage skill): use `zad-video-montage` OUTRO v6 (brass dot -> iris window with a calm frame of the clip -> rounded square -> 3 cards -> logo + 3 buttons save/share/bell, spring easing, spotlight/bloom/sweep, light-orb pointer with comet trail, any text shown ONCE, loop back to frame 0, speed ramps: slow reveal, fast morph/split, longer final hold). Where the explainer has no speaker, the window and cards show a clean frame of the docked card or the logo art (never a person other than rule 2b). Never salawat (salawat only in the sirah series); UNIFIED OUTRO (owner 2026-12-04): every video ends with OUTRO v6 and the closing hadith «نضَّرَ اللهُ امرأً سمِعَ مقالتي...» with its source, as in montage rule 10; never any other ending. The old 2.0 s logo + two send/save lines is retired.
- Titles: never invent hadith titles (طرف or famous name); an app tutorial's title is the owner's own (`تطبيق | QURAN FOR ANDROID`).
- Images: only the logo, an app icon the owner supplies, and icons/covers/logos he supplies for effects 20-21 (looked at first). Emoji in source captions become drawn SVG icons.
- Texts come from the owner (or captions of a reference video read by eye); never invent explanations or transcribe speech. He may allow polishing (clear Arabic, no colloquial slips); tell him what changed. Hadith/aya text is never polished.

## REFERENCE LIBRARY 2 (owner 2026-12-07: 17 training clips «تدريب المونتاج»; techniques only, never their art, brands, handles or music; every hard rule above still wins)
Use by MEANING of the beat, mix 3-5 families per video, never all at once. Each entry: what it is -> how we use it in Zad.

### L1. Kinetic text, light and camera (clips: نصوص وتحكم بالإضاءة والكاميرا ×2، مونتاج عام)
- One key word per spoken beat, big and bold in the free space beside the subject, the rest of the sentence small and light (lead line small, accent word huge in the clip's accent colour). Older words vanish at the next beat.
- Spotlight pool: whole frame dims to near black, a soft circle of light sits on the subject; the phrase runs ALONG the circle's edge (curved text). Good for openings and «تنبيه» beats.
- Light as meaning: the same shot re-lit per beat (top light, cold under-light, warm practical lamp, light switching off to silhouette). For us: re-grade the BACKGROUND/wall only (rule: never tint his face), vignette and a moving light patch; silhouette beat for «الخلوة», «الليل».
- Glow word: warm bloom/flare text for the climax word (gold for us), cool glow for calm.
- Text behind the subject (cutout layer on top), and text swinging in 3D perspective along a card edge.
- Highlight chip behind one word (solid block, word dark on it); doodle accents (arrow, circle, question marks) drawn on in 6-10 frames.
- Focus brackets/tracking box snapping to a detail (an object, a word on a page, his hand) with a small label.
- Camera: push-in on holds, quick whip between beats, pull back to reveal the whole sentence.

### L2. Real 3D objects on paper (clips: عرض أشياء حقيقية 3D ×3)
- Plain light paper backdrop (off-white, cream, pale blue), top-down flat-lay; realistic object cutouts (pen, matches, glasses, calculator, laptop, easel, brain model, bread) CROPPED by the frame edges with soft contact shadows; they slide in from the edge and settle with a small rotation; slow parallax drift while holding.
- Minimal editorial type in the middle: small grey kicker, one bold line, a hairline rule, tiny body text block; one accent colour taken from the objects.
- Document card (invoice/receipt) with a counting number; a large thin arc line sweeping behind everything; dashed selection boxes and a cursor that DRAWS a mini flow diagram (box -> arrow -> box).
- Whole canvas slides to the next composition (one wide table, camera travels).
- Zad use: a student's desk (مصحف closed, دواة وقلم، كتاب مفتوح، ساعة رملية، مسبحة، تمر، فانوس) generated as single objects + background removal; count-up for hadith/volume numbers; cursor-drawn diagram for divisions of a topic.

### L3. Characters and history (clips: عرض الشخصيات وعرض تاريخي، عرض شخصيات)
- Grey paper set, black-and-white cutout figure with deep drop shadow; ornate picture frame; curled page corner; a diagonal black sash crossing the frame; small framed pictures hung like a museum wall; a realistic hand entering from the top to pick up an object (alarm clock = time); chess piece as metaphor (throne/power); headline + small chip («GENIUS» / «in disguise»); figure blurred then pulled into focus; inset photo popping beside the figure.
- Text writes in light grey, then ONE word turns accent colour (purple/red there; gold or wine for us).
- Zad use (rules 2/3 apply): a scholar or historical figure is shown through PLACES, MANUSCRIPTS, BOOK COVERS, objects and his name in a framed calligraphy plate, never a drawn or invented face; real men only from material he supplies; never a prophet or companion. The museum wall = his books/manuscripts; the hand picking an object = drawn hand (allowed); metaphor objects (hourglass, scale, lamp, key).

### L4. Geography and history maps (clips: عرض جغرافي ×2)
- Satellite globe -> zoom into the region; terrain relief; territories filling with a colour over a dark textured map; pins dropping with labels; parchment map with slow pan; two journeys as glowing lines of different colours drawing themselves with a soft trail; cut to live footage; serif small-caps titles on the map.
- Zad use: الهجرة route مكة -> المدينة; غزوات positions; رحلات طلب الحديث; the ISNAD MAP (new): each narrator's city a pin, the chain draws city to city in time with the speech, names in small cards (names only as he supplied/verified). Tools: Remotion maps skill or a relief image + drawn paths in canvas.

### L5. Data, diagrams and the animated isnad (clip: تفاعل النصوص والرسوم البيانية)
- Dark premium dashboard: huge number counting up, line chart drawing itself, receipt card floating in 3D tilt, table rows in perspective with highlighted cells, progress ring filling to a score, a thin gold light streak running across, final logo grown from a small dot.
- ISNAD CHAIN (new): vertical node chain from the Prophet ﷺ (name in calligraphy, never an image) down to the compiler; a light pulse travels node to node as each name is spoken; branching for multiple طرق; the متن card opens at the end. Numbers/counts only as supplied; never a grading by me.

### L6. Reality meets digital (clip: تفاعل الواقع مع العالم الرقمي)
- A UI card (notification) stays fixed while the real scene changes behind it; the person reaches up and "holds" it (card sits behind his fingers via a hand cutout), tosses it, scene cuts.
- Zad use: the speaker's hand holding/pushing the hadith or source card; the card stays fixed while backgrounds change across beats. No fire or gimmicks on hadith/Quran text.

### L7. App and website demos (clips: تطبيق قوقل ترانزليشن، شرح تطبيق، عرض تطبيق)
- Glass 3D app icon zooming through to real footage; UI pill appearing over a real scene and replacing real signs with translated labels (in-scene overlay tracked to the sign).
- «Drawing -> final»: a hand sketch wireframe on the left, the finished animated screen on the right building step by step.
- Photo cards linked by dotted lines like a mind map; app list cascading; large search bar typing.
- Talking-head upgrade (very close to our case, a Gulf speaker): raw footage turned into: speaker in a rounded card on light paper with chat bubbles popping, full-screen dark-green slate with one sentence and an accent word, speaker cutout over grey with a giant word BEHIND him, a dome rising as transition, CTA pill. Ends on Arabic text and logo.
- Zad use: tutorials for the Zad apps/site (owner-supplied icons only), «قبل/بعد» for montage showcases.

### L8. Screen-in-screen and object reveal (clip: موشن جرافيكس)
- The whole story plays on a laptop screen in a dark room; camera pushes into the screen; a date stamp in big type with taped photos/notes; a blueprint sheet unfolds on a workbench and the logo forms; whip with motion blur to the next place; product rotating under blue light.
- Zad use: a manuscript desk with taped notes and a Hijri date stamp («١٤٤٧ هـ»), push into an old book page that becomes the hadith card.

### L9. Cinematic Arabic montage (clips: مونتاج عام، مونتاج واقعي)
- Giant Arabic word as a MASK with an image or footage inside the letters (صورة، فيديو); word dissolving into dot-matrix numbers; card fan/collage around a word; calendar page flipping (15 -> 16) for a date; giant eye close-up opening; one word on a solid colour plate; ending on a light name card.
- Macro b-roll rhythm: pencil tip, eye, flame, needle, dial; red neon Arabic words on black; match cuts by SHAPE (eye -> lamp -> circle light); countdown dots.
- Zad use: masks and neon ONLY on titles and spoken key words, never on Quran or hadith text (rule 11); calendar flip for Hijri dates; match cuts between real objects.

### Applying it
- Pick the family from the clip's idea (story -> L3/L4, fiqh steps -> L2/L5, app -> L7, warning -> L1 spotlight, history dates -> L8/L9) and say in the delivery note which families were used.
- Colours: from the clip's images (approved 2026-12-06); accent = one colour only.
- Assets: single objects from image generation + background removal (Adobe/Canva/Figma connectors), real 3D models (Meshy) or three.js when a turning object is needed, maps from Remotion maps or a relief image; future references can be analysed server-side with TwelveLabs.
- Never copy a reference's art, handle, music, figures or layout one-to-one.

## REALISTIC ISNAD STYLE (owner APPROVED 2026-12-07 after sample 2; he rejected the flat drawn-map/glass-card version as not luxurious)
Realism is the standard: real textures, real light, deep shadows, real objects; no flat drawn maps or plain glass cards for this kind of scene.
- Opening: dark real room, one practical light (lamp/candle) with flicker, spotlight pool, dust; hook words per word on an arc around the light; push into the flame and match-cut the glow to the first map pin.
- Map: REAL satellite relief (NASA Blue Marble, equirectangular crop, graded dark/warm), routes as additive light with a comet head and sparks, pins as light points with ripples; each city gets a real engraved plaque with the narrator names, plaque fades to a small city label later.
- Narrators: never faces; names engraved on real brass plaques (dark ink text + light 2px highlight under it) hung on a real wall, deep drop shadows, brass rods between them, a light pulse running down the chain from the Prophet ﷺ to the compiler, each plaque lit by a spotlight when reached, camera travels with the pulse; branches side by side.
- Matn: real desk top-down (book, inkwell, reed pen, candle), hadith text written on the pages in Trado as ink (multiply), calm per-word reveal only, reference at page bottom.
- VARIABLE PER VIDEO (his choice each time; ask or follow his brief): the venue (museum wall, or modern/contemporary spaces) and the plaque/card shape for narrators and others. Keep the realism and light, change the set.
- He will send his idea and instructions with each clip; follow them over these defaults.
- Assets: images from Figma generate_image (gpt-image), downloaded from image.url; plaques cropped to alpha; map from Wikimedia "Whole_world_-_land_and_oceans_12000.jpg" (24000x12000) when NASA is unreachable. Cities of narrators: from well-known nisbas, flagged to him for review before publishing.
- Talking speaker explaining an isnad (planned, not yet tested on real footage): cut him out, giant word or plaques behind/beside him, set changes behind him only (never tint his face), cards following his hand, spotlight on key beats, switch to full-screen map and back.

## SHEIKH MAHER AL-FAHL CLIPS (owner 2026-12-07; his own track, separate from the Zad account)
Clips of «د. ماهر ياسين الفحل» explaining hadith criticism (isnad, error, takhrij). TRIGGER: whenever the owner says a clip is «شرح للشيخ ماهر» (or names him), apply this whole section automatically without being told again. The owner sends the video, the transcript and his idea per clip; his idea wins over these defaults.
- NO Zad outro, NO Zad logo, NO «نضّر الله امرأً» card on these clips (his rule 2026-12-07). End with a calm fade to black right after the sheikh's last word.
- SHEIKH INTRO + WATERMARK (owner APPROVED 2026-12-07, on EVERY sheikh clip): open with the approved 5.0 s intro, then the lesson. Beats: real lighthouse photo (Faro Sciara Biscari, Fiorenzo Fiorenza, CC BY-SA 4.0) moving like footage (push-in, rotating beam, lamp glow) 0-1.75 s -> a scan line turns it into white blueprint lines on a navy grid 1.0-1.65 -> only the tower lines stay -> they become the gold lighthouse of the «منصة الماهر» logo with a lamp burst 2.0-2.45 -> the wordmark wipes right-to-left 2.35-3.0 with a shine -> the sheikh's tughra is WRITTEN with a glowing pen tip (tail first, shafts last) 2.6-3.55 -> the «التأهيل الحديثي» seal rolls in 3.45-3.9, all three together -> logo and seal fade/blur away 3.95-4.35, the name alone at centre with a shine -> the name flies to the top-right watermark (x978 y92 w150) as the lesson fades in, 4.5-5.0. Lesson audio starts at 4.5 s (4.5 s of silence before the voice). During the whole lesson the tughra stays small at top-right and every 9 s gives a soft gold glow pulse + shine sweep in place. Sound effects follow rule 0 (music never; quiet effects only where he chooses). Code and assets (reuse as is; never redraw them): `C:/Users/akraa/OneDrive/Desktop/Zad/الشيخ ماهر الفحل - أصول الإنترو/` (mh_intro.js wraps the lesson page's window.render/window.loadFrame with lesson time L = T - 4.5; mh_photo, mh_lines, mh_tower, mh_logo, mh_seal, mh_name(.png/.json), README.txt, the reference intro mp4). Keep the watermark clear of the title and of his face.
- Source line (rule 9d style): `المصدر: <title of the sheikh's lesson series>` exactly as the owner gives it. Use the sheikh's channel name ONLY when the owner says the clip is not taken from a lesson (then `المصدر: قناة د. ماهر ياسين الفحل`). If he has not said which, ask in ONE short question before the final render: the lessons title, or «ليس من درس». Title = the clip's own title (from his file/green bar), unvowelled if unsure.
- The channel's baked overlays (top calligraphy, green title bar, name calligraphy, logo and handles at the bottom) are hidden: footage zoom about 1.3 centred near source y 930, dark top gradient, solid dark bottom band from y about 1700 under the source line.
- Speaker treatment: mediapipe selfie cutout of every frame (white RGB + alpha masks), then CLEAN it (he saw the chair beside the head, 2026-12-07): remove chair/furniture pixels (brown leather hue) beside the head and shoulders and saturated book-spine bits above the turban, open + light erode, then check stills of several frames on a red background before rendering; composited as mask then 'source-in' frame. Background (the same footage) dimmed, desaturated and blurred, with a navy multiply (or wine for a warning beat); text and objects go BEHIND him (big numbers, «لماذا؟», manuscript cards), key phrases may also sit in front. Never tint his face.
- Isnad explanations use the approved realistic wall: engraved brass plaques, brass rods with a light pulse, takhrij glass card with the matn (calm per-word, verified on Shamela), camera following the narrator being spoken about.
- COLOUR ON A NARRATOR = HIGHLIGHT OF THE CARD ITSELF (his correction 2026-12-07): the plaque itself turns red / yellow / green and glows at its edge (tinted copy of the plaque + tight edge glow). NO light beams, cones or halos thrown on the wall. COLOURS ARE AUTOMATIC (his rule 2026-12-07, apply without being told): RED = the sheikh says this narrator/compiler erred (أخطأ, وهم, الحمل عليه); GREEN = narrated correctly (أصاب, على الجادة, من غير خطأ); YELLOW = error possible / undecided (قد يكون الخطأ منه, محتمل). Each card turns its colour at the word where the sheikh says it, and EVERY narrator he says erred turns red (e.g. Ibn Abi al-Zinad together with al-Tirmidhi), never left neutral. A colour clears when the sheikh's later words clear him. A narrator he does not name gets a blank plaque (no text).
- A disproved route can break off and fall (crack, rod snaps with sparks, plaque drops with rotation and blur); the correct plaque then takes its place in the chain.
- Numbers of hadiths in a lesson: Tajawal 700 digits (El Messiri's ٨ looks like ٥).

## Inputs
The clip(s); the explanation texts; the moment of each text (else natural breaks, say estimated); background audio + start offset (music-free; if it seems to contain music, say so); for effects 20-22 the words and, if he has them, the icons/images (placeholders otherwise). A new clip means redo shot detection, crops, timing. A raw screen recording sits in a portrait phone card (~450x975).

## The docked card (CSS 3D, deterministic)
- Stage `perspective:1400px`. Portrait card 450x975 at x135,y188 (landscape clips 660x516 at x30,y136), bronze border, corner brackets, small app-icon sticker.
- Signed position p in [-1,1] (+1 docked right, 0 centre, -1 left) from keyframes [[t0,t1,from,to]], easeInOutCubic: `translate(216p px,-34|p| px) rotateY(-26p deg) scale(1-.46|p|)`. While moving: faint gold edge light, one ghost copy (24%, delay 0.09 s), blur up to 3.5 px; none when still.
- THE CLIP NEVER STOPS: rawT=(t-start)*speed, speed=raw duration/(outro start-start) (usually 1-1.2). Never freeze or show a still, also while moving. Ghost and blurred background copy use the same frame. No <video>: pre-extract frames, swap img.src.
- Centre moments: only 3-4 per video (intro, 1-2 gaps between topic blocks, optionally before the outro), 1.7-2 s each. Group texts into topic blocks (e.g. 5+4+3); in a block the card stays on one side (right, left, right...), text on the opposite side. Between blocks: card to centre [prev_end-0.1, prev_end+0.6], slab wipe (Night<->Dawn) mid-gap, card to next side [next_start-0.55, next_start+0.15].
- Text panel: 416 px column opposite the card (x24 or x280), frosted glass, centred y~640, Tajawal Bold 31-38 px (auto by length), `text-wrap:balance`, gold diamond rule above, clay icon tile (130 px) above (one icon per text). Texts swap with the blur transition (old leaves 0.25 s: up 14 px, blur 6, fade; new enters after 0.15-0.45 s: rotateX 14->0, slide 46 px from the card side, blur 9->0); words rise with a fixed ~0.45 s stagger (never pretend karaoke sync). Reading time max(2.3 s, words*0.30+0.55). Closing hadith panel: call to action (gold Tajawal), hadith in AmiriQuran (ﷺ in its own span), source chip `[المصدر، رقم]`.
- Everything computed in setT(t) from the segment list (texts [{start,end,side,kind}], card keyframes, wipes, speed).
- Beat sync: snap each free text start to the nearest strong onset (+-0.35 s) of the background audio (spectral flux), never earlier than the previous end + 0.15 s; drive logo glow, card edge light, dust and the 36 mirrored bars (card docked, under the text, y~1000-1140) from per-frame band energies; weak beat: say sync is mostly energy-reactive.
- Palettes alternate Night/Dawn per block under the slab wipe; brass stays the accent; one subject-tint glow behind a card allowed for an app/website explainer.
- Illustrations: gold line SVG in clay tiles, objects/symbols, and faceless drawn male/boy characters and hands per montage item 30 (owner's decision 2026-11-07; no face features, no women) (app icon, star, globe, checklist, books, key, scroll, swap arrows, grid, clock, share nodes, lamp, dome, scale). Charts only from the owner's numbers.
- Keyword effects: a quiet 0.6-1.2 s mini effect at a key word (ripple, rain lines, glow bloom), at most one per 2 s.

## Special effects (montage items 20-22)
Tile wall (many things), shape morph (one thing), command window (a search/link/app name): at most ONE per video, never in the first 2.3 s, never over Quran text, the card keeps playing. Tile wall (a) as a block change in the centre moment (card in front, wall dimmed 55% behind, headline swap, iris into the next palette, 2.0-2.6 s) or (b) a dimmed (35%) background plane behind one block. Morph replaces a clay tile or sits in the centre moment. Command window replaces the panel for one text. Tile labels are whole Arabic words (Tajawal Bold). The panel and card keep the safe areas; the wall is background and may bleed.
How the owner asks: `جدار أيقونات عند الثانية ١٢` + names (+ files, or "أيقونات مؤقتة") / `تحويل أشكال عند ٣٥` + word + image / `نافذة كتابة عند ٨` + the line to type. No second given: natural break, say estimated.

## Added from the reference study (2026-11-07; see montage items 24-30, demo on first use)
- Word-object (24) or a faceless character/hand scene (30) can replace a clay tile for a text with one concrete noun or action; radial zoom burst (26) is an alternative to the slab wipe between blocks (max 3, never twice in a row).
- Top tracker pill (y>=110): 3-5 small brass slots, one lights per block with a ring pulse and `٢/٤` counter; a block opens with a ghost numeral (Cormorant, sand .25) inside four brass corner brackets for 0.6 s, then the title rises.
- Glow-border pill for a search/prompt line (brass border glow breathing, text typed only if Latin/UI, see item 22); cards may fan into a 3D stack (rotateY +-18deg, 80 ms stagger) for 'several things'.
- Closing line may use the glow closing line (25) before the outro. Never music.

## Added from the second reference study (2026-11-14/15; entries are items 31-35 of `zad-video-montage`)
- **No clip supplied = the explainer is a camera-world (31)**: places joined by zoom-in/pull-out, 28-45 s, 2 text beats per place, a place-name kicker. With a clip the docked card stays the core.
- **Place/history topics** use the map explainer (32): region light, pins, a drawn route between places, photo/video cards of the place (his files only). **Numbers/statistics** use the stat-card board (33): the lit card follows the point being said (light starts 0.2 s before its number). Text that rides a drawn line or an object that turns into the next is item 34.
- Map + numbers together (built, Nile demo): chain map scenes (32/32b) and the stat-card board (33/33b) joined by zoom-in/pull-out; with his own photos use the realistic-photo montage (35) for the visual beats.
- Captions are glass pills with ONE accent word (brass; on Dawn #9A7428). NO corner sparkles or stars on pills/cards (owner 2026-11-14).
- Measured on the references: a visible change every 1.3-3 s (busiest reel: scenes median 0.8 s), loudness -13.6..-13.8 LUFS with LRA 3.6-4.2, 18-26% silence, one text on screen at a time.
- Palettes: ليل البحر is default; he will send named/numbered palettes later (stored in the montage skill); drawings of a subject may use their own hues. Realistic material: montage "Free sources" (he downloads and sends).

## Palette library (stored 2026-11-16; REFERENCE ONLY; same list as in `zad-video-montage`)
Owner's rule: these palettes are saved for the future. Do NOT design, render or re-colour anything with them, and do not offer them unprompted, until he says he needs one (e.g. `استخدم توليفة ورق وجلد`). EXCEPTION: ٠٥ ليل البحر is now the DEFAULT for all designs (owner 2026-11-27); the other palettes stay reference only. Each line: name | 60% background | 30% text (or card) | 10% accent | notes. Roles: the 60% colour is the background, the darkest of the others (contrast >= 4.5) is the text, the remaining one the accent (lines, glow, dotted underline, waveform); if the accent contrast is < 3 on the background use it only for lines/glow/large title, and light the current word in the text colour. Derived colours are marked.
My own palettes (taken from his identity images, by pixel sampling):
- ورق وجلد (نهار) | #E5DED3 (gradient #EDE8E0 -> #D3CCC2) | #2B140A | #9D7949 (small text #72562E) | micro accent under 3%: #58150C (lit word, ayah medallion)
- ورق وجلد (ليل) | #24110A (gradient #3A1F12 -> #0E0603) | #E5DED3 | #B8955E (hi #E0C58E, lo #8A6A3E) | lit word #F1E3BF
- حبر وذهب (black; from the logo) | #0A0706 (gradient #17120E -> #030202) | #E5DED3 | #9A896D (hi #CDBB96, lo #6D5D46) | lit word #EBDFC2; reserved micro accent leather #62432B
Palettes from the owner's reference reel (names as in the reel):
- ٠١ قصبة الجزائر | #E8DCCB | #0E3961 | #AB8145 (contrast 2.6: lines/glow/title only)
- ٠٢ واحة النخيل | #E3AA72 | text #612915 | accent #4A4528
- ٠٣ غروب الأطلس | #F4A379 | text #2A1D2F | accent #8C4640
- ٠٤ نعناع وحليب | #BEDCC7 | cards #EDE7D7, text and accent #2E4419
- ٠٥ ليل البحر | #071E3C (surfaces #0D3550) | text Sand #E8DEC6 (no light colour in the palette) | accent #EBB662
- ٠٦ ورد وفخار | #E4C1AD | text derived #4D503D (from #63674E, contrast 4.9) | accent #A3654A (contrast 2.8: lines/glow only)

## Added from the third reference study (2026-11-17; entries are items 36-37 of `zad-video-montage`)
- Colours: the reference's blue/green/red are NOT adopted; each idea type takes a background from the active palette (neutral / giving / warning / proof-source), roles not hues.
- Between topic blocks the pixel or smoke dissolve (36a/b) may replace the slab wipe or burst (never twice in a row); his real footage may use demote-to-backdrop and card-grows-full-bleed (36c/d); a 0.8-1.2 s breather before the payoff (36e). The docked clip still never stops: demote-to-backdrop applies to illustrations and tiles, not to the clip.
- Voice-over scenes: one new visual or text every 1.5-2 s, one key word lit; source reveal, comment-reply card, literal-metaphor icons, list-word scatter and key-term glow (37a-e) each replace ONE clay tile or panel at a time; one illustration style per video (37f); `**`/mosaic masking only when he agrees (37g).
- Owner OK 2026-11-17: the hopping logo (36f) is allowed; blank-face characters as in the references are fine, and a character may be dressed/shaped like a reference one on request (fresh drawing, blank face, per montage rule 5 and item 30). The logo is the NEW five-icon logo stored in the montage skill (hash there).

- Owner 2026-11-19: real people MAY appear (photos or footage of real men he supplies or approves, historical or public figures), shown respectfully and undistorted, per montage rule 2; never a prophet, companion or angel; women only per montage rule 3 (owner 2026-12-05: full covering hijab or completely blurred, only when needed); faceless drawn characters stay allowed.

### Live sketch thread (owner 2026-11-19)
Same as montage item 41: the drawing is made live directly on the video (no side panel unless he asks): study the frame, fit the strokes to the real objects, draw them as a glow thread ending in labels. One thread per scene; line colour from the palette.

### Materials (owner 2026-11-19)
Anything I need downloaded (images, footage, manuscripts, maps, sounds) I ask him for with exact search words and its purpose; he downloads and sends it. I may look at web images only to study and redraw a shape myself.

### Character cutout (owner 2026-11-19, approved)
Same as montage item 39: the character is cut out with a paper outline, and text, shapes or the live drawing sit behind, beside or around him, overlapping him.

### Approved style v3 (owner 2026-11-19)
Use montage "APPROVED STYLE v3" (items 36-40) as the default look of every explainer: kinetic text only on key phrases, motion-graphic style, sketch, map, stat cards, video shrinking to a PiP, dim-and-light key term, pixel/smoke dissolve, paper-cutout cards dropping in, 2.5 s scenes with a changing composition, slab wipe that loops. Heroes: blank-face drawn characters, or real people per montage rule 2.

## One continuous world (owner 2026-11-24; see `zad-video-montage` item 43)
For an explainer told as a journey (past > now > next, or a step-by-step path) put the steps on ONE horizontal strip and pan the camera between them with layered parallax, a path line with lit nodes and a location pin, instead of cutting. Colours come from the design he gives (else the active palette); the docked card, if used, rides on the strip at depth 1.0. Every other rule of this skill still applies.

## شرح 3D درون (owner 2026-11-27; see `zad-video-montage` item 45)
On `شرح 3D` or `شرح درون`: a 3D scene with a drone-like camera that starts high, descends and goes inside, with Arabic name tags pinned to objects, each timed to its shot. No docked card needed. Method, demo limits and later additions are in item 45.
His reminder: when he says he subscribed to Claude, remind him to upgrade ALL his skills for the new plan and the connectors he adds (details in item 45).

## Pre-delivery gate and creative freedom (owner's rules 2026-11-12/13)
SOURCE LINE FONT (owner 2026-12-04, always): plain Tajawal Regular with a 0.6 px same-colour stroke, 34 px on 1080x1920, grey-sand #BDB9AC, soft dark shadow, centred, no pill or box, soft dark bottom gradient behind, thin knob-less brass progress hairline under it.

TECHNIQUE LIBRARY, 3D and KINETIC TEXT (owner 2026-12-05): use montage rules 3b and 3c (word-by-word timing, tilt and layout following the picture, camera pan and zoom per word, dimming and focus, colour and glow changes, exits) whenever they serve his idea; reference colours give roles only, shades fit our set; ask him for any images, comments or sources that help. Women only per montage rule 3.

Always consider hook, retention and ending, and invent new fitting ideas per video; do not be bound by the usual. Put the source line (`المصدر: ...`) on the video as in the montage skill (low, knob-less hairline, lower-third only once or twice); ask only for the source/title when missing. Before sending ANY clip run the montage skill's PRE-DELIVERY GATE (measured checks, visual checklist, algorithm notes, scorecard with a plain verdict on spread potential) and report it in 3-5 lines. Outros follow montage OUTRO v6 principles (one morphing object, spring easing, light, a single appearance of any text, calm speaker frames, a light-orb pointer, very quiet synthesized sound design).

## Quality over size (OWNER 2026-11-20; same rule as `zad-video-montage` rule 00)
Render 1080x1920 (deviceScaleFactor 1.5). If the clip is too big for the 30 MiB send limit at high quality, do NOT compress one file harder: cut it into 2 (or 3) parts at a natural frame, deliver them in order as `<name>_A.mp4`, `<name>_B.mp4` for him to join, and say where the cut is. Per part: two-pass x264 `-preset slow -g 30` at about 3.8 Mbps (about 27 MB per 55 s), encoded from the frame sequence (`-start_number`, `-frames:v`); audio normalised once for the whole clip, then cut with `-ss/-t`, AAC 192k. A single file only when it fits under 30 MiB at CRF 17-18 or better.

## Character cutout on real footage (OWNER 2026-11-20; see `zad-video-montage` item 42)
Cut the WHOLE person, never the head alone; default look is inside the card (background fades dark, speaker stays in place, big gold text behind him). He likes the card sliding away and back and the speaker being moved left/right/anywhere and returned to the card; text may sit on either side. If a clean cut is not possible, do not cut. Compact list style: gold pill, slim rows with ringed numerals, current row outlined in gold, others dimmed. No glowing ring around the head. Text behind the cutout is two-tone (small line light, big accent line gold). Check the mask at the window's last frames and at arm/hand moves (sloped shoulder line, no sconce remnant, cutout fades out together with the dark overlay). Re-render only the changed frame ranges.

## Text hierarchy (OWNER 2026-11-25; see `zad-video-montage` item 44)
Big two-tone kinetic text only for the few key phrases; all other speech is a calm caption pill under the card (Tajawal Bold 34, ink glass, 1-2 brass key words, 0.35 s fade only), merged so nothing flips faster than about 1.2 s. The title card closes before a hadith card opens. Use his transcript and tashkeel exactly; leave bare any word he says to leave bare.

## موشن الملصقات (owner saved 2026-12-04; see `zad-video-montage` item 46)
On `موشن الملصقات`: full-screen sticker motion without a docked card (tilted word-by-word entry, thought clouds, red warning scene, ink bloom, orbiting objects, circle/pixel/arrow wipes). Colours: ليل البحر as base plus expressive colours I choose when needed, never the reference's colours (owner 2026-12-04). EVERY TIME, before building, send him a numbered list of the stickers/images the clip needs and wait; his images first, I draw only what is missing.

## Paid plan toolkit and realism (owner 2026-12-06)
Follow the section of the same name in `zad-video-montage`. For explainers: offer real cut-out photos or textures in place of flat icons where they make the idea clearer, with one light direction, contact shadows, depth of field and motion blur; ElevenLabs word timestamps only as a draft he confirms; any generated sound effect needs his yes in that job and a sample first (overrides the older 'I may add effects' line below).

## Sound
OWNER'S SOUND RULE (owner 2026-12-08, same as the montage skill's SOUND EFFECTS rule): no music ever; quiet effects only, chosen by what THIS explainer needs at each moment (card moves, slab wipes, outro steps, a key word, a tap), not from a fixed list. Steps: (1) list the moments a sound would serve; (2) search the earshot catalogue (`earshot sounds --search "<words>"`; domains motion, ui, game, ambience; never the music domain, no orchestral or instrument hits, no tonal melodies); (3) if nothing fits, search free licensed sources (CC0 or equivalent) and report candidates, never downloading without his yes in chat; (4) mix each effect at peak -22 dBFS; (5) show him a sample per effect before the full render. His files come first if he supplies any. Standing guards from his 2026-11-13 feedback still hold: nothing childish, no chimes or bells that play a melody, not too many (audit: at most 15 events/min, 1.0 s apart), nothing disconnected from the motion. Background audio: fade in 1.5 s, out 3 s, offset as given; master once (loudnorm I=-14, TP=-1.5, LRA=11).

## Process
1. Task list; one sentence up front; short progress messages (73-85 s renders in ~5-6 min, poll under 2 min).
2. Build the segment list; render test frames (centre moments, both docked sides, one text per palette, closing panel, intro) and LOOK.
3. Full render in background in 10 s chunks (2 workers; never `pkill -f` a pattern matching your own shell; never pipe the build into `head`); contact sheet, ffprobe, SendUserFile.
4. Report what is measured vs estimated, wording changed, effects added; offer to tone down any.

## Gates and deliverables (plus the montage quality gates)
- Frame 0 = hook and cover (intro v2, strongest claim or the owner's title visible at t=0); first text = the promise; block counter `٠١ / ٠٣` + segmented bar (one segment per block, y~1170); something changes every 3-4 s; payoff in the last block; outro loops into frame 0; audio from 0.3 s. Creative freedom (his rule 2026-11-12): beyond this checklist, invent 1-3 fresh hook/retention/ending ideas that fit each new clip (inside the hard rules, each once) and list them in the delivery note. If the clip has a source, show `المصدر: ...` on the video in the montage rule 9c style (ask once only what the source is when not given).
- Motion board before the segment list; the docked card, glass panel, clay tile and blur swap are the core language, so at most 2 accents (keyword effects, closing panel, special effects).
- Safe areas: the right-docked panel at x280-696 crosses the like/comment zone (x>633, y733-1167); tell the owner once and offer a narrower panel (right edge <=628) where the card is on the left; never change the layout silently.
- Supplied clips: run the montage dropped-frame/HDR checks first. Website explainer: capture real screens with `27_web_capture.js` (look for living beings first); optional real 3D device `31_device3d.js`.
- Deliver with the mp4: .srt from the texts (measured vs estimated), .txt with the polished texts, a caption (hook line, source credit, 1-2 sentences, 3-5 hashtags, series format of montage rule 9a). No posting.

## Pitfalls
`background-clip:text` gradient on each child span, not on a parent with transformed children; ﷺ in its own AmiriQuran span; accent-word matching strips quotes/punctuation; JPEG screenshots of 3D are fine; keep key content in y 110-1180; app icon PNG = crop, trim rim, rounded-square alpha mask (~27%), look at it; a tile wall goes in its own layer below the card and panel.

## ZAD LOGO INTRO (stored 2026-12-08, only on request)
An approved Zad logo intro exists: `Desktop/Zad/تدريب مونتاج/لوقو/انترو_زاد_v5.mp4`. Full details are in the zad-video-montage skill. Never add it on your own; use it only when the owner asks for the intro.
