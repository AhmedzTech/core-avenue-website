/* Core Avenue — instant cost & time estimator (Services page). Prices are placeholders until Core Avenue confirms them. */
(function(){
"use strict";
function t(en, ar){ return Site.lang === "ar" ? ar : en; }
var EST = {
 translation:{ fields:[
   {k:"doc",type:"seg",l:["Document type","نوع المستند"],o:[["cert","Certificate","شهادة"],["contract","Contract / legal","عقد / قانوني"],["court","Court / commercial","محكمة / تجاري"]]},
   {k:"pages",type:"num",l:["Number of pages","عدد الصفحات"],min:1,max:200,def:2},
   {k:"pair",type:"seg",l:["Languages","اللغات"],o:[["aren","Arabic ↔ English","عربي ↔ إنجليزي"],["other","Other language","لغة أخرى"]]},
   {k:"speed",type:"seg",l:["Turnaround","مدة التسليم"],o:[["std","Standard","عادي"],["exp","Express","سريع"],["same","Same day","في نفس اليوم"]]}],
  calc:function(v){
    var per={cert:120,contract:180,court:220}[v.doc]; var m=v.pair==="other"?1.4:1; var s={std:1,exp:1.5,same:2}[v.speed];
    var base=per*v.pages*m*s; var d={std:Math.max(1,Math.ceil(v.pages/10))+1,exp:Math.max(1,Math.ceil(v.pages/15)),same:0}[v.speed];
    return {lo:base,hi:base*1.12,days:d,
      steps:[[["Document review and quote","مراجعة المستند وعرض السعر"],"0.5"],[["Sworn translation","الترجمة المحلَّفة"],String(Math.max(0.5,d-0.5))],[["Stamp, sign and quality check","الختم والتوقيع والتدقيق"],"0.5"],[["Delivery: digital and original","التسليم رقمياً ونسخة أصلية"],"—"]],
      docs:[["Clear scan or original of each page","نسخة واضحة أو الأصل لكل صفحة"],["Spelling of names as in passport","كتابة الأسماء كما في جواز السفر"],["Where the translation will be submitted","الجهة التي ستقدَّم لها الترجمة"]]};
  }},
 attestation:{ fields:[
   {k:"doc",type:"seg",l:["Document","المستند"],o:[["edu","Degree / educational","شهادة دراسية"],["pers","Birth / marriage","ميلاد / زواج"],["com","Commercial","تجاري"]]},
   {k:"origin",type:"sel",l:["Issued in","بلد الإصدار"],o:[["uae","UAE","الإمارات"],["eg","Egypt","مصر"],["in","India","الهند"],["pk","Pakistan","باكستان"],["ph","Philippines","الفلبين"],["uk","United Kingdom","المملكة المتحدة"],["us","United States","الولايات المتحدة"],["oth","Other country","دولة أخرى"]]},
   {k:"count",type:"num",l:["Number of documents","عدد المستندات"],min:1,max:30,def:1},
   {k:"tr",type:"seg",l:["Add Arabic translation?","إضافة ترجمة عربية؟"],o:[["yes","Yes","نعم"],["no","No","لا"]]}],
  calc:function(v){
    var abroad=v.origin!=="uae"; var per={edu:abroad?950:350,pers:abroad?800:300,com:abroad?1400:550}[v.doc];
    if(abroad && (v.origin==="uk"||v.origin==="us")) per*=1.35; if(v.origin==="oth") per*=1.2;
    var base=per*v.count + (v.tr==="yes"?150*v.count:0);
    var steps = abroad ? [
      [["Notarisation in country of issue","التوثيق في بلد الإصدار"],"2–4"],[["Foreign ministry of country of issue","خارجية بلد الإصدار"],"2–5"],
      [["UAE embassy in that country","سفارة الإمارات في ذلك البلد"],"3–6"],[["UAE Ministry of Foreign Affairs","وزارة الخارجية الإماراتية"],"1–2"]]
      : [[["Verification with issuing authority","التحقق لدى الجهة المصدِرة"],"1"],[["UAE Ministry of Foreign Affairs","وزارة الخارجية الإماراتية"],"1–2"]];
    if(v.tr==="yes") steps.push([["Sworn Arabic translation","ترجمة عربية محلَّفة"],"1"]);
    var lo=abroad?8:2, hi=abroad?17:3; if(v.tr==="yes"){lo++;hi++;}
    return {lo:base,hi:base*1.15,days:lo+"–"+hi,steps:steps,
      docs:[["Original document","المستند الأصلي"],["Passport copy of the document holder","نسخة جواز سفر صاحب المستند"]].concat(v.doc==="edu"?[[["Transcript / mark sheet","كشف الدرجات"]][0]]:[]).concat(abroad?[[["Authorisation letter for our agent abroad","تفويض لوكيلنا في الخارج"]][0]]:[])};
  }},
 pro:{ fields:[
   {k:"svc",type:"sel",l:["Service","الخدمة"],o:[["emp","Employment visa (new)","تأشيرة عمل (جديدة)"],["fam","Family residence visa","إقامة عائلية"],["gold","Golden Visa","الإقامة الذهبية"],["eid","Emirates ID renewal","تجديد الهوية الإماراتية"],["ren","Residence renewal","تجديد الإقامة"]]},
   {k:"persons",type:"num",l:["Number of people","عدد الأشخاص"],min:1,max:20,def:1},
   {k:"inside",type:"seg",l:["Applicant is currently","مقدم الطلب حالياً"],o:[["in","Inside the UAE","داخل الإمارات"],["out","Outside the UAE","خارج الإمارات"]]}],
  calc:function(v){
    var c={emp:[1200,12,18],fam:[900,7,12],gold:[1800,10,20],eid:[250,3,5],ren:[700,5,8]}[v.svc];
    var base=c[0]*v.persons*(v.inside==="out"&&v.svc!=="eid"?1.1:1);
    var S={
      emp:[[["Work permit and entry permit","تصريح العمل وتصريح الدخول"],"3–5"],[["Status change or entry","تعديل الوضع أو الدخول"],"1–2"],[["Medical fitness test","الفحص الطبي"],"1–2"],[["Emirates ID biometrics","بصمات الهوية الإماراتية"],"1"],[["Residence stamping / e-visa","إصدار الإقامة الإلكترونية"],"2–4"]],
      fam:[[["Sponsor eligibility check","التحقق من أهلية الكفيل"],"1"],[["Entry permit","تصريح الدخول"],"2–3"],[["Medical and Emirates ID","الفحص الطبي والهوية"],"2–3"],[["Residence issuance","إصدار الإقامة"],"2–4"]],
      gold:[[["Eligibility assessment","تقييم الأهلية"],"1–2"],[["Supporting documents and attestation","المستندات الداعمة والتصديق"],"3–8"],[["Application and approval","التقديم والموافقة"],"4–7"],[["Medical, Emirates ID and issuance","الفحص الطبي والهوية والإصدار"],"2–3"]],
      eid:[[["Application typing and submission","طباعة الطلب وتقديمه"],"1"],[["Biometrics (if required)","البصمات (إن لزم)"],"1"],[["Card printing and delivery","طباعة البطاقة وتوصيلها"],"1–3"]],
      ren:[[["Renewal application","طلب التجديد"],"1"],[["Medical test","الفحص الطبي"],"1–2"],[["Emirates ID and issuance","الهوية والإصدار"],"3–5"]]
    }[v.svc];
    var D={
      emp:[["Passport (6+ months validity)","جواز سفر ساري 6 أشهر على الأقل"],["Passport photo, white background","صورة شخصية بخلفية بيضاء"],["Attested degree (if required for the role)","الشهادة المصدقة (إن تطلبت الوظيفة)"],["Signed offer letter","عرض العمل الموقَّع"]],
      fam:[["Sponsor's passport, visa and Emirates ID","جواز وإقامة وهوية الكفيل"],["Attested marriage / birth certificates","عقد الزواج / شهادات الميلاد المصدقة"],["Tenancy contract (Ejari / Tawtheeq)","عقد الإيجار (إيجاري / توثيق)"],["Salary certificate","شهادة الراتب"]],
      gold:[["Passport and photo","جواز السفر والصورة"],["Proof for your category (property, salary, licence, talent)","إثبات الفئة (عقار، راتب، رخصة، موهبة)"],["Attested degree (for professionals)","الشهادة المصدقة (للمهنيين)"],["Health insurance","التأمين الصحي"]],
      eid:[["Current Emirates ID","الهوية الحالية"],["Passport with valid residence","جواز السفر مع إقامة سارية"],["Photo","صورة شخصية"]],
      ren:[["Passport and current visa","جواز السفر والإقامة الحالية"],["Emirates ID","الهوية الإماراتية"],["Health insurance","التأمين الصحي"],["Tenancy contract","عقد الإيجار"]]
    }[v.svc];
    return {lo:base,hi:base*1.2,days:c[1]+"–"+c[2],steps:S,docs:D,gov:true};
  }},
 company:{ fields:[
   {k:"jur",type:"seg",l:["Jurisdiction","نوع الترخيص"],o:[["fz","Free zone","منطقة حرة"],["ml","Mainland","البر الرئيسي"]]},
   {k:"act",type:"sel",l:["Activity type","نوع النشاط"],o:[["com","Commercial / trading","تجاري"],["pro","Professional / consulting","مهني / استشاري"],["ind","Industrial","صناعي"]]},
   {k:"visas",type:"num",l:["Visas needed","عدد التأشيرات المطلوبة"],min:0,max:20,def:2},
   {k:"office",type:"seg",l:["Office","المكتب"],o:[["flexi","Flexi desk","مكتب مرن"],["office","Private office","مكتب خاص"]]}],
  calc:function(v){
    var base=(v.jur==="fz"?2500:3500)+({com:0,pro:-300,ind:1500}[v.act])+v.visas*900+(v.office==="office"?1500:0);
    var S=[[["Activity and trade name approval","اعتماد النشاط والاسم التجاري"],"1–2"],[["Initial approval","الموافقة المبدئية"],"1–3"],[["Office / Ejari","المكتب / إيجاري"],"1–3"],[["Licence issuance","إصدار الرخصة"],"2–5"],[["Establishment card and visas","بطاقة المنشأة والتأشيرات"],v.visas?"5–10":"1–2"]];
    var lo=v.jur==="fz"?4:7, hi=v.jur==="fz"?10:14; if(v.visas){lo+=5;hi+=8;}
    return {lo:base,hi:base*1.2,days:lo+"–"+hi,steps:S,gov:true,
      docs:[["Passport copies of all shareholders","نسخ جوازات جميع الشركاء"],["Passport photos","صور شخصية"],["Proposed trade names (3 options)","ثلاثة أسماء تجارية مقترحة"],["Business plan or activity description","خطة العمل أو وصف النشاط"]].concat(v.jur==="ml"?[[["Local service agent details (if required)","بيانات وكيل الخدمات المحلي (إن لزم)"]][0]]:[])};
  }}
};
var TABS=[["translation","Translation","الترجمة"],["attestation","Attestation","التصديق"],["pro","PRO & visas","التأشيرات"],["company","Company setup","تأسيس شركة"]];
var cur="translation", vals={}, last=null;
function defaults(id){ var o={}; EST[id].fields.forEach(function(f){ o[f.k]= f.type==="num"? f.def : f.o[0][0]; }); return o; }
Object.keys(EST).forEach(function(k){ vals[k]=defaults(k); });
function $(id){ return document.getElementById(id); }
function money(n){ return (Math.round(n/10)*10).toLocaleString("en-US"); }
function renderTabs(){
  $("tabs").innerHTML = TABS.map(function(x){ return '<button type="button" role="tab" aria-selected="'+(x[0]===cur)+'" data-tab="'+x[0]+'">'+t(x[1],x[2])+'</button>'; }).join("");
}
function renderFields(){
  var v=vals[cur];
  $("fields").innerHTML = EST[cur].fields.map(function(f){
    var id="f-"+cur+"-"+f.k, lab=t(f.l[0],f.l[1]);
    if(f.type==="seg") return '<div class="field" role="radiogroup" aria-label="'+lab+'"><span class="flabel">'+lab+'</span><div class="seg">'+f.o.map(function(o){
      return '<label><input type="radio" name="'+id+'" value="'+o[0]+'" data-k="'+f.k+'"'+(v[f.k]===o[0]?" checked":"")+'><span>'+t(o[1],o[2])+'</span></label>';}).join("")+'</div></div>';
    if(f.type==="sel") return '<div class="field"><label for="'+id+'">'+lab+'</label><select id="'+id+'" data-k="'+f.k+'">'+f.o.map(function(o){
      return '<option value="'+o[0]+'"'+(v[f.k]===o[0]?" selected":"")+'>'+t(o[1],o[2])+'</option>';}).join("")+'</select></div>';
    return '<div class="field"><label for="'+id+'">'+lab+'</label><div class="stepper"><button type="button" data-step="-1" data-k="'+f.k+'" aria-label="-">−</button><input id="'+id+'" type="number" inputmode="numeric" min="'+f.min+'" max="'+f.max+'" value="'+v[f.k]+'" data-k="'+f.k+'"><button type="button" data-step="1" data-k="'+f.k+'" aria-label="+">+</button></div></div>';
  }).join("");
}
function summary(){
  var r=last, lines=[t("Core Avenue estimate","تقدير كور أفينيو")+": "+t(TABS.filter(function(x){return x[0]===cur;})[0][1], TABS.filter(function(x){return x[0]===cur;})[0][2])];
  EST[cur].fields.forEach(function(f){ var v=vals[cur][f.k], txt=v; if(f.o){ var o=f.o.filter(function(x){return x[0]===v;})[0]; txt=t(o[1],o[2]); } lines.push("- "+t(f.l[0],f.l[1])+": "+txt); });
  lines.push("AED "+money(r.lo)+" – "+money(r.hi)+" · "+(r.days===0?t("same day","نفس اليوم"):r.days+" "+t("working days","أيام عمل")));
  return lines.join("\n");
}
function compute(){
  var r=EST[cur].calc(vals[cur]); last=r;
  $("price").innerHTML='AED '+money(r.lo)+' – '+money(r.hi)+'<small>'+(r.gov?t("Service fee. Government fees added at cost.","رسوم الخدمة. تضاف الرسوم الحكومية بقيمتها الفعلية."):t("Includes stamps and delivery.","يشمل الأختام والتوصيل."))+'</small>';
  $("days").textContent = r.days===0 ? t("Today","اليوم") : r.days;
  $("daysL").textContent = t("working days","أيام عمل");
  $("nsteps").textContent = r.steps.length; $("stepsL").textContent = t("steps we handle","خطوات نتولاها");
  $("stepsH").textContent = t("The steps","الخطوات"); $("docsH").textContent = t("What to prepare","ما تحتاج إلى تجهيزه");
  $("steps").innerHTML = r.steps.map(function(s){ return '<li><span>'+t(s[0][0],s[0][1])+'</span><span class="t">'+(s[1]==="—"?"":s[1]+" "+t("d","ي"))+'</span></li>'; }).join("");
  $("docs").innerHTML = r.docs.map(function(d){ return '<li>'+t(d[0],d[1])+'</li>'; }).join("");
  $("waBtn").textContent = t("Send on WhatsApp","أرسل عبر واتساب");
  $("waBtn").href = "https://wa.me/"+Site.WA+"?text="+encodeURIComponent(summary());
  $("fine").textContent = t("Placeholder prices for this draft. Final quote confirmed in writing.","أسعار مؤقتة لهذه المسودة. يُؤكَّد السعر النهائي كتابياً.");
}
function render(){ renderTabs(); renderFields(); compute(); }
document.addEventListener("click", function(e){
  var g=e.target.closest("[data-est]"); if(g){ cur=g.getAttribute("data-est"); render(); return; }
  var tb=e.target.closest("[data-tab]"); if(tb){ cur=tb.getAttribute("data-tab"); render(); return; }
  var st=e.target.closest("[data-step]");
  if(st){ var k=st.getAttribute("data-k"), f=EST[cur].fields.filter(function(x){return x.k===k;})[0];
    vals[cur][k]=Math.min(f.max,Math.max(f.min,vals[cur][k]+Number(st.getAttribute("data-step"))));
    $("f-"+cur+"-"+k).value=vals[cur][k]; compute(); }
});
document.addEventListener("DOMContentLoaded", function(){
  $("fields").addEventListener("change", function(e){
    var k=e.target.getAttribute("data-k"); if(!k) return;
    if(e.target.type==="number"){ var f=EST[cur].fields.filter(function(x){return x.k===k;})[0]; var n=parseInt(e.target.value,10); if(isNaN(n)) n=f.def; n=Math.min(f.max,Math.max(f.min,n)); e.target.value=n; vals[cur][k]=n; }
    else vals[cur][k]=e.target.value;
    compute();
  });
  Site.onLang(render); render();
});
})();
