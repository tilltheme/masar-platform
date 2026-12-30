const TODAY='2026-12-22';
const IC={
home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3 3 0 0 1 0 6M18 14c2 .7 3 2.8 3 6"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
route:'<circle cx="6" cy="5" r="2.2"/><circle cx="18" cy="19" r="2.2"/><path d="M8.2 5H15a3.5 3.5 0 0 1 0 7H9a3.5 3.5 0 0 0 0 7h6.8"/>',
send:'<path d="M21 3 10 14"/><path d="m21 3-7 18-4-7-7-4 18-7z"/>',
inbox:'<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
arrowL:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>',
chevD:'<path d="m6 9 6 6 6-6"/>',
chevL:'<path d="m15 6-6 6 6 6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
chart:'<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
net:'<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/>',
shield:'<path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
logout:'<path d="M9 4H5v16h4M14 8l4 4-4 4M18 12H8"/>',
building:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M10 21v-4h4v4"/>',
stetho:'<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M11 14v2a4 4 0 0 0 8 0v-2"/><circle cx="19" cy="12" r="2"/>',
sprout:'<path d="M12 21v-9"/><path d="M12 12C12 7 8 5 4 5c0 4 3 7 8 7z"/><path d="M12 14c0-4 3-6 7-6 0 4-3 6-7 6z"/>',
chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
kanban:'<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="10" rx="1.5"/><rect x="17" y="4" width="4" height="13" rx="1.5"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
activity:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
doccheck:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/><path d="m9 14 2 2 4-4"/>',
pin:'<path d="M12 21s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
refresh:'<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
heart:'<path d="M12 20s-8-4.6-8-10.2A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
download:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
swap:'<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
handoff:'<path d="M4 7h11l-3-3M20 17H9l3 3"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
heartbeat:'<path d="M3 12h4l2-5 4 10 2-5h6"/>',
};
const MASAR_LOGO='<svg viewBox="0 0 50 50" fill="none"><path d="M10 39V20a9 9 0 0 1 18 0v12a7 7 0 0 0 14 0V10" stroke="#77c4b4" stroke-width="5" stroke-linecap="round"/><circle cx="10" cy="40" r="4" fill="#fff"/><circle cx="42" cy="9" r="4" fill="#fff"/></svg>';

const ORGS=[
 {id:0,name:'عيادة تواصل',short:'تواصل',type:'عيادة',kind:'جهة مشاركة',desc:'التقييم وخدمات التواصل ودعم الأسرة',contact:'مسؤول خدمات العيادة',region:'الرياض',ico:'chat',status:true,resp:2,staff:3,email:'clinic@tawasul.demo'},
 {id:1,name:'مركز نمو للتأهيل',short:'نمو',type:'مركز تأهيل',kind:'جهة مشاركة',desc:'التأهيل وخدمات النطق والتواصل',contact:'مسؤولة استقبال الإحالات',region:'المنطقة الشرقية',ico:'sprout',status:true,resp:3,staff:4,email:'intake@numow.demo'},
 {id:2,name:'عيادة بداية للنمو',short:'بداية',type:'مركز تشخيص',kind:'جهة مشاركة',desc:'التقييم التشخيصي وتوصيات الخدمات',contact:'مسؤول السجلات',region:'مكة المكرمة',ico:'stetho',status:true,resp:2,staff:2,email:'records@bidaya.demo'},
 {id:3,name:'مركز خطوة للرعاية',short:'خطوة',type:'مركز رعاية نهارية',kind:'جهة مشاركة',desc:'الرعاية النهارية والانتقال بين الخدمات',contact:'منسقة الخدمات',region:'تبوك',ico:'sun',status:true,resp:5,staff:3,email:'care@khutwa.demo'},
];
const KIDS=[
 {id:'MS-024',name:'عمر أحمد',age:6,k:0,guardian:'ولي أمر عمر',region:'الرياض',need:'النطق والتواصل'},
 {id:'MS-025',name:'سارة خالد',age:5,k:1,guardian:'ولي أمر سارة',region:'تبوك',need:'التأهيل'},
 {id:'MS-026',name:'يوسف علي',age:7,k:2,guardian:'ولي أمر يوسف',region:'مكة المكرمة',need:'التقييم التشخيصي'},
 {id:'MS-027',name:'لينا محمد',age:4,k:1,guardian:'ولي أمر لينا',region:'الرياض',need:'النطق والتواصل'},
 {id:'MS-028',name:'ريم سعد',age:5,k:3,guardian:'ولي أمر ريم',region:'المنطقة الشرقية',need:'التأهيل'},
 {id:'MS-029',name:'فهد ناصر',age:8,k:0,guardian:'ولي أمر فهد',region:'تبوك',need:'دعم الاستقلالية اليومية'},
 {id:'MS-030',name:'نورة عبدالله',age:3,k:3,guardian:'ولي أمر نورة',region:'الرياض',need:'النطق والتواصل'},
 {id:'MS-031',name:'تركي فيصل',age:6,k:2,guardian:'ولي أمر تركي',region:'المنطقة الشرقية',need:'الرعاية النهارية'},
];
// status: live | wait | done | hold
const SVCS=[
 {id:'SV-101',child:'MS-024',org:2,title:'التقييم النمائي',status:'done',start:'2026-06-02',end:'2026-06-24',result:'توصيات موثّقة',summary:'اكتمل التقييم ووُثّقت توصيات الخدمات التالية مع الأسرة.'},
 {id:'SV-102',child:'MS-024',org:1,title:'التأهيل',status:'done',start:'2026-07-01',end:'2026-09-15',result:'فعالة',summary:'يوثّق الملخص زيادة الاستقلالية في المهارات التي تناولتها الخدمة خلال الفترة المحددة.',measures:[['الاستقلالية اليومية',45,51],['المشاركة في الأنشطة',48,58],['المهارات الحركية الدقيقة',50,56]]},
 {id:'SV-103',child:'MS-024',org:3,title:'الرعاية النهارية',status:'live',start:'2026-09-01',next:'تأكيد استمرار الخدمة للفترة القادمة',due:'2026-12-23',prog:70},
 {id:'SV-104',child:'MS-024',org:0,title:'النطق والتواصل',status:'live',start:'2026-10-12',next:'تحديث ملخص استمرارية الخدمة',due:'2026-12-25',prog:62,measures:[['التواصل الوظيفي',40,52],['فهم التعليمات',44,53],['طلبات التواصل التلقائية',38,49]],result:'تحسّن ملحوظ',summary:'يشير الملخص إلى تحسن استخدام الطفل لطلبات التواصل أثناء مواقف الخدمة.'},
 {id:'SV-105',child:'MS-024',org:1,title:'النطق والتواصل — المرحلة التالية',status:'wait',start:'2027-01-05',next:'تأكيد موعد بدء الخدمة',due:'2026-12-28'},
 {id:'SV-201',child:'MS-025',org:2,title:'التقييم النمائي',status:'done',start:'2026-07-06',end:'2026-07-30',result:'توصيات موثّقة',summary:'تقييم مكتمل مع توصية بخدمة تأهيل.'},
 {id:'SV-202',child:'MS-025',org:3,title:'التأهيل',status:'live',start:'2026-11-15',next:'متابعة استمرارية الخدمة',due:'2026-12-30',prog:30},
 {id:'SV-203',child:'MS-025',org:3,title:'الرعاية النهارية',status:'hold',start:'2026-09-10',next:'توضيح سبب التعليق وخطة استئناف الخدمة',due:'2026-12-12'},
 {id:'SV-301',child:'MS-026',org:2,title:'التقييم النمائي — فترة سابقة',status:'done',start:'2026-06-15',end:'2026-07-10',result:'غير كافية بيانات',summary:'ملخص وصفي دون قياس ختامي مكتمل.'},
 {id:'SV-302',child:'MS-026',org:2,title:'التقييم التشخيصي',status:'wait',start:'2026-12-29',next:'تأكيد قبول الإحالة',due:'2026-12-20'},
 {id:'SV-303',child:'MS-026',org:0,title:'تقييم الاحتياج للخدمة',status:'wait',start:'2027-01-04',next:'تحديد موعد استقبال الأسرة ومراجعة التقرير',due:'2026-12-26'},
 {id:'SV-401',child:'MS-027',org:1,title:'النطق والتواصل',status:'done',start:'2026-08-02',end:'2026-11-17',result:'فعالة',summary:'اكتملت فترة الخدمة، ووُثّقت نتيجة إيجابية في ملخص الجهة.',measures:[['التواصل الوظيفي',36,50],['المفردات التعبيرية',41,55],['المشاركة الاجتماعية',50,63]]},
 {id:'SV-402',child:'MS-027',org:0,title:'النطق والتواصل — المرحلة التالية',status:'live',start:'2026-11-19',next:'مراجعة الملخص مع الأسرة',due:'2027-01-08',prog:25},
 {id:'SV-403',child:'MS-027',org:3,title:'الرعاية النهارية — فترة سابقة',status:'done',start:'2026-06-01',end:'2026-08-30',result:'فعالة',summary:'يوثّق المثال زيادة مشاركة الطفل في الأنشطة التي تناولتها الخدمة.'},
 {id:'SV-404',child:'MS-027',org:2,title:'دعم الانتقال للخدمة',status:'live',start:'2026-11-30',next:'متابعة الانتقال',due:'2027-01-12',prog:40},
 {id:'SV-501',child:'MS-028',org:1,title:'التأهيل',status:'live',start:'2026-10-01',next:'متابعة استمرارية الخدمة',due:'2026-12-30',prog:55},
 {id:'SV-502',child:'MS-028',org:0,title:'النطق والتواصل',status:'live',start:'2026-11-03',next:'تقرير منتصف الفترة',due:'2027-01-03',prog:35},
 {id:'SV-601',child:'MS-029',org:3,title:'دعم الاستقلالية اليومية',status:'live',start:'2026-08-15',next:'تحديث خطة الفترة القادمة',due:'2027-01-02',prog:75},
 {id:'SV-602',child:'MS-029',org:0,title:'تقييم تواصل',status:'wait',start:'2027-01-06',next:'الرد على الإحالة',due:'2026-12-24'},
 {id:'SV-701',child:'MS-030',org:2,title:'تقييم النمو',status:'done',start:'2026-10-20',end:'2026-11-25',result:'توصيات موثّقة',summary:'توصية بجلسات النطق والتواصل.'},
 {id:'SV-702',child:'MS-030',org:0,title:'جلسات النطق والتواصل',status:'wait',start:'2027-01-10',next:'الرد على الإحالة',due:'2026-12-27'},
 {id:'SV-801',child:'MS-031',org:1,title:'خدمة التأهيل',status:'done',start:'2026-06-20',end:'2026-10-10',result:'جزئية',summary:'اكتملت الفترة المحددة، لكن بيانات المقارنة غير كافية للحكم على النتيجة.',measures:[['الاستقلالية اليومية',47,50],['المهارات الحركية',52,55]]},
 {id:'SV-802',child:'MS-031',org:3,title:'الرعاية النهارية',status:'live',start:'2026-10-15',next:'تأكيد استمرار الخدمة',due:'2027-01-05',prog:50},
];
const LINKS=[
 {child:'MS-024',date:'2026-06-26',from:2,to:1,label:'إحالة بعد التقييم'},
 {child:'MS-024',date:'2026-09-16',from:1,to:0,label:'ملخص تسليم التأهيل'},
 {child:'MS-024',date:'2026-12-15',from:0,to:1,label:'إحالة المرحلة التالية'},
 {child:'MS-027',date:'2026-11-18',from:1,to:0,label:'ملخص تسليم'},
 {child:'MS-027',date:'2026-11-28',from:0,to:2,label:'إحالة دعم الانتقال'},
 {child:'MS-025',date:'2026-08-02',from:2,to:3,label:'إحالة بعد التقييم'},
];
// stage: new | accepted | started | done | declined
const REFS=[
 {id:'RF-1012',child:'MS-026',from:1,to:2,service:'التقييم التشخيصي',stage:'new',created:'2026-12-14',due:'2026-12-20',pri:'h'},
 {id:'RF-1015',child:'MS-029',from:3,to:0,service:'تقييم تواصل',stage:'new',created:'2026-12-18',due:'2026-12-24',pri:'h'},
 {id:'RF-1016',child:'MS-030',from:2,to:0,service:'جلسات النطق والتواصل',stage:'new',created:'2026-12-20',due:'2026-12-27',pri:'m'},
 {id:'RF-1009',child:'MS-024',from:0,to:1,service:'النطق والتواصل — المرحلة التالية',stage:'accepted',created:'2026-12-15',due:'2026-12-28',pri:'m'},
 {id:'RF-1011',child:'MS-026',from:1,to:0,service:'تقييم الاحتياج للخدمة',stage:'accepted',created:'2026-12-10',due:'2026-12-26',pri:'m'},
 {id:'RF-1004',child:'MS-025',from:2,to:3,service:'التأهيل',stage:'started',created:'2026-11-08',due:'2026-11-15',pri:'l'},
 {id:'RF-1006',child:'MS-028',from:1,to:0,service:'النطق والتواصل',stage:'started',created:'2026-10-28',due:'2026-11-03',pri:'l'},
 {id:'RF-1007',child:'MS-027',from:0,to:2,service:'دعم الانتقال للخدمة',stage:'started',created:'2026-11-28',due:'2026-11-30',pri:'l'},
 {id:'RF-1001',child:'MS-027',from:1,to:0,service:'النطق والتواصل — المرحلة التالية',stage:'done',created:'2026-11-12',due:'2026-11-19',pri:'l'},
 {id:'RF-1002',child:'MS-024',from:2,to:1,service:'التأهيل',stage:'done',created:'2026-06-26',due:'2026-07-01',pri:'l'},
 {id:'RF-1010',child:'MS-025',from:3,to:0,service:'تقييم تواصل',stage:'declined',created:'2026-11-20',due:'2026-11-27',pri:'m',reason:'لا تتوفر مواعيد خلال المدة المطلوبة؛ أُحيلت لمتابعة بديل.'},
];
// handover status: sent | info | ack | next
const HOS=[
 {id:'HO-2030',child:'MS-026',from:2,to:0,service:'التقييم النمائي — فترة سابقة',status:'sent',date:'2026-12-19',period:['2026-06-15','2026-07-10'],result:'غير كافية بيانات',summary:'ملخص وصفي للتقييم النمائي دون قياس ختامي مكتمل. يوصى بتقييم الاحتياج للخدمة قبل تحديد الخطة.',rec:'تحديد موعد استقبال الأسرة ومراجعة التقرير.',basis:'ملخص الجهة السابق؛ لا يتضمن تفاصيل القياس الكافية للتحقق من النتيجة.'},
 {id:'HO-2031',child:'MS-024',from:0,to:1,service:'النطق والتواصل',status:'sent',date:'2026-12-16',period:['2026-10-12','2026-12-12'],result:'تحسّن ملحوظ',summary:'يشير الملخص إلى تحسن استخدام الطفل لطلبات التواصل أثناء مواقف الخدمة.',rec:'مشاركة ملخص التواصل ومراجعة الاحتياج مع الجهة التالية.',basis:'مقارنة وصفية بين بداية الفترة ونهايتها.'},
 {id:'HO-2029',child:'MS-025',from:3,to:0,service:'الرعاية النهارية',status:'info',date:'2026-12-08',period:['2026-09-10','2026-11-28'],result:'—',summary:'تعليق مؤقت للخدمة. موعد الاستئناف لم يُوثّق بعد.',rec:'استكمال بيانات التقييم قبل تحديد الخطوة التالية.',basis:'إفادة ولي الأمر — بانتظار تأكيد الجهة.'},
 {id:'HO-2027',child:'MS-027',from:1,to:0,service:'النطق والتواصل',status:'next',date:'2026-11-18',period:['2026-08-02','2026-11-17'],result:'فعالة',summary:'اكتملت فترة الخدمة، ووُثّقت نتيجة إيجابية في ملخص الجهة.',rec:'بدء الخدمة التالية بعد مراجعة الملخص مع الأسرة.',basis:'مقارنة بداية ونهاية الفترة وفق ملخص الجهة.'},
];
// task status: open | progress | closed
const TASKS=[
 {id:'TK-31',title:'تأكيد استلام ملخص التسليم',child:'MS-026',org:0,type:'استلام أو استكمال التسليم',due:'2026-12-22',status:'open',pri:'h',ref:'HO-2030'},
 {id:'TK-32',title:'الرد على إحالة تقييم تواصل',child:'MS-029',org:0,type:'الرد على إحالة',due:'2026-12-24',status:'open',pri:'h',ref:'RF-1015'},
 {id:'TK-33',title:'تحديث ملخص استمرارية الخدمة',child:'MS-024',org:0,type:'تأخر الخدمة',due:'2026-12-25',status:'progress',pri:'m'},
 {id:'TK-34',title:'تحديد موعد استقبال الأسرة ومراجعة التقرير',child:'MS-026',org:0,type:'الخطوة التالية بعد التسليم',due:'2026-12-26',status:'progress',pri:'m'},
 {id:'TK-35',title:'الرد على إحالة جلسات النطق والتواصل',child:'MS-030',org:0,type:'الرد على إحالة',due:'2026-12-27',status:'open',pri:'m',ref:'RF-1016'},
 {id:'TK-36',title:'متابعة تأخر التقييم التشخيصي',child:'MS-026',org:2,type:'تأخر الخدمة',due:'2026-12-20',status:'open',pri:'h'},
 {id:'TK-37',title:'استئناف أو تحديد مصير الرعاية النهارية',child:'MS-025',org:3,type:'تأخر الخدمة',due:'2026-12-12',status:'open',pri:'h'},
 {id:'TK-38',title:'تأكيد موعد بدء الخدمة',child:'MS-024',org:1,type:'الخطوة التالية بعد التسليم',due:'2026-12-28',status:'open',pri:'m'},
 {id:'TK-39',title:'تأكيد مصدر الرعاية النهارية',child:'MS-024',org:3,type:'تأكيد مصدر المعلومات',due:'2026-12-17',status:'open',pri:'m'},
 {id:'TK-40',title:'استكمال ملخص تسليم الرعاية النهارية',child:'MS-025',org:3,type:'استلام أو استكمال التسليم',due:'2026-12-19',status:'progress',pri:'h'},
 {id:'TK-41',title:'متابعة استمرارية خدمة التأهيل',child:'MS-028',org:1,type:'متابعة أخرى',due:'2026-12-30',status:'open',pri:'l'},
 {id:'TK-29',title:'مراجعة نتيجة الخدمة',child:'MS-027',org:1,type:'متابعة أخرى',due:'2026-11-22',status:'closed',pri:'l',closedHow:'عولجت'},
 {id:'TK-30',title:'تأكيد استلام ملخص لينا',child:'MS-027',org:0,type:'استلام أو استكمال التسليم',due:'2026-11-20',status:'closed',pri:'m',closedHow:'عولجت'},
];
const FEED=[
 {t:'اليوم ١٠:٤٢ ص',who:2,ic:'inbox',c:'t-blue',txt:'<b>عيادة بداية للنمو</b> أرسلت ملخص تسليم التقييم النمائي لـ <b>يوسف علي</b>'},
 {t:'أمس ٢:١٥ م',who:2,ic:'send',c:'t-teal',txt:'وصلت إحالة <b>جلسات النطق والتواصل</b> لـ <b>نورة عبدالله</b> من عيادة بداية للنمو'},
 {t:'٢٠ ديسمبر',who:1,ic:'check',c:'t-green',txt:'<b>مركز نمو للتأهيل</b> قبل إحالة المرحلة التالية لـ <b>عمر أحمد</b>'},
 {t:'١٨ ديسمبر',who:3,ic:'route',c:'t-violet',txt:'إحالة جديدة <b>تقييم تواصل</b> لـ <b>فهد ناصر</b> من مركز خطوة للرعاية'},
 {t:'١٦ ديسمبر',who:0,ic:'file',c:'t-amber',txt:'أرسلت جهتك ملخص تسليم <b>النطق والتواصل</b> لـ <b>عمر أحمد</b>'},
];
const TEAM={
 0:{manager:'مدير عيادة تواصل',memail:'manager@tawasul.demo',coords:[{name:'منسق الحالات',email:'coord1@tawasul.demo',since:'2026-12-01',active:true}]},
 1:{manager:'مدير مركز نمو للتأهيل',memail:'manager@numow.demo',coords:[]},
 2:{manager:'مدير عيادة بداية للنمو',memail:'manager@bidaya.demo',coords:[{name:'منسق السجلات',email:'coord1@bidaya.demo',since:'2026-12-03',active:true}]},
 3:{manager:'مدير مركز خطوة للرعاية',memail:'manager@khutwa.demo',coords:[{name:'منسقة الخدمات',email:'coord1@khutwa.demo',since:'2026-11-20',active:true},{name:'منسق المتابعة',email:'coord2@khutwa.demo',since:'2026-12-10',active:true}]},
};
const FAMILIES=[{name:'ولي أمر عمر',email:'family.omar@masar.demo',last:'اليوم'},{name:'ولي أمر لينا',email:'family.lina@masar.demo',last:'٢٠ ديسمبر'},{name:'ولي أمر سارة',email:'family.sara@masar.demo',last:'١٧ ديسمبر'}];
function accountsList(){const out=[];ORGS.forEach(o=>{const t=TEAM[o.id];out.push({name:t.manager,email:t.memail,org:o.id,role:'مدير الجهة',active:true,last:'اليوم'});t.coords.forEach(c=>out.push({name:`${c.name} — ${o.name}`,email:c.email,org:o.id,role:'منسق الجهة',active:c.active,last:c.active?'اليوم':'موقوف'}))});
 FAMILIES.forEach(f=>out.push({...f,org:null,role:'ولي الأمر',active:true}));out.push({name:'مدير مسار',email:'admin@masar.demo',org:null,role:'إدارة مسار',active:true,last:'اليوم'});return out}
const WITHDRAWALS=[
 {child:'MS-029',org:0,service:'جلسات تواصل — فترة سابقة',date:'2026-10-20',after:'بعد ٦ جلسات',reason:'انسحبت الأسرة بسبب بُعد المسافة عن المركز'},
 {child:'MS-031',org:0,service:'تقييم تواصل',date:'2026-11-12',after:'قبل اكتمال التقييم',reason:'اعتذرت الأسرة عن الاستمرار لظروف سفر'},
 {child:'MS-025',org:3,service:'دعم الاستقلالية اليومية',date:'2026-09-28',after:'بعد ٤ أسابيع',reason:'انتقال الأسرة إلى مدينة أخرى'},
];
const AUDIT=[
 {t:'٢٢ ديسمبر · ٠٩:١٠',who:'إدارة مسار',what:'تصعيد لمسؤول الجهة',det:'متابعة تأخر استئناف خدمة الرعاية النهارية — مركز خطوة للرعاية',ic:'flag',c:'t-rose'},
 {t:'٢١ ديسمبر · ١٣:٤٠',who:'إدارة مسار',what:'إضافة حساب',det:'ممثل إضافي — عيادة تواصل',ic:'user',c:'t-teal'},
 {t:'٢٠ ديسمبر · ١١:٠٥',who:'إدارة مسار',what:'متابعة إدارية',det:'تأخر الرد على إحالة التقييم التشخيصي — عيادة بداية للنمو',ic:'bell',c:'t-amber'},
 {t:'١٨ ديسمبر · ١٠:٢٠',who:'إدارة مسار',what:'تحديث جهة',det:'تحديث بيانات التواصل — مركز نمو للتأهيل',ic:'building',c:'t-blue'},
 {t:'٣ ديسمبر · ١٥:٥٥',who:'إدارة مسار',what:'إيقاف حساب',det:'ممثل إضافي — مركز نمو (مع إبقاء الجهة نشطة)',ic:'lock',c:'t-violet'},
 {t:'١ ديسمبر · ٠٩:٠٠',who:'إدارة مسار',what:'تسجيل الجهات',det:'تسجيل أربع جهات في شبكة مسار',ic:'net',c:'t-teal'},
];
const CONSENTS={0:{on:true,scope:['حالة الخدمات','النتائج','ملخصات التسليم','الإحالات'],until:'2027-06-30'},1:{on:true,scope:['حالة الخدمات','النتائج','ملخصات التسليم'],until:'2027-06-30'},2:{on:true,scope:['حالة الخدمات','مصدر التقييم'],until:'2027-03-31'},3:{on:false,scope:['حالة الخدمات'],until:'2026-12-01'}};
const REQS=[
 {id:'RQ-08',service:'جلسات النطق والتواصل',org:1,date:'2026-12-15',status:'مقبول',note:'رد المركز وقبل الطلب؛ تسجيل الخدمة قيد المتابعة.'},
 {id:'RQ-05',service:'تقييم الاحتياج التأهيلي',org:3,date:'2026-11-02',status:'مكتمل',note:'سجّل المركز خدمة مرتبطة بالطلب.'},
];

// transfer requests initiated by the guardian. status: pending | accepted | ack | declined
const TRANSFERS=[
 {id:'TR-07',child:'MS-028',from:1,to:0,service:'التأهيل',basis:'بالتنسيق مع المركز الحالي',date:'2026-12-20',start:'2027-01-10',status:'pending',note:'موقع العيادة أقرب لسكن الأسرة، وتم التنسيق مع المركز الحالي.'},
 {id:'TR-06',child:'MS-027',from:0,to:1,service:'النطق والتواصل — المرحلة التالية',basis:'برغبة الأسرة',date:'2026-12-17',start:'2027-01-05',status:'accepted',accepted:'2026-12-21',note:'ترغب الأسرة في العودة للمركز الذي بدأت فيه الخدمة.'},
];

const ORG_TYPES=['عيادة تشخيص','مركز رعاية نهارية','مركز تأهيل','مدرسة دمج','عيادة'];

const AGREEMENTS={0:{ref:'AG-2026-011',date:'2026-11-03'},1:{ref:'AG-2026-012',date:'2026-11-05'},2:{ref:'AG-2026-014',date:'2026-11-12'},3:{ref:'AG-2026-015',date:'2026-11-20'}};
// organizations in contact with Masar but not yet on the platform. stage: talks | draft | signed
const PROSPECTS=[
 {name:'مدرسة جسور للدمج',type:'مدرسة دمج',region:'الرياض',contact:'وكيلة شؤون الطلاب',stage:'signed',ref:'AG-2026-019',date:'2026-12-18',email:'info@jusoor.demo'},
 {name:'مركز أثر للتأهيل',type:'مركز تأهيل',region:'القصيم',contact:'مدير المركز',stage:'draft',next:'بانتظار توقيع الاتفاق من المركز'},
];

/* ===== monthly progress reports (goal mastery) ===== */
const DOMAINS=['تخاطب','علاج طبيعي','علاج وظيفي','نفسي وسلوكي','أكاديمي'];
const LEVELS=['لم يبدأ','بداية ظهور','بمساعدة','مستقل','معمّم'];
const LV_HINT=['لم يُعمل على الهدف بعد','يظهر أحيانًا مع دعم كامل','يؤديه بمساعدة أو تلميح','يؤديه وحده في الجلسة','يؤديه وحده في البيت والمواقف المختلفة'];
const RMONTHS=['أكتوبر','نوفمبر','ديسمبر'];
// lv[i] = mastery level reported for month m0+i (0 = أكتوبر). dec: pending | submitted
const PLANS=[
 {id:'PL-11',child:'MS-024',org:0,intake:'2026-10-05',assess:'2026-10-08',start:'2026-10-12',end:'2027-04-30',m0:0,dec:'pending',goals:[
  {d:'تخاطب',t:'يطلب احتياجاته بجملة من كلمتين',lv:[1,2]},
  {d:'تخاطب',t:'يسمّي ٢٠ صورة لأشياء مألوفة',lv:[1,3]},
  {d:'تخاطب',t:'يجيب عن أسئلة «من؟» و«ماذا؟»',lv:[0,1]},
  {d:'تخاطب',t:'يتبع تعليمات من خطوتين',lv:[2,3]},
  {d:'تخاطب',t:'يبادر بالتحية والاستئذان',lv:[1,2]},
  {d:'نفسي وسلوكي',t:'ينتظر دوره في نشاط جماعي',lv:[1,2]},
  {d:'نفسي وسلوكي',t:'يعبّر عن الرفض بالكلام بدل البكاء',lv:[0,1]},
  {d:'أكاديمي',t:'يميّز الألوان الأساسية',lv:[2,3]},
  {d:'أكاديمي',t:'يعدّ من ١ إلى ١٠',lv:[1,1]}]},
 {id:'PL-12',child:'MS-028',org:0,intake:'2026-10-28',assess:'2026-10-30',start:'2026-11-03',end:'2027-05-31',m0:1,dec:'pending',goals:[
  {d:'تخاطب',t:'ينطق الأصوات الشفوية في أول الكلمة',lv:[1]},
  {d:'تخاطب',t:'يكرر جملة من ثلاث كلمات',lv:[0]},
  {d:'تخاطب',t:'يصف صورة بجملة بسيطة',lv:[1]},
  {d:'نفسي وسلوكي',t:'يحافظ على التواصل البصري أثناء الحديث',lv:[2]}]},
 {id:'PL-13',child:'MS-027',org:0,intake:'2026-11-18',assess:'2026-11-18',start:'2026-11-19',end:'2027-03-31',m0:1,dec:'submitted',goals:[
  {d:'تخاطب',t:'يستخدم الضمائر (أنا، أنت) بشكل صحيح',lv:[2,3]},
  {d:'تخاطب',t:'يروي حدثًا قصيرًا بتسلسل',lv:[1,2]},
  {d:'أكاديمي',t:'يتعرف على حروف اسمه',lv:[1,2]}]},
 {id:'PL-21',child:'MS-028',org:1,intake:'2026-09-25',assess:'2026-09-28',start:'2026-10-01',end:'2027-03-31',m0:0,dec:'submitted',goals:[
  {d:'علاج وظيفي',t:'يمسك القلم بقبضة ثلاثية',lv:[1,2,3]},
  {d:'علاج وظيفي',t:'يقص على خط مستقيم',lv:[0,1,2]},
  {d:'علاج وظيفي',t:'يلبس الحذاء وحده',lv:[2,3,4]},
  {d:'علاج طبيعي',t:'يصعد الدرج بتبادل القدمين',lv:[1,2,2]},
  {d:'علاج طبيعي',t:'يقف على قدم واحدة ٥ ثوانٍ',lv:[0,1,2]}]},
 {id:'PL-31',child:'MS-029',org:3,intake:'2026-08-10',assess:'2026-08-12',start:'2026-08-15',end:'2027-02-28',m0:0,dec:'submitted',goals:[
  {d:'علاج وظيفي',t:'يغسل يديه بالخطوات الصحيحة',lv:[1,1,1]},
  {d:'علاج وظيفي',t:'يرتب أغراضه بعد النشاط',lv:[0,0,0]},
  {d:'نفسي وسلوكي',t:'ينتقل بين الأنشطة دون نوبات',lv:[2,2,2]},
  {d:'أكاديمي',t:'يطابق الأشكال الهندسية',lv:[1,1,1]}]},
 {id:'PL-32',child:'MS-031',org:3,intake:'2026-10-12',assess:'2026-10-13',start:'2026-10-15',end:'2027-04-15',m0:0,dec:'submitted',goals:[
  {d:'نفسي وسلوكي',t:'يشارك أقرانه في لعب تعاوني',lv:[1,2,2]},
  {d:'نفسي وسلوكي',t:'يتقبل التغيير في الروتين',lv:[0,1,2]},
  {d:'أكاديمي',t:'يمسك الكتاب ويقلب صفحاته',lv:[2,3,3]},
  {d:'أكاديمي',t:'يتعرف على الأرقام من ١ إلى ٥',lv:[0,1,2]}]},
 {id:'PL-33',child:'MS-025',org:3,intake:'2026-11-10',assess:'2026-11-12',start:'2026-11-15',end:'2027-05-15',m0:1,dec:'pending',goals:[
  {d:'علاج طبيعي',t:'يمشي على خط مستقيم دون فقدان التوازن',lv:[1]},
  {d:'علاج وظيفي',t:'يستخدم الملعقة دون انسكاب',lv:[2]}]},
];
