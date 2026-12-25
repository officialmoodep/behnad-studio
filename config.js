/* اطلاعات مغازه: فقط همین فایل را عوض کنید */
const SHOP={
 name:"Behnad Studio",
 phone:"09120000000",     // نمونه؛ شمارهٔ واقعی را بنویسید
 instagram:"",            // آیدی پیج بدون @ (با پر کردنش، لمس قیمت دایرکت را باز می‌کند)
 address:"تهران، خیابان نمونه، پلاک ۱۲",
 open:10, close:21,   // ساعت باز و بسته شدن (۲۴ ساعته، به وقت تهران)
 closedDays:[],      // روزهای تعطیل: 0=یکشنبه ... 5=جمعه، 6=شنبه
 location:"35.6997,51.3380", // عرض و طول جغرافیایی
 hours:"هر روز ۱۰ صبح تا ۹ شب",
 services:["اصلاح مو","اصلاح ریش","مو و ریش","گریم داماد"],
 models:[ // برای هر مدل عکس (poster) یا ویدئو (video) در پوشهٔ videos بگذارید؛ بدون عکس «به‌زودی» نشان داده می‌شود
  {name:"فید با خط فرق و فرم ریش",video:"videos/model-1.mp4",poster:"videos/model-1.jpg"},
  {name:"کلاسیک"},
  {name:"داماد"}],
 beforeAfter:{before:"images/before.jpg",after:"images/after.jpg",note:"تصویر نمونه"}, // دو عکس هم‌اندازه از یک زاویه
 products:[
  {name:"ماشین اصلاح",image:"images/clipper.webp",about:"بدنهٔ فلزی با تیغهٔ مناسب فید و خط‌گیری"},
  {name:"قیچی آرایشگری",image:"images/scissors.webp",about:"تیغهٔ بلند و تیز برای فرم دادن به مو"},
  {name:"تیغ دسته‌چوبی",image:"images/razor.webp",about:"برای خط ریش دقیق و اصلاح کلاسیک"},
  {name:"شانه دستی",image:"images/comb.webp",about:"دو نوع دندانه برای موی پرپشت و ظریف"},
  {name:"فرچه اصلاح",image:"images/brush.webp",about:"موی نرم و دستهٔ چوبی برای کف یک‌دست"}]
};
