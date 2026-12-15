// إعدادات الصوت في إمساكية رمضان — الملف ده الوحيد اللي محتاج تعديل لتغيير الروابط.
// 1) juz: ٣٠ رابط، رابط لكل جزء كامل في ملف واحد متصل (ترتيب الأجزاء من ١ إلى ٣٠).
//    المصدر الحالي: أرشيف الإنترنت (archive.org) — الشيخ محمود علي البنا، مرتل، ٣٠ جزءًا.
//    لو تامر رفع ملفاته: بدّل الروابط هنا بنفس الترتيب.
// 2) khawater: الخواطر الصوتية للشيخ الشعراوي، بالترتيب: الأولى تظهر يوم ٢ رمضان، والثانية يوم ٤، وهكذا (الأيام الزوجية).
//    كل عنصر: t = العنوان، u = رابط الملف، sample:true = خاطرة تجريبية (تظهر عليها علامة «خاطرة تجريبية»).
//    لما تحط الخاطرة الأصلية: غيّر u والعنوان وشيل sample:true وتختفي العلامة تلقائيًا.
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
 khawater:[
  {t:'سورة الناس', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/034-AlNaas_up_by_muslem.mp3', sample:true},
  {t:'سورة المؤمنون', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/AlMu2menun01_up_by_muslem.mp3', sample:true},
  {t:'سورة الحشر', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/Al7ashr5_up_by_muslem.mp3', sample:true},
  {t:'سورة العاديات', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/010-Al3adeyat_up_by_muslem.mp3', sample:true},
  {t:'سورة الرحمن (١)', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/AlRa7man1_up_by_muslem.mp3', sample:true},
  {t:'سورة النبأ', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/AlNaba22_up_by_muslem.mp3', sample:true},
  {t:'سورة الرحمن (٢)', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/AlRa7man5_up_by_muslem.mp3', sample:true},
  {t:'سورة الكافرون', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/026-AlKaferun_up_by_muslem.mp3', sample:true},
  {t:'سورة النجم', u:'https://archive.org/download/Khwater_Al-Sharawy_Fi_Tafsir_up-by-muslem/AlNajm1_up_by_muslem.mp3', sample:true}
 ]
};
