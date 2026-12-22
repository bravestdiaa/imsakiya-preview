// إعدادات الصوت في إمساكية رمضان — الملف ده الوحيد اللي محتاج تعديل لتغيير الروابط.
// 1) juz: ٣٠ رابط، رابط لكل جزء كامل في ملف واحد متصل (ترتيب الأجزاء من ١ إلى ٣٠).
//    المصدر الحالي: أرشيف الإنترنت (archive.org) — الشيخ محمود علي البنا، مرتل، ٣٠ جزءًا.
//    لو تامر رفع ملفاته: بدّل الروابط هنا بنفس الترتيب.
// 2) khawater: خواطر مرئية أو صوتية اختيارية لأي يوم من أيام رمضان (من ١ إلى ٣٠). — v17
//    الأصل إن كل يوم بيعرض خاطرته النصية من ملف data/content.js (C.khawater)، والقائمة دي فاضية افتراضيًا.
//    لو حبيت تحط خاطرة مرئية أو صوتية (مثلًا للشيخ الشعراوي) ليوم معيّن، ضيف سطر بالشكل ده:
//      {day:10, title:'عنوان الخاطرة', u:'https://www.youtube.com/watch?v=XXXXXXXXXXX', type:'video'},
//    - day: رقم اليوم في رمضان من ١ إلى ٣٠ (اليوم ده بس اللي هيعرض الفيديو/الصوت بدل الخاطرة النصية).
//    - u: رابط يوتيوب (watch أو youtu.be أو shorts) أو رابط ملف MP4 أو رابط ملف MP3.
//    - type: اختياري، 'video' أو 'audio' (لو مش موجود التطبيق بيعرف النوع من الرابط لوحده).
//    - ينفع كمان تحط video بدل u: {day:17, title:'...', video:'https://example.com/khatera.mp4'}
//    مثال لو حبيت تضيف خاطرتين ليومين:
//      khawater:[
//       {day:2,  title:'خاطرة اليوم الثاني', u:'https://youtu.be/XXXXXXXXXXX'},
//       {day:10, title:'خاطرة نصر أكتوبر',  u:'https://example.com/khatera10.mp3', type:'audio'}
//      ],
//    ولو شلت السطر، اليوم هيرجع يعرض خاطرته النصية تلقائيًا. ولو الرابط فاضي اليوم هيعرض النصية برضه.
window.AUDIO={
 juzReciter:'الشيخ محمود علي البنا',
 khReciter:'الشيخ محمد متولي الشعراوي',
 juz:[
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/01.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/02.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/03.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/04.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/05.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/06.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/07.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/08.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/09.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/10.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/11.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/12.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/13.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/14.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/15.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/16.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/17.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/18.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/19.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/20.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/21.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/22.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/23.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/24.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/25.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/26.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/27.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/28.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/29.mp3',
  'https://archive.org/download/quran-mahmoud-ali-albanna-per-juz-no-sound-effects/30.mp3'
 ],
 khawater:[]
};

// ٣) eidSong: أغنية «أهلاً بالعيد» لصفاء أبو السعود اللي بتشتغل لما يتفتح بوكس الهدايا في شاشة تهنئة العيد.
//    المصدر الحالي: أرشيف الإنترنت (archive.org) — متحقق منه. لو تامر عايز يغيّرها: حط رابط ملف MP3 هنا، أو مسار ملف جوه التطبيق زي 'media/eid.mp3'.
//    لو الرابط فاضي ''، البوكس هيتفتح بالبالونات والنجوم من غير صوت.
window.AUDIO.eidSong='https://archive.org/download/20230317_20230317_1829/%D8%A7%D9%87%D9%84%D8%A7%20%D8%A8%D8%A7%D9%84%D8%B9%D9%8A%D8%AF.mp3';

// ٤) الخواطر المرئية: لو الخاطرة فيديو، حط في u رابط يوتيوب (أي شكل: watch أو youtu.be أو shorts) أو رابط ملف MP4،
//    والتطبيق هيعرف نوعها لوحده ويعرض مشغّل الفيديو. ولو حابب تحدد النوع بنفسك زوّد type:'video' أو type:'audio'.
//    مثال: {t:'عنوان الخاطرة', u:'https://www.youtube.com/watch?v=XXXXXXXXXXX'}
//    مثال: {t:'عنوان الخاطرة', u:'https://example.com/khatera.mp4'}
