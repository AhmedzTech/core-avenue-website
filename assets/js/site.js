/* Core Avenue — shared header/footer, language switch and Market Insights rendering. */
(function(){
"use strict";
var WA = "971000000000"; // placeholder until Core Avenue confirms the number
var PAGES = [
  ["index.html","nav.home","Home"],["about.html","nav.about","About us"],["services.html","nav.services","Services"],
  ["insights.html","nav.insights","Market Insights"],["contact.html","nav.contact","Contact"]
];
var AR = {
 "nav.home":"الرئيسية","nav.about":"من نحن","nav.services":"الخدمات","nav.insights":"رؤى السوق","nav.contact":"تواصل معنا",
 "cta.quote":"اطلب عرض سعر","cta.wa":"واتساب","cta.services":"خدماتنا","cta.insights":"كل الرؤى","cta.contact":"تواصل معنا",
 "svc.tr":"الترجمة القانونية","svc.at":"التوثيق والتصديق","svc.pro":"الخدمات الحكومية والتأشيرات","svc.co":"تأسيس الشركات",
 "svc.tr.d":"ترجمة معتمدة للعقود والشهادات ومستندات المحاكم.","svc.at.d":"كاتب العدل، وزارة الخارجية، وتصديق السفارات.",
 "svc.pro.d":"تأشيرات العمل والعائلة والإقامة الذهبية والهوية.","svc.co.d":"رخص البر الرئيسي والمناطق الحرة وتجديدها.",
 "more":"اعرف المزيد ←","bar.tag":"موجز السوق","bar.more":"كل الرؤى ←",
 "ft.about":"تأسيس شركات، خدمات حكومية وتأشيرات، تصديق وترجمة قانونية في الإمارات.","ft.pages":"الصفحات","ft.contact":"تواصل",
 "ft.copy":"© 2026 كور أفينيو. رقم الرخصة التجارية للتأكيد.","ft.phone":"الهاتف للتأكيد","ft.email":"البريد للتأكيد","ft.addr":"العنوان للتأكيد، الإمارات",
 "upd":"آخر تحديث","src":"المصدر","why":"لماذا يهمك:","read":"اقرأ الخبر ←","details":"التفاصيل ←","all":"الكل",
 /* home */
 "hs.h":"تأسيس وتوظيف وتوثيق في الإمارات","hs.p":"فريق واحد خبير لرخصتك وتأشيراتك ومستنداتك، حتى لا يضيع شيء بين المكاتب.","hs.all":"كل الخدمات ←","hs.details":"التفاصيل ←","hs.core":"خدمة أساسية",
 "hs.days":"أيام عمل","hs.day":"يوم عمل",
 "hs.co.p":"بر رئيسي أو منطقة حرة: نختار معك الرخصة المناسبة ونتولى كل الموافقات.","hs.co.1":"رخص البر الرئيسي والمناطق الحرة","hs.co.2":"اعتماد الاسم التجاري والنشاط","hs.co.3":"تأشيرات المستثمرين والشركاء","hs.co.cta":"أسس شركتك",
 "hs.pro.p":"التأشيرات والهوية الإماراتية والمعاملات الحكومية، نقدمها ونتابعها حتى الإصدار.","hs.pro.1":"تأشيرات العمل والعائلة","hs.pro.2":"طلبات الإقامة الذهبية","hs.pro.3":"الهوية الإماراتية والتجديد","hs.pro.cta":"اطلب خدمة التأشيرات",
 "hs.at.p":"سلسلة التصديق كاملة، من كاتب العدل حتى وزارة الخارجية الإماراتية.","hs.at.1":"كاتب العدل: الوكالات والإقرارات","hs.at.2":"تصديق الخارجية والسفارات","hs.at.3":"مستندات محلية وأجنبية","hs.at.cta":"صدّق مستنداً",
 "hs.tr.p":"ترجمات يوقّعها مترجمون محلَّفون لدى وزارة العدل، مقبولة في كل الإمارات.","hs.tr.1":"العقود ومستندات المحاكم","hs.tr.2":"الشهادات والمؤهلات","hs.tr.3":"العربية والإنجليزية وأكثر من 30 لغة","hs.tr.cta":"ترجم مستنداً",
 "hs.pr1":"سعر ثابت مكتوب قبل البدء","hs.pr2":"الرسوم الحكومية بقيمتها الفعلية دون زيادة","hs.pr3":"مستشار واحد يتابع ملفك من البداية للنهاية","hs.pr4":"مترجمون محلَّفون لدى وزارة العدل",
 "h.eb":"تأسيس شركات · خدمات حكومية · تصديق · ترجمة","h.h":"طريقك المباشر إلى <em>الأعمال</em> في الإمارات.",
 "h.p":"فريق واحد لمستنداتك وتأشيراتك ورخصتك.",
 "h.fig.eb":"بالأرقام","h.fig.h":"سوق الإمارات اليوم","h.svc.eb":"خدماتنا",
 "h.ev.eb":"فعاليات قادمة","h.ev.h":"أين تلتقي بالسوق","h.cta.h":"جاهز للبدء؟","h.cta.p":"أرسل مستنداتك عبر واتساب واحصل على عرض سعر اليوم.",
 /* about */
 "a.eb":"من نحن","a.h":"فريق يعرف الطريق","a.p":"كور أفينيو تختصر المعاملات الحكومية في الإمارات للأفراد والشركات.",
 "a.who.h":"من نحن","a.who.p1":"نحن مكتب خدمات أعمال في الإمارات. نتولى الترجمة القانونية والتصديق والتأشيرات وتأسيس الشركات تحت سقف واحد.",
 "a.who.p2":"عملاؤنا موظفون وعائلات ومستثمرون وشركات. يأتون إلينا بهدف واحد: إنجاز المعاملة بشكل صحيح من المرة الأولى.",
 "a.val.h":"ما نلتزم به","a.v1.h":"الدقة","a.v1.p":"مترجمون محلَّفون ومراجعة كل مستند قبل التقديم.","a.v2.h":"الوضوح","a.v2.p":"سعر ومدة مكتوبان قبل البدء، والرسوم الحكومية في بند منفصل.","a.v3.h":"السرعة","a.v3.p":"استلام وتوصيل، ومتابعة عبر واتساب في كل خطوة.",
 "a.f1":"سنوات الخبرة (للتأكيد)","a.f2":"مستندات منجزة (للتأكيد)","a.f3":"خدمات أساسية","a.f4":"لغتان",
 /* services */
 "s.eb":"الخدمات","s.h":"ما نقدمه","s.p":"اختر الخدمة، واعرف ما تشمله والمدة المعتادة.",
 "s.tr.l":"ترجمات يوقّعها مترجمون محلَّفون لدى وزارة العدل، مقبولة لدى المحاكم والوزارات والمناطق الحرة.",
 "s.tr.1":"العقود وعقود التأسيس والوكالات","s.tr.2":"شهادات الميلاد والزواج والشهادات الدراسية","s.tr.3":"مستندات المحاكم والشرطة والتقارير الطبية","s.tr.4":"عربي ↔ إنجليزي وأكثر من 30 لغة",
 "s.tr.f1":"من يوم عمل واحد","s.tr.f2":"خدمة مستعجلة",
 "s.at.l":"نتولى سلسلة التصديق كاملة، داخل الدولة وخارجها.",
 "s.at.1":"كاتب العدل: الوكالات والإقرارات","s.at.2":"تصديق وزارة الخارجية الإماراتية","s.at.3":"تصديق السفارات وجهات بلد الإصدار","s.at.4":"المستندات الدراسية والشخصية والتجارية",
 "s.at.f1":"2–3 أيام للمستندات المحلية","s.at.f2":"8–17 يوماً للمستندات الأجنبية",
 "s.pro.l":"نطبع الطلبات ونقدمها ونتابعها مع الجهات الحكومية حتى الإصدار.",
 "s.pro.1":"تأشيرات العمل والإقامة العائلية","s.pro.2":"طلبات الإقامة الذهبية","s.pro.3":"الهوية الإماراتية والفحص الطبي والتجديد","s.pro.4":"معاملات العمل والهجرة والبلدية",
 "s.pro.f1":"متابعة عبر واتساب","s.pro.f2":"3–20 يوماً حسب الخدمة",
 "s.co.l":"من اختيار النشاط حتى استلام الرخصة والتأشيرات.",
 "s.co.1":"رخص البر الرئيسي والمناطق الحرة","s.co.2":"اختيار النشاط والاسم التجاري","s.co.3":"تأشيرات المستثمرين والشركاء","s.co.4":"تجديد الرخص وتعديلها",
 "s.co.f1":"4–10 أيام في المناطق الحرة","s.co.f2":"7–14 يوماً في البر الرئيسي",
 "s.est":"احسب التكلفة","s.est.eb":"حاسبة فورية","s.est.h":"اعرف التكلفة والمدة",
 /* insights */
 "i.eb":"رؤى السوق","i.h":"ما يحدث في سوق الإمارات","i.p":"أهم الأخبار الإيجابية من غلف نيوز وكونستركشن ويك وفوربس الشرق الأوسط، مع الأرقام والفعاليات القادمة.",
 "i.news.eb":"أهم الأخبار","i.news.h":"ما يعنيه لأعمالك","i.fig.eb":"أرقام رئيسية","i.fig.h":"الرخص والمناطق الحرة","i.ev.eb":"فعاليات قادمة","i.ev.h":"ثلاث فعاليات تستحق الحضور",
 "i.note":"نجمع هذه الصفحة من المصادر المذكورة ونراجعها قبل النشر. الأرقام من جهات رسمية.",
 /* contact */
 "c.eb":"تواصل معنا","c.h":"تحدث مع مستشار","c.p":"نرد على معظم الرسائل خلال ساعة في أوقات العمل.",
 "c.wa":"واتساب والهاتف","c.em":"البريد الإلكتروني","c.of":"المكتب","c.hr":"ساعات العمل","c.hrv":"الاثنين–الجمعة 9:00–18:00 · السبت 9:00–14:00 (للتأكيد)",
 "f.name":"الاسم الكامل","f.phone":"الجوال / واتساب","f.svc":"الخدمة","f.msg":"كيف يمكننا مساعدتك؟","f.send":"أرسل الطلب",
 "f.ok":"معاينة فقط: النموذج غير متصل بعد. في الموقع الفعلي يصل الطلب مباشرة إلى كور أفينيو."
};
var EN = {}, lang = "en", listeners = [];
try { lang = localStorage.getItem("ca-lang") || "en"; } catch(e){}
var q = location.search;
if (/[?&]lang=ar/.test(q)) lang = "ar"; else if (/[?&]lang=en/.test(q)) lang = "en";

function t(en, ar){ return lang === "ar" ? ar : en; }
function L(o){ return o == null ? "" : (typeof o === "string" ? o : (lang === "ar" ? (o.ar || o.en) : o.en)); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
var here = (location.pathname.split("/").pop() || "index.html");
if (here.indexOf(".html") < 0) here = "index.html";

function header(){
  var h = document.getElementById("site-header"); if (!h) return;
  h.className = "site-header";
  h.innerHTML = '<div class="wrap">' +
    '<a class="brand" href="index.html" aria-label="Core Avenue"><img src="assets/img/mark-white.png" alt="" width="45" height="38"><span>CORE AVENUE</span></a>' +
    '<nav class="nav" id="nav" aria-label="Main">' + PAGES.map(function(p){
      return '<a href="'+p[0]+'"'+(p[0]===here?' aria-current="page"':'')+' data-i18n="'+p[1]+'">'+p[2]+'</a>'; }).join("") + '</nav>' +
    '<div class="hdr-actions"><button class="lang-btn" id="langBtn" type="button"></button>' +
    '<a class="btn btn-primary btn-sm wa" href="contact.html" data-i18n="cta.quote">Get a quote</a>' +
    '<button class="menu-btn" id="menuBtn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="nav"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div>';
  document.getElementById("menuBtn").addEventListener("click", function(){
    var n = document.getElementById("nav"), open = n.classList.toggle("open"); this.setAttribute("aria-expanded", open);
  });
  document.getElementById("langBtn").addEventListener("click", function(){
    lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("ca-lang", lang); } catch(e){} apply();
  });
}
function footer(){
  var f = document.getElementById("site-footer"); if (!f) return;
  f.className = "site-footer";
  f.innerHTML = '<div class="wrap"><div class="foot">' +
    '<div><img class="logo" src="assets/img/logo-white.png" alt="Core Avenue" width="114" height="72"><p data-i18n="ft.about">Company setup, PRO & visas, attestation and legal translation in the UAE.</p></div>' +
    '<div><h4 data-i18n="ft.pages">Pages</h4><ul>' + PAGES.map(function(p){ return '<li><a href="'+p[0]+'" data-i18n="'+p[1]+'">'+p[2]+'</a></li>'; }).join("") + '</ul></div>' +
    '<div><h4 data-i18n="ft.contact">Contact</h4><ul><li data-i18n="ft.phone">Phone to confirm</li><li data-i18n="ft.email">Email to confirm</li><li data-i18n="ft.addr">Address to confirm, UAE</li></ul></div>' +
    '</div><p class="copy" data-i18n="ft.copy">© 2026 Core Avenue. Trade licence no. to confirm.</p></div>';
  var fab = document.createElement("a");
  fab.className = "fab"; fab.href = "https://wa.me/" + WA; fab.target = "_blank"; fab.rel = "noopener"; fab.setAttribute("aria-label","WhatsApp");
  fab.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.1z"/></svg>';
  document.body.appendChild(fab);
}
function apply(){
  var root = document.documentElement;
  root.lang = lang; root.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var k = el.getAttribute("data-i18n");
    if (!(k in EN)) EN[k] = el.innerHTML;
    el.innerHTML = lang === "ar" ? (AR[k] || EN[k]) : EN[k];
  });
  var b = document.getElementById("langBtn"); if (b) b.textContent = lang === "ar" ? "English" : "عربي";
  listeners.forEach(function(fn){ fn(); });
}

/* ---------- Market Insights ---------- */
var insights = null, insightsP = null;
function loadInsights(){
  if (!insightsP) insightsP = fetch("data/insights.json", {cache:"no-cache"}).then(function(r){ return r.json(); }).then(function(j){ insights = j; return j; });
  return insightsP;
}
var MONTHS = {en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], ar:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"]};
function fdate(s){
  if (!s) return "";
  var p = s.split("-"), m = MONTHS[lang][+p[1]-1];
  return p[2] ? (+p[2] + " " + m + " " + p[0]) : (m + " " + p[0]);
}
var SRC_AR = {"Gulf News":"غلف نيوز","Construction Week":"كونستركشن ويك","Forbes Middle East":"فوربس الشرق الأوسط","ADRA":"هيئة أبوظبي للتسجيل"};
function srcName(s){ return lang === "ar" ? (SRC_AR[s] || s) : s; }

var R = {
  ticker: function(el){
    var items = insights.ticker.map(function(x){ return '<span class="ticker-item">'+esc(L(x))+'<small>'+esc(srcName(x.source))+'</small></span>'; }).join("");
    el.innerHTML = '<div class="ticker-track">' + items + '<span aria-hidden="true" style="display:contents">' + items + '</span></div>';
  },
  figures: function(el, n){
    el.innerHTML = insights.figures.slice(0, n || 99).map(function(f){
      return '<div class="figure"><b>'+esc(f.value)+'</b><span>'+esc(L(f.label))+'</span><small>'+t("Source: ","المصدر: ")+'<a href="'+esc(f.url)+'" target="_blank" rel="noopener">'+esc(f.source)+'</a></small></div>';
    }).join("");
  },
  stories: function(el, filter){
    var list = insights.stories.filter(function(s){ return !filter || filter === "all" || s.source === filter; });
    el.innerHTML = list.map(function(s){
      return '<article class="story"><div class="meta"><span class="src">'+esc(srcName(s.source))+'</span><span>'+fdate(s.date)+'</span><span class="chip">'+esc(L(s.topic))+'</span></div>' +
        '<div><h3><a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(L(s.title))+'</a></h3><p class="why"><b>'+t("Why it matters:","لماذا يهمك:")+'</b> '+esc(L(s.why))+'</p></div></article>';
    }).join("");
  },
  events: function(el, n){
    el.innerHTML = insights.events.slice(0, n || 3).map(function(e){
      var d = e.start.split("-"), e2 = e.end && e.end !== e.start ? "–" + (+e.end.split("-")[2]) : "";
      return '<div class="event"><div class="date"><b>'+(+d[2])+e2+'</b><span>'+MONTHS[lang][+d[1]-1]+' '+d[0]+'</span></div>' +
        '<div><h3>'+esc(L(e.name))+'</h3><p>'+esc(L(e.about))+'</p><p class="where">'+esc(L(e.place))+'</p></div>' +
        '<a class="link" href="'+esc(e.url)+'" target="_blank" rel="noopener">'+t("Details →","التفاصيل ←")+'</a></div>';
    }).join("");
  },
  updated: function(el){ el.textContent = t("Updated ","آخر تحديث ") + fdate(insights.updated); }
};

window.Site = {
  get lang(){ return lang; }, t:t, L:L, esc:esc, WA:WA,
  onLang:function(fn){ listeners.push(fn); },
  insights:loadInsights, render:R
};
document.addEventListener("DOMContentLoaded", function(){ header(); footer(); apply(); });
})();
