/* ---------- helpers ---------- */
const WA='923034455341';
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const pkr=n=>'Rs '+Math.round(n).toLocaleString('en-PK');
const FX={USD:276.78,AED:75.37,GBP:353.61,CAD:191.94,asOf:'19 Dec 2026'};
const FXSYM={USD:'$',AED:'AED ',GBP:'£',CAD:'C$'};
const FXLIST=['PKR','USD','AED','GBP','CAD'];
const fxNow=()=>FXLIST.includes(S?.fx)?S.fx:'PKR';
const fxAmt=n=>{const fx=fxNow();if(fx==='PKR')return pkr(n);const v=n/FX[fx];return FXSYM[fx]+(v>=100?Math.round(v).toLocaleString('en-PK'):v.toFixed(2))};
const rs=n=>{const fx=fxNow();return fx==='PKR'?pkr(n):fxAmt(n)+' · '+pkr(n)};
const fxLabel=n=>fxNow()==='PKR'?pkr(n):fxAmt(n)+' · '+pkr(n);
const fxNote=()=>fxNow()==='PKR'?'':`<p class="fx fxnote">Approximate ${fxNow()} display using ${FX.asOf} mid-rates. Shopify checkout is charged in PKR.</p>`;
const fxButtons=()=>FXLIST.map(c=>`<button type="button" data-fx="${c}" class="${fxNow()===c?'on':''}" aria-pressed="${fxNow()===c}">${c}</button>`).join('');
const pixel=(ev,data)=>{try{if(typeof fbq==='function')fbq('track',ev,data||{})}catch(e){}};
const token=()=>{const a=new Uint8Array(8);crypto.getRandomValues(a);return 'FJ-'+[...a].map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase()};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fromIso=s=>{const [y,m,d]=String(s||'').split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const PKT='Asia/Karachi';
const pktTodayIso=()=>{try{return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Karachi',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}catch(e){const d=new Date();return iso(d)}};
const today0=()=>fromIso(pktTodayIso());
const isIsoDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')&&iso(fromIso(s))===s;
const laterIso=(a,b)=>!a?b:!b?a:(a>b?a:b);
const minDate=(lead=0)=>laterIso(pktTodayIso(),addDays(Math.max(0,lead|0)));
const PAST_DATE_MSG='Please pick today or a later date in Pakistan. Past dates cannot be selected.';
const offOf=s=>Math.round((fromIso(s)-today0())/864e5);
const addDays=n=>{const d=today0();d.setDate(d.getDate()+n);return iso(d)};
const isPastArrival=s=>!isIsoDate(s)||s<pktTodayIso();
const fullLabel=s=>fromIso(s).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const shortLabel=s=>fromIso(s).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const dIn=s=>{const o=offOf(s);return o===0?'today':o===1?'tomorrow':'in '+o+' days'};
const md=s=>s.slice(5);
const nextOcc=m=>{const t=today0();let d=new Date(t.getFullYear(),+m.slice(0,2)-1,+m.slice(3));if(d<t)d=new Date(t.getFullYear()+1,+m.slice(0,2)-1,+m.slice(3));return iso(d)};
const seed=(s,i)=>{let h=7;for(const ch of s+':'+i)h=(h*31+ch.charCodeAt(0))>>>0;return h};

/* ---------- dummy data ---------- */
const BASKET=800, MAXAHEAD=90, CAP=6;
 const CATS=[['all','All'],['cakes','Cakes'],['gifts','Gifts'],['flowers','Local Flowers'],['chocgifts','Chocolate Gifts'],['newbaby','New Baby'],['baskets','Everyday & Occasion Baskets'],['signature','Signature FUDJ Gifts'],['decor','Decorations'],['hampers','Gift baskets'],['balloons','Balloons'],['cards','Cards'],['personal','Photo gifts'],['choc','Chocolates'],['sweets','Cheesecakes'],['cookies','Cookies'],['boxes','Gift boxes'],['extras','Candles and extras'],['bread','Bread']];
const GIFTC=['hampers','balloons','cards','personal','choc','flowers','chocgifts','newbaby','baskets','signature'];
const GIFTTILES=[['hampers','Gift baskets','From Rs 5,900, or build your own','build-your-own-gift-basket'],['balloons','Balloons','Bunches, foil and numbers','latex-balloon-bunch'],['cards','Greeting cards','16 designs, your words and photo',''],['personal','Photo gifts','Mugs, cushions and frames','photo-mug'],['choc','Chocolates','Truffles, dates and bark','assorted-truffle-box']];
const CDESC='Folded card printed with your message inside and tucked into the gift.';
const P=[
 {id:'fudge',c:'cakes',n:'Chocolate Fudge Birthday Cake',d:'Dark chocolate sponge, fudge buttercream, piped roses and a chocolate drip.',img:'chocolate-fudge-birthday-cake',sz:[['1 lb',1950],['2 lb',3600],['3 lb',5200]],flav:[['Classic fudge',0],['Extra dark',150],['Salted caramel fudge',200]],msg:1,occ:['Birthday','Anniversary','Congratulations','Graduation'],tag:'Best seller',pop:1,lead:0,serve:{'1 lb':'4 to 6','2 lb':'8 to 10','3 lb':'12 to 15'},wt:{'1 lb':'about 500 g','2 lb':'about 1 kg','3 lb':'about 1.5 kg'},ing:'Wheat flour, cocoa, butter, sugar, eggs, cream, chocolate.',alg:'Gluten, dairy, egg. May contain nuts.',diet:['Contains dairy','Contains egg','Contains gluten'],keep:'Best eaten within 24 hours. Refrigerate and bring to room temperature before serving.',pack:'Chilled cake box with a board and a free card if you add a note.'},
 {id:'basque',c:'sweets',n:'Basque Cloud Cheesecake',d:'Burnt top, soft and creamy middle. Our signature.',img:'basque-cloud-cheesecake',sz:[['Slice',750],['6 in',3200],['8 in',4600]],occ:['Thank you','Congratulations','Get well','Eid','Mother\'s Day'],tag:'Signature',pop:2,lead:0,serve:{'Slice':'1','6 in':'6 to 8','8 in':'10 to 12'},wt:{'Slice':'about 120 g','6 in':'about 700 g','8 in':'about 1.1 kg'},ing:'Cream cheese, cream, sugar, eggs, biscuit base.',alg:'Dairy, egg, gluten.',diet:['Contains dairy','Contains egg','Contains gluten'],keep:'Keep refrigerated. Best within 48 hours.',pack:'Chilled box, packed upright.'},
 {id:'cookies',c:'cookies',n:'Triple Chocolate Cookies',d:'Crisp edges, gooey middle, three chocolates.',img:'triple-chocolate-cookies',sz:[['Box of 4',1200],['Box of 6',1750],['Box of 12',3300]],occ:['Thank you','Congratulations','Sorry','Get well'],tag:'Best seller',pop:3},
 {id:'orange',c:'cakes',n:'Salted Caramel Mirror Cake',d:'Caramel mousse, sponge base, caramel glaze and fresh strawberries.',img:'salted-caramel-mirror-cake',sz:[['1 lb',2100],['2 lb',3800]],msg:1,occ:['Birthday','Anniversary','Eid'],tag:'New',pop:4},
 {id:'velvet',c:'cakes',n:'Red Velvet Cake',d:'Soft cocoa red velvet layers with cream cheese frosting.',img:'red-velvet-cake',sz:[['1 lb',1900],['2 lb',3500],['3 lb',5100]],flav:[['Classic cream cheese',0],['Chocolate cream cheese',150]],msg:1,occ:['Anniversary','Birthday','Sorry','Valentine'],pop:5,lead:0,serve:{'1 lb':'4 to 6','2 lb':'8 to 10','3 lb':'12 to 15'},wt:{'1 lb':'about 500 g','2 lb':'about 1 kg','3 lb':'about 1.5 kg'},ing:'Wheat flour, cocoa, buttermilk, butter, sugar, eggs, cream cheese.',alg:'Gluten, dairy, egg.',diet:['Contains dairy','Contains egg','Contains gluten'],keep:'Best within 24 hours. Refrigerate.',pack:'Cake box with board.'},
 {id:'giftbox',c:'boxes',n:'The Fudj Gift Box',d:'Cheesecake slice, two cookies, two three milk cups and a card, tied with ribbon.',img:'the-fudj-gift-box',sz:[['Box',3200],['Large',5200]],occ:['Thank you','Congratulations','Get well','Eid','Sorry','Corporate'],tag:'Ready to gift',pop:6,lead:0,ing:'See each item inside.',alg:'Gluten, dairy, egg. May contain nuts.',diet:['Contains dairy','Contains egg'],keep:'Eat chilled items the same day.',pack:'Ribboned gift box with card.'},
 {id:'drip',c:'cakes',n:'Vanilla Ganache Drip Cake',d:'Vanilla bean sponge, whipped cream cheese and a dark chocolate drip.',img:'vanilla-ganache-drip-cake',sz:[['1 lb',1750],['2 lb',3200],['3 lb',4600]],msg:1,occ:['Birthday','Congratulations','Thank you'],pop:7},
 {id:'strawcheese',c:'sweets',n:'Strawberry Glazed Cheesecake',d:'Baked vanilla cheesecake with strawberry glaze on a biscuit base.',img:'strawberry-glazed-cheesecake',sz:[['Slice',750],['6 in',3100]],occ:['Anniversary','Sorry','Thank you'],pop:8},
 {id:'candles',c:'cakes',n:'Midnight Chocolate Truffle Cake',d:'Triple chocolate truffle cake with hazelnut pralines, made for late surprises.',img:'midnight-chocolate-truffle-cake',sz:[['2 lb',4100],['3 lb',5700]],msg:1,occ:['Birthday','Anniversary'],tag:'Midnight pick',pop:9,lead:0,serve:{'2 lb':'8 to 10','3 lb':'12 to 15'},wt:{'2 lb':'about 1 kg','3 lb':'about 1.5 kg'},ing:'Chocolate sponge, ganache, hazelnut praline, cream.',alg:'Gluten, dairy, egg, nuts.',diet:['Contains dairy','Contains egg','Contains nuts'],keep:'Best within 24 hours. Refrigerate.',pack:'Cake box with candles on request.'},
 {id:'caramel',c:'cakes',n:'Dulce de Leche Crunch Cake',d:'Brown sugar sponge, dulce de leche frosting and roasted nut crunch.',img:'dulce-de-leche-crunch-cake',sz:[['1 lb',1900],['2 lb',3500],['3 lb',5000]],msg:1,occ:['Thank you','Eid','Get well'],pop:10},
 {id:'shortcake',c:'cakes',n:'Strawberry Cream Cake',d:'Light sponge, fresh cream and strawberries. Gentle and not too sweet.',img:'strawberry-cream-cake',sz:[['1 lb',1650],['2 lb',3000]],msg:1,occ:['Get well','Thank you','Sorry','Birthday'],pop:11},
 {id:'lotus',c:'cookies',n:'Brown Butter Lotus Cookies',d:'Brown butter dough with a biscoff centre.',img:'brown-butter-lotus-cookies',sz:[['Box of 4',1250],['Box of 6',1800]],occ:['Thank you','Sorry'],pop:12},
 {id:'tres',c:'sweets',n:'Three Milk Cake',d:'Sponge soaked in three milks, topped with whipped cream.',img:'three-milk-cake',sz:[['Single',590],['Tray for 6',2600]],occ:['Eid','Thank you','Get well'],pop:13},
 {id:'brioche',c:'bread',n:'Brioche Loaf',d:'Glossy, buttery and pull-apart soft.',img:'brioche-loaf',sz:[['Loaf',480]],bread:1,pop:14},
 {id:'sando',c:'bread',n:'Sando Bread',d:'Square, soft and sliced thick for sandwiches.',img:'sando-bread',sz:[['Loaf',420]],bread:1,pop:15},
 {id:'buns',c:'bread',n:'Brioche Burger Buns',d:'Sesame or plain, 4 in.',img:'brioche-burger-buns',sz:[['6 pack',520],['12 pack',980]],bread:1,pop:16},
 {id:'multi',c:'bread',n:'Multigrain Loaf',d:'Seeds and grains, soft crumb.',img:'multigrain-loaf',sz:[['Loaf',450]],bread:1,pop:17},
 /* gift baskets */
 {id:'h-classic',c:'hampers',n:'Celebration Gift Box',d:'A box of a dozen frosted cupcakes with truffles, a balloon and your card. Grand adds a cake, flowers and a photo mug.',img:'celebration-gift-box',sz:[['Classic',6500],['Grand',10500]],occ:['Birthday','Anniversary','Congratulations','Eid','Graduation'],tag:'Ready to gift',pop:4.5,inc:['Frosted cupcakes, box of 12','Assorted truffles, box of 9','Helium balloon','Greeting card with your note'],lead:0,pack:'Gift box, ribbon and card.'},
 {id:'h-eid',c:'hampers',n:'Eid Mubarak Hamper',d:'Three milk cake, chocolate dates, cookies and an Eid card in a gift box.',img:'eid-mubarak-hamper',sz:[['Hamper',8200]],occ:['Eid','Ramadan','Thank you'],pop:30,inc:['Three milk cake, tray for 6','Chocolate coated dates, box of 12','Brown butter lotus cookies, box of 6','Crescent Eid card'],lead:1,pack:'Hamper box with Eid card.'},
 {id:'h-build',c:'hampers',n:'Build Your Own Gift Basket',d:'Start with a basket, add what they love, and we wrap it with ribbon and your card.',img:'build-your-own-gift-basket',sz:[['Basket',BASKET]],build:1,tag:'New',occ:['Birthday','Thank you','Get well','Congratulations','Eid'],pop:31},
 /* balloons */
 {id:'b-latex',c:'balloons',n:'Latex Balloon Bunch',d:'Helium latex balloons tied with ribbon. They float for about 12 hours.',img:'latex-balloon-bunch',sz:[['Bunch of 10',1200],['Bunch of 20',2100]],opt:['Colours',['Rainbow','Pastel','Gold and white','Pink and white','Blue and white']],occ:['Birthday','Congratulations'],tag:'Popular add-on',pop:6.5},
 {id:'b-bouquet',c:'balloons',n:'Pastel Balloon Bouquet',d:'Pastel helium balloons with long ribbons, ready to hand over at the door.',img:'pastel-balloon-bouquet',sz:[['5 balloons',1800],['8 balloons',2700]],occ:['Birthday','Get well','Congratulations','Thank you'],pop:32},
 {id:'b-num',c:'balloons',n:'Gold Number Balloons',d:'32 inch gold foil numbers filled with helium.',img:'gold-number-balloons',art:'num',sz:[['One digit',950],['Two digits',1800]],ask:'Which number?',askMax:2,occ:['Birthday','Anniversary'],pop:33},
 {id:'b-foil',c:'balloons',n:'Heart or Star Foil Balloon',d:'18 inch foil balloon tied to the cake box or the gift.',img:'heart-or-star-foil-balloon',art:'heart',sz:[['One',550],['Three',1400]],opt:['Shape',['Red heart','Pink heart','Gold star','Silver star']],occ:['Anniversary','Sorry','Birthday'],pop:34},
 /* cards */
 {id:'card-confetti',c:'cards',n:'Confetti Birthday Card',d:CDESC,art:'confetti',at:'Happy Birthday',sz:[['Standard',300],['Large with envelope',550]],note:1,occ:['Birthday'],pop:35},
 {id:'card-rose',c:'cards',n:'Rose Garden Card',d:CDESC,art:'rose',at:'With love',sz:[['Standard',300],['Large with envelope',550]],note:1,occ:['Anniversary','Thank you','Get well'],pop:36},
 {id:'card-gold',c:'cards',n:'Gold Script Card',d:CDESC,art:'gold',at:'Congratulations',sz:[['Standard',300],['Large with envelope',550]],note:1,occ:['Congratulations','Anniversary'],pop:37},
 {id:'card-kids',c:'cards',n:'Balloon Party Card',d:CDESC,art:'kids',at:'Party time!',sz:[['Standard',300],['Large with envelope',550]],note:1,occ:['Birthday'],pop:38},
 {id:'card-eid',c:'cards',n:'Crescent Eid Card',d:CDESC,art:'eid',at:'Eid Mubarak',sz:[['Standard',300],['Large with envelope',550]],note:1,occ:['Eid'],pop:39},
 {id:'card-cloud',c:'cards',n:'Little Cloud Card',d:CDESC,art:'cloud',at:'Thinking of you',sz:[['Standard',300],['Large with envelope',550]],note:1,occ:['Sorry','Get well'],pop:40},
 {id:'card-wreath',c:'cards',n:'Floral Wreath Card',d:CDESC,art:'t-wreath',at:'With love',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Anniversary','Birthday','Thank you'],tag:'New design',pop:34.1},
 {id:'card-cake',c:'cards',n:'Make a Wish Card',d:CDESC,art:'t-cake',at:'Make a wish',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Birthday'],tag:'New design',pop:34.2},
 {id:'card-mehndi',c:'cards',n:'Mehndi Mandala Card',d:CDESC,art:'t-mehndi',at:'Mubarak ho',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Congratulations','Anniversary','Eid'],tag:'New design',pop:34.3},
 {id:'card-balloon',c:'cards',n:'Balloon Bunch Card',d:CDESC,art:'t-balloon',at:'Happy Birthday',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Birthday','Congratulations'],pop:34.4},
 {id:'card-lantern',c:'cards',n:'Eid Lanterns Card',d:CDESC,art:'t-lantern',at:'Eid Mubarak',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Eid'],pop:34.5},
 {id:'card-botanic',c:'cards',n:'Eucalyptus Card',d:CDESC,art:'t-botanic',at:'Thank you',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Thank you','Get well'],pop:34.6},
 {id:'card-stars',c:'cards',n:'Starry Night Card',d:CDESC,art:'t-stars',at:'You did it!',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Congratulations'],pop:34.7},
 {id:'card-water',c:'cards',n:'Watercolour Card',d:CDESC,art:'t-water',at:'Happy Birthday',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Birthday','Thank you'],pop:34.8},
 {id:'card-terrazzo',c:'cards',n:'Terrazzo Card',d:CDESC,art:'t-terrazzo',at:'Thinking of you',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Get well','Sorry','Thank you'],pop:34.9},
 {id:'card-heart',c:'cards',n:'Line Heart Card',d:CDESC,art:'t-heart',at:'Love you',sz:[['Standard',350],['Large with envelope',600]],note:1,occ:['Anniversary','Sorry'],pop:34.95},
 /* photo gifts */
 {id:'ph-mug',c:'personal',n:'Photo Mug',d:'Your photo printed on a white ceramic mug, with a short line under it. Dishwasher safe.',img:'photo-mug',photo:'mug',sz:[['11 oz',1500],['15 oz',1800]],occ:['Birthday','Anniversary','Thank you'],tag:'Personalised',pop:8.5},
 {id:'ph-cushion',c:'personal',n:'Photo Cushion',d:'Soft 16 inch cushion with your photo on the front and a line of text.',img:'photo-cushion',photo:'cushion',sz:[['16 in',2400]],occ:['Birthday','Anniversary','Get well'],pop:41},
 {id:'ph-frame',c:'personal',n:'Photo Frame with Message',d:'Wooden frame with your printed photo and a message under it.',img:'photo-frame-with-message',photo:'frame',sz:[['6 x 8 in',1900],['8 x 10 in',2600]],occ:['Anniversary','Birthday','Thank you'],pop:42},
 /* chocolates */
 {id:'ch-truffle',c:'choc',n:'Assorted Truffle Box',d:'Hand-rolled dark, milk and white chocolate truffles.',img:'assorted-truffle-box',sz:[['Box of 9',1600],['Box of 16',2700]],occ:['Thank you','Sorry','Anniversary','Birthday'],pop:43},
 {id:'ch-dates',c:'choc',n:'Chocolate Coated Dates',d:'Soft dates with an almond inside, dipped in dark chocolate.',img:'chocolate-coated-dates',art:'pack',col:'#6b341d',pk:'Chocolate dates',sz:[['Box of 12',1900],['Box of 24',3400]],occ:['Eid','Thank you'],pop:44},
 {id:'ch-bark',c:'choc',n:'Chocolate Bark Gift Tin',d:'Dark chocolate bark with roasted almonds and dried berries.',img:'chocolate-bark-gift-tin',art:'pack',col:'#c43d5a',pk:'Berry bark',sz:[['Tin',1350]],occ:['Thank you','Congratulations','Sorry'],pop:45},
 /* concierge */
 {id:'buy',c:'service',n:'Buy it for me',d:'Our rider buys what you ask for from any shop and delivers it with your card.',art:'bag',sz:[['Request',0]],pop:99},
 {id:'decor',c:'service',n:'Decoration & setup',d:'On-site surprise setup. Rs 5,000 decoration and setup fee, plus supplies at actual cost after your approval.',img:'decoration-setup',sz:[['Setup fee',5000]],pop:3.1},
 {id:'customcake',c:'cakes',n:'Custom celebration cake',d:'A made-to-order cake from the designer. Complex designs need 48 hours and kitchen approval.',img:'custom-celebration-cake',sz:[['From 2 lb',4200]],msg:1,custom:1,lead:2,occ:['Birthday','Anniversary','Wedding','Congratulations'],pop:3.2},
 /* extras */
 {id:'x-candles',c:'extras',n:'Birthday Candles, 10',d:'Pastel candles with holders.',ic:'M12 3v4M9 7h6M8 11h8v9H8z',sz:[['Pack',150]],x:1,pop:50},
 {id:'x-num',c:'extras',n:'Number Candle',d:'Gold number candle, 0 to 9.',ic:'M9 4h5l-3 8h4l-6 8 2-6H8z',sz:[['One',250]],ask:'Which number?',askMax:2,x:1,pop:51},
 {id:'x-flowers',c:'extras',n:'Fresh Flowers',d:'Seasonal hand-tied bunch.',img:'fresh-flowers-local-bouquet',ic:'M12 21v-8M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 17c2 0 4 1 4 4M16 17c-2 0-4 1-4 4',sz:[['Small',1800],['Large',3200]],x:1,pop:52},
 {id:'x-knife',c:'extras',n:'Knife, Plates and Napkins',d:'Party set for 10.',ic:'M4 20L14 4l2 1-6 15zM16 12h4v8h-4z',sz:[['Set',100]],x:1,pop:53}
];
const BUYMIN=500, BUYPCT=.1, WRAP=250;
const buyEst=(budget,wrap)=>{const fee=Math.max(BUYMIN,Math.round(budget*BUYPCT)),w=wrap?WRAP:0;return{fee,wrap:w,total:budget+fee+w}};
const CSTATUS=['Quote sent','Approved','Rider buying','Purchased','Out for delivery','Delivered'];
const CNEXT=['Mark approved','Rider is buying','Mark purchased','Send out','Mark delivered',''];
const CMAP=[0,1,2,2,3,4];
const CSTAGES=[['Request received','We message you on WhatsApp with the real price.'],['Approved','You said yes to the price.'],['Rider buying','Our rider is at the shop.'],['Purchased','Bought. The receipt is sent to you on WhatsApp.'],['Out for delivery','On the way with your card.'],['Delivered','Handed over with your card.']];
const ADDONS=['b-latex','card-confetti','ch-truffle','x-candles','b-num','ph-mug','x-flowers','x-knife'];
const CARDS=['card-wreath','card-cake','card-mehndi','card-balloon','card-lantern','card-botanic','card-stars','card-water','card-terrazzo','card-heart','card-confetti','card-rose','card-gold','card-kids','card-eid','card-cloud'];
const BUILD=[['Chocolate fudge cake, 1 lb',1950],['Basque cheesecake, 6 in',3200],['Triple chocolate cookies, box of 6',1750],['Assorted truffles, box of 9',1600],['Chocolate coated dates, box of 12',1900],['Latex balloons, bunch of 10',1200],['Photo mug, photo sent on WhatsApp',1500],['Fresh flowers, small bunch',1800],['Greeting card with your note',300]];
const SAMPLE={cushion:'photo-cushion',frame:'photo-frame-with-message'};
if(window.FUDJ_CATALOGUE&&window.FUDJ_CATALOGUE_UI)FUDJ_CATALOGUE.products.forEach((p,i)=>P.push(FUDJ_CATALOGUE_UI.storefrontProduct(p,i)));
const SHOPP=P.filter(p=>p.c!=='service');
const LIVE_SHOPP=SHOPP.filter(p=>!p.launch);
const canSell=p=>!window.FUDJ_CATALOGUE_UI||FUDJ_CATALOGUE_UI.canPurchase(p);
const FONTS={script:['Script','normal','700','"Dancing Script",cursive'],hand:['Handwritten','normal','600','Caveat,cursive'],elegant:['Elegant','italic','600','"Playfair Display",Georgia,serif'],modern:['Bold','normal','600','"Playfair Display",Georgia,serif'],clean:['Clean','normal','600','"Plus Jakarta Sans",system-ui,sans-serif'],urdu:['Urdu','normal','600','"Noto Nastaliq Urdu",serif']};
const COLS=[['','Design colour'],['#2a160e','Cocoa'],['#c8102e','Red'],['#1d4ed8','Blue'],['#b8860b','Gold'],['#ffffff','White']];
const BCOL={'Rainbow':['#ff595e','#ffca3a','#8ac926','#1982c4','#6a4c93'],'Pastel':['#ffc8dd','#bde0fe','#cdb4db','#ffafcc','#a2d2ff'],'Gold and white':['#e9c46a','#ffffff','#d4a24c'],'Pink and white':['#ff8fab','#ffffff','#ffc2d1'],'Blue and white':['#4dabf7','#ffffff','#a5d8ff']};
const OCC=[
 ['Birthday','Happy birthday! Wishing you the sweetest year yet.','M12 3v4M9 7h6M6 12h12v8H6z','acc-bday'],
 ['Anniversary','Happy anniversary to you both.','M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z','acc-anni'],
 ['Wedding','Mubarak on your nikah. Wishing you a lifetime of sweetness.','M4 20h16M7 20V10l5-6 5 6v10','acc-wed'],
 ['Engagement','Congratulations on your engagement.','M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.2A4 4 0 0 1 19 11c0 5.6-7 10-7 10z','acc-eng'],
 ['Newborn','Welcome, little one.','M12 3a4 4 0 0 1 4 4c0 3-4 6-4 6S8 10 8 7a4 4 0 0 1 4-4zM5 21h14','acc-baby'],
 ['Congratulations','Congratulations, you did it!','M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z','acc-cong'],
 ['Graduation','You did it. Proud of you.','M2 10l10-5 10 5-10 5zM6 12v5c3 2 9 2 12 0v-5','acc-grad'],
 ['Thank you','Thank you, this one is for you.','M4 12l5 5L20 6','acc-thx'],
 ['Sorry','I am sorry. Can we start again over cake?','M8 15s1.5-2 4-2 4 2 4 2M9 9h.01M15 9h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z','acc-apo'],
 ['Get well','Get well soon. Thinking of you.','M12 5v14M5 12h14','acc-well'],
 ['Ramadan','Ramadan Mubarak.','M12 3a7 7 0 1 0 7 9 6 6 0 1 1-7-9z','acc-ram'],
 ['Eid','Eid Mubarak from all of us.','M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z','acc-eid'],
 ["Mother's Day",'For Ammi, with love.','M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z','acc-mom'],
 ["Father's Day",'For Abbu, with love.','M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z','acc-dad'],
 ['Corporate','With thanks from our team.','M4 7h16v12H4zM9 7V5h6v2','acc-corp']
];
const QMSG={
 Birthday:['Happy birthday! Wishing you the sweetest year yet.','سالگرہ مبارک ہو۔ آپ کا دن میٹھا ہو۔'],
 Anniversary:['Happy anniversary to you both.','سالگرہ مبارک۔ ہمیشہ خوش رہیں۔'],
 Eid:['Eid Mubarak from all of us.','عید مبارک۔'],
 'Thank you':['Thank you, this one is for you.','شکریہ۔ یہ آپ کے لیے ہے۔']
};
const BUDGET=[['1000','Under Rs 1,000','Slices, cards, balloons',0,1000],['2500','Under Rs 2,500','Cakes, cookies, mugs',0,2500],['5000','Under Rs 5,000','Bigger cakes and boxes',0,5000],['luxe','Rs 5,000 and up','Baskets and grand cakes',5000,1e9]];
const REC=[['her','For her','M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z',['velvet','strawcheese','basque','shortcake','h-classic','b-bouquet','ph-cushion','ch-truffle','card-rose','card-wreath']],['him','For him','M12 3l2.500 5.500L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.500-.500z',['fudge','candles','caramel','cookies','giftbox','ph-mug','ch-bark','card-stars']],['kids','For kids','M12 3a5 5 0 0 1 5 5c0 3-2.500 6-5 6s-5-3-5-6a5 5 0 0 1 5-5zM12 14v7',['drip','fudge','cookies','b-latex','b-num','h-classic','card-kids','card-balloon']],['parents','For parents','M4 11l8-7 8 7v9H4zM10 20v-5h4v5',['tres','caramel','basque','shortcake','ch-dates','ph-frame','h-eid','card-botanic']],['team','For colleagues and teachers','M4 7h16v12H4zM9 7V5h6v2',['cookies','lotus','giftbox','tres','ch-bark','ch-truffle','card-botanic','card-terrazzo']]];
const COMBOS=[['Birthday surprise',[['fudge',0],['b-latex',0],['x-candles',0]]],['Anniversary evening',[['velvet',0],['b-foil',1],['ch-truffle',0]]],['Thank you box',[['cookies',1],['ch-bark',0],['tres',0]]],['Get well soon',[['shortcake',0],['b-bouquet',0]]],['Eid at home',[['tres',1],['ch-dates',0]]]];
const ZONES=[
 {id:'near',label:'Near Zone · dispatched from Johar Town',feeHint:'Rs 200',areas:[
  ['Johar Town',200],['Faisal Town',200],['Model Town',200],['Township',200],['Garden Town',200],['Wapda Town',200],
  ['PIA Housing Society',200],['PCSIR Phase 1 & 2',200],['Revenue Society',200],['Airline Society',200],
  ['Architect Engineers Society',200],['NFC Housing Society',200],['Mustafa Town',200],['Allama Iqbal Town',200],
  ['Sabzazar',200],['Green Town',200],['Kot Lakhpat',200]
 ]},
 {id:'mid',label:'Central Zone · dispatched from Johar Town',feeHint:'Rs 250–300',areas:[
  ['Valencia Town',250],['Gulberg I–III & Liberty',250],['Muslim Town',250],['Ichhra',250],['Shadman',250],
  ['Samanabad',250],['Canal View',250],['EME Society',300],['Thokar Niaz Baig',250],['Cavalry Ground',300],
  ['DHA Phases 1–5',300],['Cantt',300],['GOR & Mall Road',300],['Khayaban-e-Amin',300],['Izmir Town',300],
  ['Jubilee Town',300],['Tariq Gardens',250]
 ]},
 {id:'far',label:'Extended Zone · dispatched from Johar Town',feeHint:'Rs 350–400',areas:[
  ['DHA Phases 6–8',350],['Askari I–XI',350],['Bahria Town',400],['Bahria Orchard',400],['Lake City',350],
  ['State Life Housing Society',350],['Sui Gas Society',350],['Dream Gardens',350],['Park View City',400],['Paragon City',400]
 ]}
];
const AREAS=ZONES.flatMap(z=>z.areas.map(a=>a[0]));
const FEE=Object.fromEntries(ZONES.flatMap(z=>z.areas));
const LEGACY_AREA={DHA:'DHA Phases 1–5',Gulberg:'Gulberg I–III & Liberty',Valencia:'Valencia Town'};
const canonArea=a=>{const n=LEGACY_AREA[a]||a;return FEE[n]!=null?n:'Johar Town'};
const feeOf=a=>FEE[canonArea(a)];
const areaOptions=sel=>ZONES.map(z=>`<optgroup label="${esc(z.label)} · ${esc(z.feeHint)}">${z.areas.map(([a])=>`<option ${canonArea(sel)===a?'selected':''}>${esc(a)}</option>`).join('')}</optgroup>`).join('');
const areaButtons=sel=>ZONES.map(z=>`<div class="azone"><b>${esc(z.label)}</b><small>${esc(z.feeHint)}</small></div>${z.areas.map(([a,f])=>`<button data-area="${esc(a)}" class="${canonArea(sel)===a?'on':''}">${esc(a)}<small class="muted" style="font-weight:400">&nbsp;${rs(f)}</small></button>`).join('')}`).join('');
const FREE=4000, CUT=14, MIDFEE=600, EXPFEE=400, CODE='FUDJ10';
const SLOTS=[['12 to 2 PM',12],['2 to 4 PM',14],['4 to 6 PM',16],['6 to 8 PM',18],['8 to 10 PM',20]];
const BSLOT=['7 to 9 AM','9 to 11 AM'];
const BUNS=[['Slider','2.5 in','30 g','12'],['Burger','4 in','60 g','6, 12, 24'],['Burger','5 in','85 g','6, 12'],['Hot dog','6 in','70 g','6, 12']];
const TRUST=[['M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z','Same day if you order by 2 PM'],['M3 7h13v10H3zM16 10h4l1 3v4h-5','Free delivery over Rs 4,000'],['M4 7h16v13H4zM4 7l8 6 8-6','Free card with every gift'],['M3 5h18v15H3zM3 10h18M8 3v4M16 3v4','Order up to 90 days ahead'],['M3 10h18M5 6h14v12H5z','Secure Shopify Checkout']];
const FAQ=[
 ['Which areas do you deliver to?','Lahore delivery zones are dispatched from Johar Town: Near Zone, Central Zone and Extended Zone. We use scheduled time slots, and travel time depends on traffic and zone. Fees are Rs 200, Rs 250–300 or Rs 350–400, and delivery is free over Rs 4,000.'],
 ['What is the latest I can order for today?','Order by 2 PM for a same-day slot. Express delivery within 3 hours runs from 9 AM to 5 PM. Midnight delivery can be ordered until 8 PM. Bread orders close at 6 PM for the next morning.'],
 ['Can I order weeks ahead?','Yes. Pick any date up to 90 days ahead on the calendar at checkout. Fully booked days and slots are greyed out. Save birthdays in the Birthday planner and we remind you before each one.'],
 ['Can I send a cake to someone else?','Yes. At checkout choose "Send as a gift", add their name, number and address, and write your note. We print it on a card. Tick "Keep it a surprise" and the rider will not call them ahead.'],
 ['How do photo mugs and cushions work?','Upload a photo on the product page, or send it on WhatsApp after you order. We check every print and send you a picture before it goes out.'],
 ['How can I pay?','After you fill in delivery details here, you continue to FUDJ Bakers on Shopify to choose cash on delivery, card, or bank transfer. People abroad can pay by card when they send a gift to family in Lahore.'],
 ['Do I need an account?','No. You check out as a guest with your phone number. Your last order is saved on this device so you can order it again in one tap.'],
 ['Can I change or cancel?','Cakes up to 4 hours before your slot. Bread until 6 PM the day before. Message us on WhatsApp with your order number.'],
 ['Do you make custom cakes?','Yes, with 48 hours notice. Send the design, size and date on WhatsApp and we confirm the price.'],
 ['How does decoration pricing work?','Decoration is Rs 5,000 for setup, plus supplies at actual cost. We share receipts and wait for your approval before buying supplies. Full setups need 24 hours notice.']
];
const RELS=['Mother','Father','Wife','Husband','Daughter','Son','Sister','Brother','Grandparent','Friend','Colleague','Other'];
const REMS={'7':'7 days before','3':'3 days before','1':'1 day before','0':'on the day'};
const STATUS=['Order confirmed','Preparing','Packed','Assigned to rider','Out for delivery','Delivered'];
const STCLS=['s-new','s-confirmed','s-baking','s-baking','s-out','s-delivered'];
const NEXTL=['Start preparing','Mark packed','Assign rider','Send out','Mark delivered',''];
const STAGES=[['Order confirmed','We have your order and the slot.'],['Preparing','The kitchen is making your order fresh.'],['Packed','Checked, boxed and ready for the rider.'],['Assigned to rider','A rider has the order.'],['Out for delivery','On the way to the address.'],['Delivered','Handed over.']];
const payName={cod:'Cash on delivery',bank:'Bank transfer',wallet:'JazzCash or Easypaisa',card:'Card'};

/* ---------- state ---------- */
const blankCo=()=>({gift:true,f:{},date:'',slot:'',pay:'bank',code:'',card:''});
const blank=()=>({cart:[],area:'Johar Town',occ:'',co:blankCo(),orders:[],sel:{},opt:{},st:{},rcpt:{},fav:[],planning:null,fx:'PKR',
 plan:[{id:'s1',name:'Ammi',rel:'Mother',occ:'Birthday',md:md(addDays(6)),rem:'3',wa:true,sample:1},{id:'s2',name:'Sara and Ali',rel:'Friend',occ:'Anniversary',md:md(addDays(24)),rem:'7',wa:true,sample:1}]});
let S=blank();
try{const o=JSON.parse(localStorage.getItem('fudj5')||localStorage.getItem('fudj4')||'null');if(o&&Array.isArray(o.cart))S=Object.assign(blank(),o)}catch(e){}
S.cart=(S.cart||[]).filter(l=>{const p=P.find(x=>x.id===l.id);return !p||canSell(p)});
S.area=canonArea(S.area);
if(S.co&&S.co.f&&S.co.f.area)S.co.f.area=canonArea(S.co.f.area);
function sanitizeSavedDates(){
 const today=pktTodayIso();
 if(S.co&&S.co.date&&(!isIsoDate(S.co.date)||S.co.date<today)){S.co.date='';S.co.slot=''}
 if(S.planning&&S.planning.date&&(!isIsoDate(S.planning.date)||S.planning.date<today))S.planning=null;
 (S.cart||[]).forEach(l=>{if(l.decor&&l.decor.date&&(!isIsoDate(l.decor.date)||l.decor.date<today))l.decor.date=''});
}
sanitizeSavedDates();
const save=()=>{S.area=canonArea(S.area);sanitizeSavedDates();try{localStorage.setItem('fudj5',JSON.stringify(S))}catch(e){}};
save();
window.claude?.hot?.snapshot?.(()=>S);
/* ---------- file saves through the viewer ---------- */
let DL=null;try{const u=window.claude&&window.claude.use;if(u)Promise.resolve(window.claude.use('downloads')).then(d=>{DL=d}).catch(()=>{})}catch(e){}
const dataBlob=u=>{const [h,b]=u.split(',');const bin=atob(b);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:(h.match(/data:([^;]+)/)||[])[1]||'image/png'})};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[download]');if(!a||!DL)return;const href=a.getAttribute('href')||'';if(!href.startsWith('data:'))return;e.preventDefault();
 DL.save({filename:a.getAttribute('download'),data:dataBlob(href)}).then(()=>toast('Card file saved')).catch(err=>{const c=err&&err.code;if(c==='declined')return;toast(c==='rate_limited'?'One moment, then try again':c==='host_unavailable'?'Open this page on a computer to save the file':'This view cannot save files')})},true);


const img=k=>k==='mug'?'img/mug.jpg':'img/'+k+'.webp';
const byId=id=>P.find(p=>p.id===id);
const minP=p=>Math.min(...p.sz.map(s=>s[1]));
const hourNow=()=>{try{const parts=new Intl.DateTimeFormat('en-GB',{timeZone:PKT,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const h=+((parts.find(p=>p.type==='hour')||{}).value),m=+((parts.find(p=>p.type==='minute')||{}).value);return (h%24)+m/60}catch(e){const d=new Date();return d.getHours()+d.getMinutes()/60}};
const icon=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const CALI='M3 5h18v15H3zM3 10h18M8 3v4M16 3v4';
function photoMock(p,photo,text){
 const ph=photo?`<img src="${photo}" alt="Your photo">`:`<span>Your photo here</span>`,tx=text?`<div class="tx">${esc(text)}</div>`:'';
 if(p.photo==='mug')return `<div class="mock mug"><img src="${img('mug')}" alt="White mug"><div class="pz">${ph}</div>${tx}</div>`;
 if(p.photo==='cushion')return `<div class="mock cush"><div class="pillow"><div class="pz">${ph}</div>${tx}</div></div>`;
 return `<div class="mock frm"><div class="frame"><div class="pz">${ph}</div>${tx}</div></div>`;
}
const fstyle=(f,col)=>{const x=FONTS[f]||FONTS.script;return `font-style:${x[1]};font-weight:${x[2]};font-family:${x[3].replace(/"/g,"'")}${col?';color:'+col:''}`};
const DECO={},DECOG={};
function deco(t){
 if(DECO[t]!==undefined)return DECO[t];
 let h=seed(t,'x');const rnd=()=>{h=(h*1103515245+12345)>>>0;return (h>>>8)/16777216};const f=n=>n.toFixed(2);
 let g='';
 const sprig=(x,y,a,len,c)=>{let o=`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0Q${len/2} -2.5 ${len} 0" stroke="${c}" stroke-width=".5" fill="none"/>`;for(let i=1;i<8;i++){const px=len*i/8;o+=`<ellipse cx="${f(px)}" cy="-1.9" rx="2.1" ry="1.2" fill="${c}" opacity=".9" transform="rotate(-32 ${f(px)} -1.9)"/><ellipse cx="${f(px+1)}" cy="1.9" rx="2.1" ry="1.2" fill="${c}" opacity=".7" transform="rotate(32 ${f(px+1)} 1.9)"/>`}return o+'</g>'};
 if(t==='t-wreath'){for(let i=0;i<30;i++){const a=i/30*Math.PI*2,x=30+17*Math.cos(a),y=38+17*Math.sin(a),d=a*180/Math.PI+90+(i%2?28:-28);g+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="1.2" ry="3.1" fill="${i%2?'#7a9a6b':'#a3bf8f'}" transform="rotate(${f(d)} ${f(x)} ${f(y)})"/>`}
  [[0.2,'#f4a6b8'],[1.25,'#f7c59f'],[2.3,'#e98aa0'],[3.35,'#f4a6b8'],[4.4,'#f7c59f'],[5.45,'#e98aa0']].forEach(([a,c])=>{const x=30+17*Math.cos(a),y=38+17*Math.sin(a);for(let k=0;k<5;k++){const b=k/5*Math.PI*2;g+=`<circle cx="${f(x+1.3*Math.cos(b))}" cy="${f(y+1.3*Math.sin(b))}" r="1.4" fill="${c}"/>`}g+=`<circle cx="${f(x)}" cy="${f(y)}" r=".9" fill="#fff1c9"/>`})}
 else if(t==='t-botanic'){g=sprig(-1,4,32,30,'#6f8f6a')+sprig(4,-1,62,18,'#9db697')+sprig(61,76,212,30,'#7d9c77')+sprig(56,81,242,18,'#a9c1a2')}
 else if(t==='t-cake'){g=`<ellipse cx="30" cy="70" rx="21" ry="2.6" fill="#ead6c6"/><rect x="13" y="55" width="34" height="15" rx="1.6" fill="#f6b8c6"/><rect x="18.5" y="45" width="23" height="11" rx="1.6" fill="#fde8d6"/><path d="M13 57q2 3.4 4 0q2 4.4 4 0q2 3 4 0q2 4.4 4 0q2 3.4 4 0q2 4.4 4 0q2 3 4 0q2 4 4 0q1 2 2 0V55H13z" fill="#7a3e2b"/><path d="M18.5 47q2 2.6 4 0q2 3.4 4 0q2 2.6 4 0q2 3.4 4 0q2 2.6 4 0q1.25 2 2.5 0V45h-23z" fill="#f6b8c6"/>`;
  [[23,'#7cc6f2'],[30,'#ffd166'],[37,'#ff8fab']].forEach(([x,c])=>{g+=`<rect x="${x-.7}" y="38" width="1.4" height="7" rx=".5" fill="${c}"/><path d="M${x} 33.6q1.4 2 0 3.6q-1.4-1.6 0-3.6z" fill="#ffb703"/><circle cx="${x}" cy="35.8" r="2.6" fill="#ffd16633"/>`});
  for(let i=0;i<14;i++){const x=16+rnd()*27,y=61+rnd()*6;g+=`<rect x="${f(x)}" y="${f(y)}" width="1.2" height=".45" rx=".2" fill="${['#ffffff','#7cc6f2','#ffd166','#2a9d8f'][i%4]}" transform="rotate(${Math.round(rnd()*180)} ${f(x+.6)} ${f(y+.2)})"/>`}}
 else if(t==='t-balloon'){const B=[[18,14,'#ff8fab'],[30,10,'#7cc6f2'],[42,15,'#ffd166'],[24,24,'#8ac926'],[37,25,'#b197fc']];B.forEach(([x,y])=>{g+=`<path d="M${x} ${y+6.5}Q${(x+30)/2} ${y+14} 30 44" stroke="#9a8b84" stroke-width=".3" fill="none"/>`});B.forEach(([x,y,c])=>{g+=`<ellipse cx="${x}" cy="${y}" rx="5.2" ry="6.4" fill="${c}"/><ellipse cx="${x-1.8}" cy="${y-2.6}" rx="1.3" ry="2" fill="#ffffff8c" transform="rotate(-25 ${x-1.8} ${y-2.6})"/><path d="M${x-.9} ${y+6.6}h1.8l-.9-1z" fill="${c}"/>`});g+=`<path d="M28.6 44.5q1.4-1.2 2.8 0l-1.4 1.6z" fill="#e76f51"/>`}
 else if(t==='t-mehndi'){const c='#f1cf7c';g=`<rect x="2.5" y="2.5" width="55" height="75" fill="none" stroke="${c}" stroke-width=".35"/><rect x="3.8" y="3.8" width="52.4" height="72.4" fill="none" stroke="${c}" stroke-width=".2"/><circle cx="30" cy="26" r="3" fill="none" stroke="${c}" stroke-width=".4"/><circle cx="30" cy="26" r="6.5" fill="none" stroke="${c}" stroke-width=".35"/><circle cx="30" cy="26" r="1" fill="${c}"/>`;
  for(let i=0;i<16;i++){const a=i/16*360;g+=`<ellipse cx="30" cy="15.5" rx="1.6" ry="3.8" fill="none" stroke="${c}" stroke-width=".35" transform="rotate(${a} 30 26)"/>`}
  for(let i=0;i<32;i++){const a=i/32*Math.PI*2;g+=`<circle cx="${f(30+15.2*Math.cos(a))}" cy="${f(26+15.2*Math.sin(a))}" r="${i%2?.35:.6}" fill="${c}"/>`}
  for(let i=0;i<8;i++){const a=i/8*360+11.25;g+=`<path d="M30 4.6q1.4 2 0 3.6q-1.4-1.6 0-3.6z" fill="${c}" transform="rotate(${a} 30 26)"/>`}}
 else if(t==='t-lantern'){const c='#f1cf7c';for(let i=0;i<18;i++){const x=rnd()*60,y=rnd()*60,r=.25+rnd()*.5;g+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" opacity="${f(.4+rnd()*.5)}"/>`}
  const L=(x,top,s)=>`<path d="M${x} 0V${top}" stroke="${c}" stroke-width=".3"/><g transform="translate(${x} ${top}) scale(${s})"><path d="M-2 0h4l1 2h-6z" fill="${c}"/><path d="M-4 2h8l2 6-2 10h-8l-2-10z" fill="#f4b860" opacity=".9" stroke="${c}" stroke-width=".4"/><path d="M-2 2v16M2 2v16M-6 8h12" stroke="#b57a2a" stroke-width=".3" opacity=".7"/><circle cx="0" cy="9" r="2.2" fill="#fff3c4"/><path d="M-3 18h6l-1 2h-4z" fill="${c}"/><path d="M0 20v2.5" stroke="${c}" stroke-width=".4"/></g>`;
  g+=L(16,9,1)+L(44,4,1.15)+L(30,16,.75)+`<path d="M49 30a4 4 0 1 1-2.4-6.6a3.2 3.2 0 1 0 2.4 6.6z" fill="${c}"/>`}
 else if(t==='t-stars'){for(let i=0;i<46;i++){const x=rnd()*60,y=rnd()*80,r=.18+rnd()*.55;g+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${i%5?'#ffffff':'#f1cf7c'}" opacity="${f(.45+rnd()*.55)}"/>`}
  [[12,16,2.4],[47,22,1.8],[44,62,2.2],[14,60,1.5]].forEach(([x,y,s])=>{g+=`<path transform="translate(${x} ${y}) scale(${s})" d="M0-1.6Q.2-.2 1.6 0Q.2.2 0 1.6Q-.2.2-1.6 0Q-.2-.2 0-1.6z" fill="#f1cf7c"/>`})}
 else if(t==='t-water'){[[10,12,20,'#ffcad4'],[52,18,17,'#cde7ff'],[50,70,22,'#ffe5b4'],[8,70,15,'#d8f3dc'],[32,40,9,'#f9dcee']].forEach(([x,y,r,c])=>{g+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".75"/><circle cx="${x+r*.25}" cy="${y-r*.2}" r="${f(r*.6)}" fill="${c}" opacity=".6"/>`})}
 else if(t==='t-terrazzo'){const C=['#e76f51','#2a9d8f','#e9c46a','#f4a261','#264653','#e5989b'];for(let i=0;i<46;i++){const x=rnd()*60,y=rnd()*80;if(x>8&&x<52&&y>27&&y<53)continue;const r=.8+rnd()*1.8,k=3+Math.floor(rnd()*3);let pts=[];for(let j=0;j<k;j++){const a=j/k*Math.PI*2+rnd();pts.push(f(x+r*Math.cos(a))+','+f(y+r*Math.sin(a)))}g+=`<polygon points="${pts.join(' ')}" fill="${C[i%C.length]}" opacity=".85"/>`}g+=`<rect x="9" y="28" width="42" height="24" rx="2.5" fill="#fffaf3"/>`}
 else if(t==='t-heart'){g=`<path d="M30 42C22 36 15.5 30.5 15.5 24C15.5 19.2 19 15.8 23.2 15.8C26.3 15.8 28.6 17.6 30 20.2C31.4 17.6 33.7 15.8 36.8 15.8C41 15.8 44.5 19.2 44.5 24C44.5 30.5 38 36 30 42Z" stroke="#d1495b" stroke-width=".9" fill="none" stroke-linejoin="round"/><path d="M3 47C12 47 20 44 26 39.2M34 39.2C40 44 48 47 57 47" stroke="#d1495b" stroke-width=".7" fill="none" stroke-linecap="round"/><path d="M21 21.5q1.5-2 3.5-1.6" stroke="#d1495b" stroke-width=".6" fill="none" stroke-linecap="round" opacity=".6"/>`}
 DECOG[t]=g;DECO[t]=g?`<svg class="deco" viewBox="0 0 60 80" aria-hidden="true">${g}</svg>`:'';return DECO[t];
}
function cardFront(tpl,d={}){
 if(d.thumb)return `<div class="art cardart studioart"><div class="cf"><img class="thf" src="${d.thumb}" alt=""></div></div>`;
 const st=fstyle(d.font,d.col);
 return `<div class="art cardart ${tpl}"><div class="cf${d.photo?' hasph':''}">${deco(tpl)}${d.photo?`<div class="cph"><img src="${d.photo}" alt=""></div>`:''}<span style="${st}">${esc(d.front??'')}</span>${d.to?`<em style="${st}">for ${esc(d.to)}</em>`:''}</div></div>`;
}
function cardInside(d={},msg=''){
 if(d.thumbIn)return `<div class="art cardart studioart"><div class="cf"><img class="thf" src="${d.thumbIn}" alt=""></div></div>`;
 return `<div class="art cardart inside2"><div class="cf"><p style="${fstyle(d.font)}">${d.to?'Dear '+esc(d.to)+',<br>':''}${msg?esc(msg).replace(/\n/g,'<br>'):'<span class="muted">Your message shows here.</span>'}${d.from?'<br><br>'+esc(d.from):''}</p></div></div>`;
}
function cakeView(p,msg){return `<div class="cakev">${pic(p)}${msg?`<div class="plq"><span>${esc(msg)}</span></div>`:''}</div>`}
function balloonsSvg(bl){
 const it=[];
 bl.forEach(({p,l})=>{
  if(p.id==='b-latex'){const c=BCOL[l.opt]||BCOL.Rainbow;for(let i=0;i<(l.si?9:7);i++)it.push({k:'o',c:c[i%c.length]})}
  else if(p.id==='b-bouquet'){const c=BCOL.Pastel;for(let i=0;i<(l.si?8:5);i++)it.push({k:'o',c:c[i%c.length]})}
  else if(p.id==='b-foil'){const sh=l.opt||'Red heart';for(let i=0;i<(l.si?3:1);i++)it.push({k:sh.includes('heart')?'h':'s',c:sh.startsWith('Red')?'#e0284f':sh.startsWith('Pink')?'#ff6fa3':sh.startsWith('Gold')?'#e2b33c':'#c9ced6'})}
  else if(p.id==='b-num')it.push({k:'n',t:(l.msg||'21').slice(0,2)});
 });
 if(!it.length)return '';
 const nums=it.filter(x=>x.k==='n'),oth=it.filter(x=>x.k!=='n').slice(0,14),n=oth.length;
 let str='',sh='';
 oth.forEach((b,i)=>{const x=n===1?50:9+82*i/(n-1),y=11+((i*37)%3)*7;str+=`<path d="M${x} ${y+7.5}Q${(x+50)/2} ${y+24} 50 60" stroke="#8d7b72" stroke-width=".3" fill="none"/>`;
  if(b.k==='o')sh+=`<ellipse cx="${x}" cy="${y}" rx="6" ry="7.4" fill="${b.c}" stroke="#0000001f" stroke-width=".35"/><ellipse cx="${x-2}" cy="${y-3}" rx="1.6" ry="2.4" fill="#ffffff88" transform="rotate(-25 ${x-2} ${y-3})"/><path d="M${x-1} ${y+7.8}h2l-1-1.2z" fill="${b.c}"/>`;
  else if(b.k==='h')sh+=`<path transform="translate(${x-7} ${y-7}) scale(.14)" d="M50 88C20 66 6 50 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 18-14 34-44 56z" fill="${b.c}"/>`;
  else sh+=`<polygon transform="translate(${x} ${y})" points="0,-7.5 2,-2.4 7.4,-2.3 3.2,1 4.6,6.3 0,3.3 -4.6,6.3 -3.2,1 -7.4,-2.3 -2,-2.4" fill="${b.c}" stroke="#0000002a" stroke-width=".3"/>`;
 });
 nums.forEach((b,i)=>{const x=50+(i-(nums.length-1)/2)*24;str+=`<path d="M${x} 34 L50 60" stroke="#8d7b72" stroke-width=".3"/>`;sh+=`<text x="${x}" y="33" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-weight="900" font-size="24" fill="#e2b33c" stroke="#a8761c" stroke-width=".5">${esc(b.t)}</text>`});
 return `<svg class="bsvg" viewBox="0 0 100 62" aria-hidden="true">${str}${sh}</svg>`;
}
function giftScene(items,o={}){
 const L=items.map(l=>({l,p:byId(l.id)})).filter(x=>x.p&&!x.p.bread);
 if(!L.length)return '';
 const pick=cs=>L.find(x=>cs.includes(x.p.c));
 let hero=pick(['cakes'])||pick(['sweets'])||pick(['hampers'])||pick(['boxes','cookies','choc']);
 const bl=L.filter(x=>x.p.c==='balloons');
 const rest=L.filter(x=>x!==hero&&x.p.c!=='balloons'&&x.p.id!=='x-knife');
 if(!hero&&rest.length)hero=rest.shift();
 const tile=({p,l})=>{
  if(CARDS.includes(p.id))return `<div class="st card">${cardFront(p.art,l.design||{front:p.at})}</div>`;
  if(p.photo)return `<div class="st sq">${photoMock(p,l.photo,l.msg)}</div>`;
  if(l.buy)return `<div class="st sq">${l.photo?`<img src="${l.photo}" alt="">`:art(p)}<small>Bought for you: ${esc(l.buy.what.length>34?l.buy.what.slice(0,32)+'…':l.buy.what)}</small></div>`;
  return `<div class="st sq">${pic(p)}<small>${esc(p.n)}</small></div>`;
 };
 const tiles=rest.map(tile);
 if(!rest.some(x=>CARDS.includes(x.p.id))){
  if(o.card)tiles.unshift(`<div class="st card">${cardFront(byId(o.card).art,{front:byId(o.card).at})}</div>`);
  else if(o.note)tiles.unshift(`<div class="st card"><div class="art cardart plaincard"><div class="cf"><span>${esc(o.note.length>60?o.note.slice(0,58)+'…':o.note)}</span></div></div></div>`);
 }
 const shown=tiles.slice(0,4),more=tiles.length-shown.length;
 const heroHtml=hero?(hero.p.msg?cakeView(hero.p,hero.l.msg):hero.p.photo?photoMock(hero.p,hero.l.photo,hero.l.msg):pic(hero.p)):'';
 return `<div class="scene${bl.length?' hasb':''}">${balloonsSvg(bl)}${hero?`<div class="hero${hero.p.photo?' sqh':''}">${heroHtml}</div>`:''}${shown.map((t,i)=>`<div class="slot s${i}">${t}</div>`).join('')}${more>0?`<div class="more">+${more} more</div>`:''}${o.cap?`<div class="cap">${o.cap}</div>`:''}</div>`;
}
function art(p){
 if(CARDS.includes(p.id))return cardFront(p.art,{front:p.at});
 if(p.art==='num')return `<div class="art numart"><span>21</span></div>`;
 if(p.art==='bag')return `<div class="art bagart"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M14 22h32l-2.5 28h-27z" fill="#ff7420"/><path d="M23 22v-4a7 7 0 0 1 14 0v4" stroke="#2a160e" stroke-width="2.2" fill="none"/><path d="M24 35l4.5 4.5L37 31" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
 if(p.art==='heart')return `<div class="art heartart"><svg viewBox="0 0 100 124" aria-hidden="true"><path d="M50 88C20 66 6 50 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 18-14 34-44 56z" fill="#e0284f"/><path d="M50 88q-5 16 4 34" stroke="#9a8b84" stroke-width="1.5" fill="none"/><ellipse cx="31" cy="27" rx="9" ry="5" fill="#ffffff66" transform="rotate(-32 31 27)"/></svg></div>`;
 if(p.photo&&!p.img)return photoMock(p,img(SAMPLE[p.photo]),'');
 if(p.art==='pack')return `<div class="art pack" style="--c:${p.col}"><div class="box"><i></i><div class="lb"><b>FUDJ</b><small>${esc(p.pk)}</small></div></div></div>`;
 return `<div class="art"><span class="ico">${icon(p.ic||'M4 4h16v16H4z')}</span></div>`;
}
const pic=p=>p.launch&&window.FUDJ_CATALOGUE_UI?FUDJ_CATALOGUE_UI.mediaHtml(p,esc):p.img?`<img src="${img(p.img)}" alt="${esc(p.n)}" loading="lazy"${p.pos?` style="object-position:${p.pos}"`:''}>`:art(p);
const thumb=p=>p.launch?pic(p):p.img?`<img src="${img(p.img)}" alt=""${p.pos?` style="object-position:${p.pos}"`:''}>`:`<div class="tha">${art(p)}</div>`;
const lineThumb=l=>l.design?`<div class="tha">${cardFront(l.design.tpl,l.design)}</div>`:l.photo?`<img src="${l.photo}" alt="">`:thumb(byId(l.id));

let toastT;
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),2200)}

/* ---------- cart model ---------- */
const optOf=id=>{const p=byId(id);return p.opt?(S.opt[id]||p.opt[1][0]):''};
const keyOf=(id,size,opt)=>id+'|'+size+(opt?'|'+opt:'');
const lineOf=(id,size,opt=optOf(id))=>S.cart.find(l=>l.key===keyOf(id,size,opt));
const lineTotal=l=>l.price*l.qty;
const sub=()=>S.cart.reduce((s,l)=>s+lineTotal(l),0);
const count=()=>S.cart.reduce((s,l)=>s+l.qty,0);
const hasBread=()=>S.cart.some(l=>byId(l.id)?.bread);
const onlyBread=()=>S.cart.length>0&&S.cart.every(l=>byId(l.id)?.bread);
function bump(){const b=$('#cartBtn');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function setQty(id,si,qty,msg){
 const p=byId(id),size=p.sz[si][0],opt=optOf(id);let l=lineOf(id,size,opt);
 if(!l&&qty>0){l={key:keyOf(id,size,opt),id,si,size,price:p.sz[si][1],qty:0,msg:'',opt};S.cart.push(l)}
 if(!l)return;
 l.qty=qty;if(msg!==undefined)l.msg=msg;
 if(l.qty<1)S.cart=S.cart.filter(x=>x!==l);
 save();refreshCart();
}
function addOne(id,si,n=1,msg){const p=byId(id);if(!p||!canSell(p)){toast(window.FUDJ_CATALOGUE_UI?FUDJ_CATALOGUE_UI.COMING_SOON:'This item is not available yet.');return}const l=lineOf(id,p.sz[si][0]);setQty(id,si,(l?l.qty:0)+n,msg);bump();if(n>0)pixel('AddToCart',{content_ids:[id],content_name:p.n,value:p.sz[si][1],currency:'PKR'})}
function pushLine(o){S.cart.push(Object.assign({key:o.id+'|'+Date.now(),qty:1,msg:'',opt:''},o));save();refreshCart();bump()}

/* ---------- product card ---------- */
function card(p){
 const si=S.sel[p.id]??0,size=p.sz[si][0],custom=p.photo||p.build||p.note,l=custom?null:lineOf(p.id,size);
 const eta=p.launch?'':p.custom||leadOf(p)>=2?'48h notice':p.bread?'Tomorrow 7 AM':(p.x||p.c==='cards')?'':(p.lead?`${p.lead} day notice`:(hourNow()<CUT?'Today':'Tomorrow'));
 const btn=!canSell(p)?`<span class="soon">Coming soon</span>`:p.custom?`<button class="addb" data-go="custom">Design</button>`:p.photo?`<button class="addb" data-go="product-${p.id}">Personalise</button>`:p.build?`<button class="addb" data-go="product-${p.id}">Build</button>`:p.note?`<button class="addb" data-go="product-${p.id}">Design</button>`:l?`<div class="stp"><button data-cdec="${p.id}" aria-label="One less">−</button><span>${l.qty}</span><button data-cinc="${p.id}" aria-label="One more">+</button></div>`:`<button class="addb" data-cadd="${p.id}">Add</button>`;
 return `<article class="pc" data-card="${p.id}">
 <button class="im" data-go="product-${p.id}" aria-label="View ${esc(p.n)}">${pic(p)}${p.tag&&!p.launch?`<span class="tag">${esc(p.tag)}</span>`:''}${eta?`<span class="eta">${eta}</span>`:''}</button><button class="fav${S.fav.includes(p.id)?' on':''}" data-fav="${p.id}" aria-pressed="${S.fav.includes(p.id)}" aria-label="Save ${esc(p.n)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.500-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.500-7 10-7 10z"/></svg></button>
 <div class="bd"><h3 data-go="product-${p.id}">${esc(p.n)}</h3>
 ${p.collection===2&&window.FUDJ_CATALOGUE_UI?`<p class="muted small contents">${esc(FUDJ_CATALOGUE_UI.contentsLine(p))}</p>`:''}
 ${p.sz.length>1?`<div class="szs">${p.sz.map((s,i)=>`<button data-csz="${p.id}" data-i="${i}" class="${i===si?'on':''}" aria-label="${esc(s[0])}">${esc(s[0])}</button>`).join('')}</div>`:''}
 <div class="ft"><span class="pr">${p.collection===2?'<small class="muted">Proposed, not a confirmed offer </small>':''}${p.build||p.custom?'<small class="muted">From </small>':''}${rs(p.sz[si][1])}</span>${btn}</div></div></article>`;
}
function mini(p){
 const inCart=S.cart.some(l=>l.id===p.id),go=p.photo||p.build||p.note;
 return `<div class="mini"><div class="th" data-go="product-${p.id}">${pic(p)}</div><b>${esc(p.n)}</b><small>${rs(p.sz[0][1])}</small>${!canSell(p)?`<span class="soon">Coming soon</span>`:go?`<button class="ghost" data-go="product-${p.id}">${p.note?'Design':'Personalise'}</button>`:inCart?`<button class="on" data-xadd="${p.id}">Added</button>`:`<button data-xadd="${p.id}">Add</button>`}</div>`;
}
function rerenderCard(id){$$(`[data-card="${id}"]`).forEach(el=>{el.outerHTML=card(byId(id))})}
function sortList(list,how){const l=[...list];if(how==='low')l.sort((a,b)=>minP(a)-minP(b));else if(how==='high')l.sort((a,b)=>minP(b)-minP(a));else l.sort((a,b)=>a.pop-b.pop);return l}
const inCat=(p,c)=>c==='all'?true:c==='gifts'?GIFTC.includes(p.c):p.c===c;
const catBtns=cur=>CATS.map(c=>`<button data-cat="${c[0]}" class="${c[0]===cur?'on':''}">${c[1]}</button>`).join('');
const upcoming=()=>S.plan.map(e=>({...e,next:nextOcc(e.md)})).sort((a,b)=>a.next<b.next?-1:a.next>b.next?1:0);

/* ---------- home ---------- */
let homeCat='all';
function renderHome(){
 $('#homeCats').innerHTML=catBtns(homeCat);
 let list=homeCat==='all'?LIVE_SHOPP.filter(p=>!p.x&&!p.bread&&p.c!=='cards'):SHOPP.filter(p=>inCat(p,homeCat));
 list=sortList(list,$('#homeSort').value);if(homeCat==='all')list=list.slice(0,12);
 $('#homeTitle').textContent=homeCat==='all'?'Best sellers':CATS.find(c=>c[0]===homeCat)[1];
 $('#homeGrid').innerHTML=list.map(card).join('')+(homeCat==='all'?`<a class="btn ghost" href="#shop" style="grid-column:1/-1">See all ${LIVE_SHOPP.length} products</a>`:'');
 const o=S.orders[0];
 $('#reorder').innerHTML=o?`<div class="reo">${lineThumb(o.items[0])}<div><b>Order again</b>${o.items.map(l=>l.qty+' × '+esc(byId(l.id).n)).join(', ')}</div><button data-reorder="${o.no}">Add to cart</button></div>`:'';
 const up=upcoming()[0];
 $('#planb').innerHTML=`<div class="planb"><div class="ic">${icon(CALI)}</div><div><b>Birthday &amp; anniversary planner</b>${up?`${esc(up.name)}'s ${esc(up.occ.toLowerCase())} is ${dIn(up.next)}. Order ahead and pick the day on the calendar.`:'Save the dates that matter and order the gift ahead.'}</div><a class="btn" href="#planner">Open planner</a></div>`;
}
function nextSlot(){const h=hourNow();if(h<CUT){const s=SLOTS.find(s=>s[1]>=h+3);if(s)return 'today, '+s[0]}return 'tomorrow, 12 to 2 PM'}
const pkHour=hourNow;
const cutLeft=()=>{const m=Math.floor((CUT-pkHour())*60);return m>0?(m>=60?Math.floor(m/60)+' h ':'')+(m%60)+' min':''};
function dateMinFor(el){
 if(!el)return pktTodayIso();
 if(el.id==='ckWhen')return minDate(2);
 if(el.id==='dDate')return minDate(1);
 return pktTodayIso();
}
function applyDateMins(root=document){
 (root.querySelectorAll?root:document).querySelectorAll('input[type="date"]').forEach(el=>{
  const min=dateMinFor(el);el.min=min;el.setAttribute('min',min);
 });
}
const dateErrKeep={},datePastKeep={};
function dateMsgFor(el){
 if(!el)return PAST_DATE_MSG;
 if(el.id==='ckWhen')return 'Custom cakes need a date at least 48 hours ahead. Past dates cannot be selected.';
 if(el.id==='dDate')return 'Decoration setups need a date at least 24 hours ahead. Past dates cannot be selected.';
 return PAST_DATE_MSG;
}
function showDateErr(el,msg){
 if(!el)return;
 el.classList.add('bad');
 if(el.id){dateErrKeep[el.id]=msg;datePastKeep[el.id]=1}
 const host=el.closest('label')||el.parentElement;
 let err=host&&host.parentElement?host.parentElement.querySelector('.date-err[data-for="'+el.id+'"]'):null;
 if(!err&&el.id)err=document.getElementById(el.id+'Err');
 if(err)err.textContent=msg;
 else toast(msg);
}
function clearDateErr(el){
 if(!el)return;
 el.classList.remove('bad');
 if(el.id){delete dateErrKeep[el.id];delete datePastKeep[el.id]}
 const err=el.id?document.getElementById(el.id+'Err'):null;
 if(err)err.textContent='';
}
function restoreDateErrs(){
 Object.keys(dateErrKeep).forEach(id=>{
  const el=document.getElementById(id),msg=dateErrKeep[id];
  if(el&&msg){el.dataset.past='1';showDateErr(el,msg)}
 });
 Object.keys(datePastKeep).forEach(id=>{
  const el=document.getElementById(id);
  if(el)el.dataset.past='1';
 });
}
function guardDateInput(el,{clamp=true,required=false}={}){
 if(!el)return true;
 applyDateMins(el.parentElement||document);
 const min=el.min||dateMinFor(el);
 const badNative=!!(el.validity&&el.validity.badInput);
 const flagged=el.dataset.past==='1'||!!(el.id&&datePastKeep[el.id]);
 const clamping=+(el.dataset.clampUntil||0)>Date.now();
 const rejectPast=msg=>{showDateErr(el,msg);el.dataset.past='1';if(el.id)datePastKeep[el.id]=1;if(clamp){el.dataset.clampUntil=String(Date.now()+80);el.value=min}return false};
 if(clamping&&flagged&&el.value===min){showDateErr(el,dateMsgFor(el));el.dataset.past='1';return false}
 if(!el.value){
  if(badNative||flagged)return rejectPast(dateMsgFor(el));
  if(required){showDateErr(el,dateMsgFor(el));return false}
  clearDateErr(el);return true;
 }
 if(!isIsoDate(el.value)||el.value<min)return rejectPast(dateMsgFor(el));
 if(flagged&&required){showDateErr(el,dateMsgFor(el));el.dataset.past='1';return false}
 if(flagged&&clamping&&el.value===min){showDateErr(el,dateMsgFor(el));return false}
 delete el.dataset.past;delete el.dataset.clampUntil;if(el.id)delete datePastKeep[el.id];clearDateErr(el);return true;
}
function cartLeadMin(){
 let lead=0;
 if(typeof hasCustomCake==='function'&&hasCustomCake())lead=Math.max(lead,2);
 if((S.cart||[]).some(l=>l.decor||byId(l.id)?.bread))lead=Math.max(lead,1);
 (S.cart||[]).forEach(l=>{const p=byId(l.id);if(p)lead=Math.max(lead,leadOf(p)||0)});
 return minDate(lead);
}
function renderStrip(){
 const cl=cutLeft();
 $('#strip').innerHTML=`<span>Lahore delivery zones from <b>Johar Town</b>: <b>${AREAS.length} areas</b></span>${cl?`<span class="cd">Same-day cutoff in <b>${cl}</b> (order by 2 PM)</span>`:`<span>Same-day cutoff: <b>2 PM</b></span>`}<span>Next slot in <b>${S.area}</b>: <b>${nextSlot()}</b></span><span>Free delivery over <b>${rs(FREE)}</b></span><span>Slots depend on zone and traffic</span>`;
}
function renderStatic(){
 renderStrip();
 $('#favCount').textContent=S.fav.length||'';
 $('#wafab').href=wa('Hi FUDJ, I need help choosing a gift.');
 $('#recRow').innerHTML=REC.map(r=>`<a href="#for-${r[0]}"><i>${icon(r[2])}</i>${r[1]}</a>`).join('');
 $('#budRow').innerHTML=BUDGET.map(b=>`<a href="#budget-${b[0]}"><b>${b[0]==='luxe'?rs(5000)+' and up':'Under '+rs(+b[0])}</b><small>${b[2]}</small></a>`).join('');
 $('#comboRow').innerHTML=COMBOS.map((c,i)=>{const it=c[1].map(([id,si])=>[byId(id),si]);return `<div class="combo"><div class="ths">${it.map(([p])=>`<div>${thumb(p)}</div>`).join('')}</div><h3>${c[0]}</h3><ul>${it.map(([p,si])=>`<li>${esc(p.n)}${p.sz.length>1?', '+esc(p.sz[si][0]):''}</li>`).join('')}</ul><div class="ft"><b>${rs(it.reduce((s,[p,si])=>s+p.sz[si][1],0))}</b><button data-combo="${i}">Add all ${it.length}</button></div></div>`}).join('');
 $('#slotLine').textContent=`Delivering to ${S.area}. Next slot ${nextSlot()}. Change`;
 $('#areaName2').textContent=S.area;
 $('#trust').innerHTML=TRUST.map(t=>`<div>${icon(t[0])}${t[1]}</div>`).join('');
 const occ=OCC.map(o=>`<button data-occ="${esc(o[0])}" class="${S.occ===o[0]?'on':''}"><i>${icon(o[2])}</i>${esc(o[0])}</button>`).join('');
 if($('#occRow'))$('#occRow').innerHTML=occ;if($('#occRow2'))$('#occRow2').innerHTML=occ;
 $('#gtiles').innerHTML=`<a href="#decor"><div class="th"><img src="${img('decoration-setup')}" alt="" loading="lazy"></div><b>Decorations</b><small>${rs(5000)} setup + supplies at cost</small></a><a href="#shop-flowers"><div class="th">${FUDJ_CATALOGUE_UI.mediaHtml(byId('FL001'),esc)}</div><b>Local Flowers</b><small>Concept Preview · Coming Soon</small></a><a href="#shop-chocgifts"><div class="th">${FUDJ_CATALOGUE_UI.mediaHtml(byId('GF001'),esc)}</div><b>Chocolate Gifts</b><small>Concept Preview · Coming Soon</small></a><a href="#shop-newbaby"><div class="th">${FUDJ_CATALOGUE_UI.mediaHtml(byId('NB001'),esc)}</div><b>New Baby</b><small>Girl, boy, neutral and twins</small></a><a href="#shop-baskets"><div class="th">${FUDJ_CATALOGUE_UI.mediaHtml(byId('BH001'),esc)}</div><b>Everyday &amp; Occasion Baskets</b><small>Concept Preview · Coming Soon</small></a><a href="#shop-signature"><div class="th">${FUDJ_CATALOGUE_UI.mediaHtml(byId('SG001'),esc)}</div><b>Signature FUDJ Gifts</b><small>Concept Preview · Coming Soon</small></a>`+GIFTTILES.map(g=>`<a href="#shop-${g[0]}"><div class="th">${g[3]?`<img src="${img(g[3])}" alt="" loading="lazy">`:art(byId('card-wreath'))}</div><b>${g[1]}</b><small>${g[0]==='hampers'?'From '+rs(5900)+', or build your own':g[2]}</small></a>`).join('');
 $('#bunRows').innerHTML=BUNS.map(b=>`<tr>${b.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('');
 $('#faqList').innerHTML=FAQ.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join('')+`<p class="muted" style="margin-top:18px">Anything else? <a href="${wa('Hi FUDJ, I have a question.')}" target="_blank" rel="noopener">Message us on WhatsApp</a>. Shopping stays self-service.</p>`;
 $('#footWa').href=wa('Hi FUDJ, I have a question.');
 $('#areaList').innerHTML=areaButtons(S.area);
 const fxHtml='<span class="muted small">Show prices in</span>'+fxButtons()+(fxNow()==='PKR'?'':'<span class="fx">Approx. '+fxNow()+' · Shopify checkout in PKR</span>');
 if($('#fxBar'))$('#fxBar').innerHTML=fxHtml;
 if($('#fxBarMobile'))$('#fxBarMobile').innerHTML=fxHtml;
 const occHtml=OCC.map(o=>`<button data-occ="${esc(o[0])}" class="${o[3]||''}"><i class="${o[3]||''}">${icon(o[2])}</i>${esc(o[0])}</button>`).join('');
 if($('#occGrid'))$('#occGrid').innerHTML=occHtml;
 if($('#occGrid2'))$('#occGrid2').innerHTML=occHtml;
 if($('#qsArea'))$('#qsArea').innerHTML=areaOptions(S.area);
 if($('#qsOcc'))$('#qsOcc').innerHTML='<option value="">Any occasion</option>'+OCC.map(o=>`<option>${esc(o[0])}</option>`).join('');
 if($('#qsBud'))$('#qsBud').innerHTML='<option value="">Any budget</option>'+BUDGET.map(b=>`<option value="${b[0]}">${b[0]==='luxe'?rs(5000)+' and up':'Under '+rs(+b[0])}</option>`).join('');
 if($('#qsDate')){
  applyDateMins($('#quickSel')||document);
  if(!$('#qsDate').value||isPastArrival($('#qsDate').value))$('#qsDate').value=addDays(hourNow()<CUT?0:1);
  if($('#qsDate').value<$('#qsDate').min)$('#qsDate').value=$('#qsDate').min;
 }
 applyDateMins();
 restoreDateErrs();
}

/* ---------- shop ---------- */
let shopCat='all',shopOcc='',query='',shopBud='',shopRec='',shopFav=false,launchBaby='',launchOcc='';
const launchDraft={};
const draftOf=sku=>launchDraft[sku]||(launchDraft[sku]={name:'',name2:'',msg:'',size:'0-3 months',colour:'',sizeA:'0-3 months',colourA:'pink',sizeB:'0-3 months',colourB:'blue',photo:'',photoOk:false,company:'',recipients:''});
let shopDiet='',shopType='',shopDel='';
function facetOk(p){
 if(shopOcc&&!(p.occ||[]).includes(shopOcc) && shopCat==='all')return false;
 if(shopBud){const b=BUDGET.find(x=>x[0]===shopBud);if(!b)return true;if(shopBud==='luxe'){if(!p.sz.some(z=>z[1]>=b[3]))return false}else if(minP(p)>b[4])return false}
 if(shopRec){const r=REC.find(x=>x[0]===shopRec);if(r&&!r[3].includes(p.id))return false}
 if(shopType&&p.c!==shopType)return false;
 if(shopDiet==='nutfree'&&/nut/i.test(p.alg||''))return false;
 if(shopDiet==='veg'&&/gelatin/i.test(p.ing||''))return false;
 if(shopDel==='today'&&(p.lead||0)>0)return false;
 if(shopDel==='sameday'&&(p.bread|| (p.lead||0)>0))return false;
 return true;
}
function renderShop(){
 $('#shopCats').innerHTML=catBtns(shopOcc||query||shopBud||shopRec||shopFav?'':shopCat);
 $('#shopPlan').innerHTML=S.planning?`<div class="planbar"><span>Planning ${esc(S.planning.name)}'s ${esc(S.planning.occ.toLowerCase())}, ${esc(shortLabel(S.planning.date))}. The date is already set at checkout.</span><button class="ghost" data-planx="1">Clear</button></div>`:'';
 if($('#shopFilters'))$('#shopFilters').innerHTML=`<select id="fOcc" aria-label="Occasion"><option value="">Occasion</option>${OCC.map(o=>`<option ${shopOcc===o[0]?'selected':''}>${esc(o[0])}</option>`).join('')}</select>
  <select id="fBud" aria-label="Budget"><option value="">Budget</option>${BUDGET.map(b=>`<option value="${b[0]}" ${shopBud===b[0]?'selected':''}>${b[1]}</option>`).join('')}</select>
  <select id="fRec" aria-label="Recipient"><option value="">Recipient</option>${REC.map(r=>`<option value="${r[0]}" ${shopRec===r[0]?'selected':''}>${r[1]}</option>`).join('')}</select>
  <select id="fType" aria-label="Product type"><option value="">Product type</option>${CATS.filter(c=>c[0]!=='all').map(c=>`<option value="${c[0]}" ${shopType===c[0]?'selected':''}>${c[1]}</option>`).join('')}</select>
  <select id="fDiet" aria-label="Dietary"><option value="">Dietary</option><option value="nutfree" ${shopDiet==='nutfree'?'selected':''}>No nuts listed</option><option value="veg" ${shopDiet==='veg'?'selected':''}>No gelatin listed</option></select>
  <select id="fDel" aria-label="Delivery"><option value="">Delivery</option><option value="sameday" ${shopDel==='sameday'?'selected':''}>Same-day eligible</option><option value="today" ${shopDel==='today'?'selected':''}>No extra prep day</option></select>`;
 let list=SHOPP,title='Shop all',subt=`${LIVE_SHOPP.length} products. Order by 2 PM for same-day delivery.`;
 if(query){const q=query.toLowerCase();list=SHOPP.filter(p=>(p.n+' '+p.d+' '+p.c+' '+(CATS.find(c=>c[0]===p.c)||['',''])[1]).toLowerCase().includes(q));title=`Results for "${query}"`;subt=list.length+' found';if(/decor|balloon arch|room surprise|setup/.test(q)){subt=(list.length?list.length+' products, plus ':'')+'Decoration Services'}}
 else if(shopFav){list=SHOPP.filter(p=>S.fav.includes(p.id));title='Saved gifts';subt=list.length?'Saved on this device. Tap the heart again to remove one.':''}
 else if(shopBud&&!shopOcc&&!shopRec&&!shopType){const b=BUDGET.find(x=>x[0]===shopBud);const g=SHOPP.filter(p=>!p.bread&&!p.x&&!p.build);if(shopBud==='luxe'){list=g.filter(p=>p.sz.some(z=>z[1]>=b[3]));list.forEach(p=>{if(p.sz[S.sel[p.id]??0][1]<b[3])S.sel[p.id]=p.sz.findIndex(z=>z[1]>=b[3])})}else list=g.filter(p=>minP(p)<=b[4]);title='Gifts '+b[1].replace('Under','under').replace('Rs 5,000 and up','from Rs 5,000');subt=list.length+' gifts. Delivery is added at checkout.'}
 else if(shopRec&&!shopOcc&&!shopBud){const r=REC.find(x=>x[0]===shopRec);list=r[3].map(byId).filter(Boolean);title='Gifts '+r[1].toLowerCase();subt='Our picks. Add a free card with your note at checkout.'}
 else if(shopOcc&&!shopBud&&!shopRec&&!shopType){list=SHOPP.filter(p=>p.occ?.includes(shopOcc));title=shopOcc+' gifts';subt='Add an optional card note at checkout. Nothing is prefilled.'}
 else if(shopCat!=='all'){list=SHOPP.filter(p=>inCat(p,shopCat));title=CATS.find(c=>c[0]===shopCat)[1];subt={bread:'Order by 6 PM for a 7 to 11 AM drop tomorrow.',extras:'Add these to any cake or box.',gifts:'Balloons, cards, photo gifts, chocolates and baskets. Add them to a cake or send them alone.',flowers:'Local flower arrangements stay in draft until supplier quotes, sample photos and stock are verified. BOM stem counts are authoritative.',chocgifts:'Chocolate gifts stay in draft until sealed packs, sample photos and stock are verified. A T3 pack is one retail pack of 3 pieces.',newbaby:'New baby gifts stay in draft. Proposed prices are not confirmed offers. Girl, boy, neutral and twins are listed separately.',baskets:'Everyday and occasion baskets stay in draft. Proposed prices are not confirmed offers. No default birthday message is applied.',signature:'Signature FUDJ gifts stay in draft. Proposed prices are not confirmed offers. Secret Drawer photos stay optional and private.',cards:'16 designs. Change the words, font, colour and photo here, or open Card Studio to move everything around and add stickers.',personal:'Upload a photo and we print it the same day.',hampers:'Ready-made baskets, or build your own.'}[shopCat]||list.length+' products'}
 if(shopCat==='newbaby'&&launchBaby)list=list.filter(p=>p.baby_filter===launchBaby);
 if((shopCat==='baskets'||shopCat==='signature')&&launchOcc)list=list.filter(p=>(p.occasion||'').toLowerCase().includes(launchOcc));
 if(shopOcc||shopBud||shopRec||shopType||shopDiet||shopDel)list=list.filter(facetOk);
 $('#shopTitle').textContent=title;$('#shopSub').textContent=subt;
 const launchChips=shopCat==='newbaby'?`<div class="chips launch-filters"><button data-baby="" class="${!launchBaby?'on':''}">All</button><button data-baby="girl" class="${launchBaby==='girl'?'on':''}">Girl</button><button data-baby="boy" class="${launchBaby==='boy'?'on':''}">Boy</button><button data-baby="neutral" class="${launchBaby==='neutral'?'on':''}">Neutral</button><button data-baby="twins" class="${launchBaby==='twins'?'on':''}">Twins</button></div>`:(shopCat==='baskets'||shopCat==='signature')?`<div class="chips launch-filters"><button data-locc="" class="${!launchOcc?'on':''}">All occasions</button>${[...new Set(list.concat(SHOPP.filter(p=>p.c===shopCat)).map(p=>p.occasion).filter(Boolean))].map(o=>`<button data-locc="${esc(o.split('/')[0].trim().toLowerCase())}" class="${launchOcc===o.split('/')[0].trim().toLowerCase()?'on':''}">${esc(o.split('/')[0].trim())}</button>`).join('')}</div>`:'';
 if(launchChips)$('#shopPlan').innerHTML+=launchChips;
 $('#shopGrid').innerHTML=(query&&/decor|balloon arch|room surprise|setup/.test(query.toLowerCase())?`<a class="band cream" href="#decor" style="grid-column:1/-1;text-decoration:none"><b>Decoration Services</b><p class="muted small" style="margin:6px 0 0">Rs 5,000 setup fee + supplies at actual cost. Open the configurator.</p></a>`:'')+(list.length?sortList(list,$('#shopSort').value).map(card).join(''):(shopFav?`<div class="nores">Nothing saved yet. Tap the heart on any gift to keep it here.</div>`:(query&&/decor|balloon arch|room surprise|setup/.test(query.toLowerCase())?'':`<div class="nores">Nothing matches that. Try "cake", "balloons" or "mug".</div>`)));
}

/* ---------- product page ---------- */
let pd=null;
function grabPd(){
 if(!pd||!$('#v-product').classList.contains('show'))return;
 const g=i=>$('#'+i);
 if(g('pdMsg'))pd.msg=g('pdMsg').value;if(g('pdNote'))pd.note=g('pdNote').value;if(g('pdText'))pd.text=g('pdText').value;if(g('pdAsk'))pd.ask=g('pdAsk').value;if(g('pdLater'))pd.later=g('pdLater').checked;
 if(pd.cd){if(g('cdFront'))pd.cd.front=g('cdFront').value;if(g('cdTo'))pd.cd.to=g('cdTo').value;if(g('cdFrom'))pd.cd.from=g('cdFrom').value}
 if($$('[data-bld]').length)pd.bld=$$('[data-bld]').filter(x=>x.checked).map(x=>+x.dataset.bld);
}
const flavAdd=p=>{if(!p.flav||!pd)return 0;const f=p.flav.find(x=>x[0]===(pd.flav||p.flav[0][0]));return f?f[1]:0};
const unitOf=p=>p.build?BASKET+pd.bld.reduce((s,i)=>s+BUILD[i][1],0):p.sz[pd.size][1]+flavAdd(p);
const leadOf=p=>p.custom?2:(p.lead||0);
function firstLeadDay(p){const lead=leadOf(p);for(let d=lead;d<=MAXAHEAD;d++){const s=addDays(d);if(d===0&&hourNow()>=CUT)continue;if(slotsFor(s).some(x=>x.ok))return s}return addDays(Math.max(1,lead))}
function launchCustom(p){
 const d=draftOf(p.sku);
 const msg=`<label class="f"><span>Card message (optional, private)</span><textarea id="lnMsg" rows="2" maxlength="200" placeholder="">${esc(d.msg)}</textarea></label><p class="muted small">No default birthday message is applied. Leave this blank unless you write your own note.</p>`;
 if(p.sku==='NB004')return `<p class="lbl">Twin garment details</p><p class="muted small">Each twin’s size and colour are tracked separately. The approved pair in this pack is pink and blue, newborn 0–3 months.</p>
  <div class="g2"><label class="f"><span>Twin A size</span><select id="lnSizeA"><option ${d.sizeA==='0-3 months'?'selected':''}>0-3 months</option></select></label><label class="f"><span>Twin A colour</span><select id="lnColA"><option value="pink" ${d.colourA==='pink'?'selected':''}>Pink</option></select></label></div>
  <div class="g2"><label class="f"><span>Twin B size</span><select id="lnSizeB"><option ${d.sizeB==='0-3 months'?'selected':''}>0-3 months</option></select></label><label class="f"><span>Twin B colour</span><select id="lnColB"><option value="blue" ${d.colourB==='blue'?'selected':''}>Blue</option></select></label></div>
  <label class="f"><span>Twin A name (optional, private)</span><input id="lnName" maxlength="30" value="${esc(d.name)}"></label>
  <label class="f"><span>Twin B name (optional, private)</span><input id="lnName2" maxlength="30" value="${esc(d.name2)}"></label>${msg}`;
 if(p.c==='newbaby')return `<p class="lbl">Optional private details</p>
  <label class="f"><span>Baby name (optional, private)</span><input id="lnName" maxlength="30" value="${esc(d.name)}"></label>
  <div class="g2"><label class="f"><span>Size confirmation</span><select id="lnSize"><option ${d.size==='0-3 months'?'selected':''}>0-3 months</option></select></label><label class="f"><span>Colour confirmation</span><select id="lnCol"><option value="${esc(d.colour|| (p.sku==='NB001'?'pink':p.sku==='NB002'?'blue':'ivory'))}">${esc(p.sku==='NB001'?'Pink':p.sku==='NB002'?'Blue':'Ivory or sage')}</option></select></label></div>${msg}`;
 if(p.sku==='SG001')return `<p class="lbl">Optional private photo or message</p>
  <p class="muted small">Photo upload is optional. Preview it here, approve it, and keep it private. FUDJ uses an approved photo only to print the card, never for marketing, and deletes it according to retention rules.</p>
  <label class="btn ghost" for="sgPhoto" style="min-height:40px;padding:8px 14px">${d.photo?'Change photo':'Upload a photo'}</label>
  <input type="file" id="sgPhoto" accept="image/*" class="vh">
  <div class="sg-preview" id="sgPreview">${d.photo?`<img src="${d.photo}" alt="Private photo preview">`:''}</div>
  <label class="check"><input type="checkbox" id="sgOk" ${d.photoOk?'checked':''}> I approve this preview for the private card</label>${msg}`;
 if(p.sku==='SG003')return `<p class="lbl">Corporate details</p>
  <div class="note"><b>Bulk capacity and proof approval</b><p class="muted small" style="margin:6px 0 0">Bulk orders need a confirmed production capacity, approved print proof, and a recipient list before any quantity is accepted. This draft SKU cannot be checked out, including for corporate bulk.</p></div>
  <label class="f"><span>Company artwork note (optional)</span><input id="lnCompany" maxlength="80" value="${esc(d.company)}"></label>
  <label class="f"><span>Recipient list for bulk (optional)</span><textarea id="lnRecipients" rows="2">${esc(d.recipients)}</textarea></label>${msg}`;
 return `<p class="lbl">Optional private details</p>${p.sku==='BH001'?`<label class="f"><span>Recipient name (optional, private)</span><input id="lnName" maxlength="30" value="${esc(d.name)}"></label>`:''}${msg}`;
}
function grabLaunchDraft(sku){
 const d=draftOf(sku), g=id=>$('#'+id);
 if(g('lnMsg'))d.msg=g('lnMsg').value;
 if(g('lnName'))d.name=g('lnName').value;
 if(g('lnName2'))d.name2=g('lnName2').value;
 if(g('lnSize'))d.size=g('lnSize').value;
 if(g('lnCol'))d.colour=g('lnCol').value;
 if(g('lnSizeA'))d.sizeA=g('lnSizeA').value;
 if(g('lnColA'))d.colourA=g('lnColA').value;
 if(g('lnSizeB'))d.sizeB=g('lnSizeB').value;
 if(g('lnColB'))d.colourB=g('lnColB').value;
 if(g('lnCompany'))d.company=g('lnCompany').value;
 if(g('lnRecipients'))d.recipients=g('lnRecipients').value;
 if(g('sgOk'))d.photoOk=g('sgOk').checked;
}
function renderLaunchProduct(p){
 const ui=window.FUDJ_CATALOGUE_UI;
 const lines=ui.bomLines(p),allergens=ui.allergenNotes(p);
 const sell=canSell(p);
 pixel('ViewContent',{content_ids:[p.id],content_name:p.n,content_type:'product',value:p.proposed_test_price_pkr,currency:'PKR'});
 $('#pdp').innerHTML=`<div class="crumbs"><a href="#shop">Shop</a> / <a href="#shop-${p.c}">${esc(p.category_name)}</a></div>
 <div class="pdp">
  <div class="im" id="pdMedia">${ui.mediaHtml(p,esc)}</div>
  <div>
   <p class="kicker">${esc(p.sku)} · ${esc(p.status)} · qty ${esc(p.quantity_available)}</p>
   <h2 style="margin-bottom:6px">${esc(p.n)}</h2>
   <p class="muted">${esc(p.d)}</p>
   <div class="price">${p.collection===2?'<small class="muted">Proposed test price, not a confirmed offer</small><br>':''}${rs(p.proposed_test_price_pkr)}</div>
   ${fxNote()}
   <div class="note coming-note"><b>${esc(ui.COMING_SOON)}</b><p class="muted small" style="margin:6px 0 0">This launch SKU stays in draft until supplier lots, landed cost, a real sample photograph, BOM, stock and delivery capacity are approved. Concept images are not product photographs. Proposed prices and draft availability are not confirmed customer offers.</p></div>
   <div class="meta-list">
    <div><b>Sourcing</b> ${esc(p.sourcing_type)}${p.collection===1?'. Local flowers only; no imported-flower promise. Seasonal colours need confirmed stock.':'.'}</div>
    ${p.occasion?`<div><b>Occasion</b> ${esc(p.occasion)}</div>`:''}
    <div><b>Proposed test price</b> ${rs(p.proposed_test_price_pkr)}. Not a confirmed offer while status is ${esc(p.status)}.</div>
    <div><b>Direct-cost ceiling at 40% contribution</b> ${rs(p.max_direct_cost_pkr_at_40pct)}. Verified actual cost: ${p.verified_actual_cost_pkr==null?'not confirmed':rs(p.verified_actual_cost_pkr)}.</div>
    <div><b>Eligible quantity</b> ${ui.eligibleQuantity(p.sku)}. Purchase stays hidden until the activation gate passes.</div>
    ${p.c==='chocgifts'?`<div><b>Chocolate packs</b> ${esc(ui.data.t3_note)} Flowers and moisture stay separated from food.</div>`:''}
    ${p.handling?`<div><b>Handling</b> ${esc(p.handling)}</div>`:''}
   </div>
   <p class="lbl">Exact contents, sizes and weights</p>
   <ul class="inc">${lines.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   ${allergens.length?`<p class="lbl">Manufacturer allergen notes</p><ul class="inc">${allergens.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   ${p.collection===2?launchCustom(p):''}
   ${sell?`<div class="qrow"><button class="full" id="pdAdd">Add to cart · ${rs(p.proposed_test_price_pkr)}</button></div>`:`<p class="soon-block">${esc(ui.COMING_SOON)}</p>`}
  </div>
 </div>
 <div class="shead"><h2>More in ${esc(p.category_name)}</h2></div>
 <div class="grid" style="margin-bottom:30px">${P.filter(x=>x.id!==p.id&&x.c===p.c).map(card).join('')}</div>`;
 document.body.classList.add('pdp-open');
 const st=$('#pdpSticky');if(st)st.innerHTML=sell?`<button class="full" id="pdAddSticky">Add to cart · ${rs(p.proposed_test_price_pkr)}</button>`:`<div class="soon-block">${esc(ui.COMING_SOON)}</div>`;
}
function renderProduct(id){
 const p=byId(id);if(!p){location.hash='shop';return}
 if(p.launch){pd={id};renderLaunchProduct(p);return}
 if(p.id==='decor'){location.replace('#decor');return}
 if(p.c==='service'){location.replace('#buy');return}
 if(p.custom){location.replace('#custom');return}
 if(!pd||pd.id!==id){const wasCard=pd&&CARDS.includes(pd.id),prevNote=wasCard?pd.note:null;let cd=null;
  if(CARDS.includes(id)){cd=wasCard?{...pd.cd}:{front:p.at,to:S.co.gift&&S.co.f.rname||'',from:'',font:'script',col:'',photo:'',side:'front'};if(wasCard&&pd.cd.front===byId(pd.id).at)cd.front=p.at}
  pd={id,size:S.sel[id]??0,qty:1,msg:'',opt:optOf(id),photo:'',later:false,text:'',mugSrc:'',mugEdit:null,note:prevNote??(p.note?(OCC.find(o=>o[0]===S.occ)?.[1]||''):''),bld:p.build?[0,2,5,8]:[],ask:'',cd,flav:p.flav?p.flav[0][0]:'',addons:[]}}
 pixel('ViewContent',{content_ids:[p.id],content_name:p.n,content_type:'product',value:unitOf(p),currency:'PKR'});
 const cat=CATS.find(c=>c[0]===p.c)[1],unit=unitOf(p),isCake=p.c==='cakes';
 const media=pdMedia(p);
 const main=['cakes','sweets','cookies','boxes','hampers'].includes(p.c)&&!p.build;
 const size=p.sz[pd.size][0];
 const serve=(p.serve&&p.serve[size])||({'1 lb':'4 to 6','2 lb':'8 to 10','3 lb':'12 to 15'}[size]||'');
 const wt=(p.wt&&p.wt[size])||'';
 const ready=firstLeadDay(p);
 $('#pdp').innerHTML=`<div class="crumbs"><a href="#shop">Shop</a> / <a href="#shop-${p.c}">${cat}</a></div>
 <div class="pdp">
  <div class="im" id="pdMedia">${media}</div>
  <div>
   <h2 style="margin-bottom:6px">${esc(p.n)}</h2>
   <p class="muted">${esc(p.d)}</p>
   <div class="price" id="pdPrice">${rs(unit*pd.qty)}</div>
   ${fxNote()}
   <div class="meta-list">
    <div><b>Size</b> ${esc(size)}${wt?' · '+esc(wt):''}${serve?' · serves '+esc(serve):''}</div>
    <div><b>Earliest delivery</b> ${esc(fullLabel(ready))}${leadOf(p)?` · needs ${leadOf(p)} day${leadOf(p)>1?'s':''} prep`:''}</div>
    ${p.ing?`<div><b>Ingredients</b> ${esc(p.ing)}</div>`:''}
    ${p.alg?`<div><b>Allergens</b> ${esc(p.alg)}</div>`:''}
    ${p.diet?`<div><b>Recipe dietary labels</b> ${p.diet.map(esc).join(' · ')}. Confirm with the kitchen if you have a strict requirement.</div>`:''}
    ${p.keep?`<div><b>Shelf life</b> ${esc(p.keep)}</div>`:''}
    ${p.pack?`<div><b>Freshness &amp; packaging</b> ${esc(p.pack)}</div>`:''}
   </div>
   ${p.inc?`<p class="lbl">What's inside${p.sz.length>1?' the Classic':''}</p><ul class="inc">${p.inc.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   ${p.sz.length>1?`<p class="lbl">${isCake?'Size':'Choose'}</p><div class="opts">${p.sz.map((s,i)=>`<button data-size="${i}" class="${i===pd.size?'on':''}">${esc(s[0])}<small>${rs(s[1])}${isCake?' · serves '+({'1 lb':'4 to 6','2 lb':'8 to 10','3 lb':'12 to 15'}[s[0]]||''):''}</small></button>`).join('')}</div>`:''}
   ${p.flav?`<p class="lbl">Flavour</p><div class="opts">${p.flav.map(f=>`<button data-flav="${esc(f[0])}" class="${(pd.flav||p.flav[0][0])===f[0]?'on':''}">${esc(f[0])}<small>${f[1]?'+'+rs(f[1]):'Included'}</small></button>`).join('')}</div>`:''}
   ${p.opt?`<p class="lbl">${esc(p.opt[0])}</p><div class="chips">${p.opt[1].map(o=>`<button data-popt="${esc(o)}" class="${o===pd.opt?'on':''}">${esc(o)}</button>`).join('')}</div>`:''}
   ${p.build?`<p class="lbl">Fill the basket</p><div class="bld">${BUILD.map((b,i)=>`<label><input type="checkbox" data-bld="${i}" ${pd.bld.includes(i)?'checked':''}><span>${esc(b[0])}</span><b>${rs(b[1])}</b></label>`).join('')}</div><p class="muted small">Basket, ribbon and wrapping ${rs(BASKET)}. Pick at least two items.</p>`:''}
   ${CARDS.includes(p.id)?`<p class="lbl">Template</p><div class="cstyle">${CARDS.map(cid=>{const c=byId(cid);return `<button data-go="product-${cid}" class="${cid===p.id?'on':''}"><div class="th">${art(c)}</div>${esc(c.n.replace(/ Card$/,''))}</button>`}).join('')}</div>`:''}
   ${p.msg?`<label class="f"><span>Message on the cake (optional) <span class="muted" id="msgCount">${30-pd.msg.length} letters left</span></span><input id="pdMsg" maxlength="30" value="${esc(pd.msg)}" placeholder="Happy birthday Hira"></label>`:''}
   ${p.ask?`<label class="f"><span>${esc(p.ask)}</span><input id="pdAsk" maxlength="${p.askMax}" inputmode="numeric" value="${esc(pd.ask)}" placeholder="21"></label>`:''}
   ${p.note?designer(p):''}
   ${p.photo==='mug'?mugPhotoFields():p.photo?`<p class="lbl">Your photo</p><div class="up"><div class="pv">${pd.photo?`<img src="${pd.photo}" alt="">`:icon('M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z')}</div><div style="flex:1"><label class="btn ghost" for="pdFile" style="min-height:40px;padding:8px 14px">${pd.photo?'Change photo':'Upload a photo'}</label><input type="file" id="pdFile" accept="image/*" class="vh"><p class="muted small" style="margin:6px 0 0">${pd.photo?'Looks good. You can see it on the preview.':'JPG or PNG from your phone.'}</p></div></div>
   <label class="check"><input type="checkbox" id="pdLater" ${pd.later?'checked':''}> I'll send the photo on WhatsApp after I order</label>
   <label class="f" style="margin-top:8px"><span>Text under the photo (optional)</span><input id="pdText" maxlength="30" value="${esc(pd.text)}" placeholder="Best Abbu ever"></label>`:''}
   <div class="qrow"><div class="qty"><button data-pq="-1" aria-label="One less">−</button><span>${pd.qty}</span><button data-pq="1" aria-label="One more">+</button></div><button class="full" id="pdAdd">Add to cart · ${rs(unit*pd.qty)}</button></div>
   <div class="err" id="pdErr" role="alert"></div>
   ${main?`<p class="lbl" style="margin-top:16px">Optional add-ons</p><p class="muted small">Nothing is pre-selected. Add only what you want.</p><div class="minis">${ADDONS.map(a=>mini(byId(a))).join('')}</div>`:''}
   <div class="promise">
    <div>${icon('M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z')}<span>${p.bread?'Order by 6 PM for tomorrow 7 to 11 AM':'Next slot in '+esc(S.area)+': '+nextSlot()+'. Or pick any day up to 90 days ahead.'}</span></div>
    <div>${icon('M3 7h13v10H3zM16 10h4l1 3v4h-5M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z')}<span>Delivery ${rs(feeOf(S.area))} to ${esc(S.area)}, free over ${rs(FREE)}</span></div>
    <div>${icon('M4 7h16v13H4zM4 7l8 6 8-6')}<span>${p.bread?'Baked at 4 AM against confirmed orders':'Free card with your note, added at checkout'}</span></div>
   </div>
  </div>
 </div>
 <div class="shead"><h2>You may also like</h2></div>
 <div class="grid" style="margin-bottom:30px">${P.filter(x=>x.id!==p.id&&x.c===p.c).slice(0,4).map(card).join('')}</div>`;
 document.body.classList.add('pdp-open');
 const st=$('#pdpSticky');if(st)st.innerHTML=`<button class="full" id="pdAddSticky">Add to cart · ${rs(unit*pd.qty)}</button>`;
 if(p.photo==='mug')window.FUDJ_MUG_STUDIO?.bindDropZone();
}
function mugPhotoFields(){
 return `<p class="lbl">Mug Image</p><div class="up mug-up" id="mugDrop"><div class="pv">${pd.photo?`<img src="${pd.photo}" alt="Mug photo preview">`:icon('M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z')}</div><div class="mug-up-actions"><div class="mug-up-btns"><label class="btn ghost" for="pdCam">Take Photo</label><label class="btn ghost" for="pdFile">${pd.photo?'Choose from Gallery':'Choose from Gallery'}</label>${pd.photo?'<button type="button" class="ghost" id="pdEditPhoto">Edit Photo</button>':''}</div><input type="file" id="pdCam" accept="image/*" capture="environment" class="vh"><input type="file" id="pdFile" accept="image/*" class="vh"><p class="muted small" style="margin:6px 0 0">${pd.photo?'Print-ready photo applied. Edit it anytime without uploading again.':'Take a photo or choose one from your gallery. JPG or PNG from your phone.'} <span class="drop-hint">You can also drag a photo here.</span></p></div></div>
   <label class="check"><input type="checkbox" id="pdLater" ${pd.later?'checked':''}> I'll send the photo on WhatsApp after I order</label>
   <label class="f" style="margin-top:8px"><span>Text under the photo (optional)</span><input id="pdText" maxlength="30" value="${esc(pd.text)}" placeholder="Best Abbu ever"></label>`;
}
window.FUDJ_ON_MUG_PHOTO=payload=>{
 if(!pd)return;
 grabPd();
 pd.photo=payload.photo;pd.later=false;pd.mugSrc=payload.src;pd.mugEdit=payload.edit;
 renderProduct(pd.id);toast('Photo ready for the mug');
};
function pdMedia(p){
 if(p.photo)return photoMock(p,pd.photo,pd.text);
 if(pd.cd)return pd.cd.side==='in'?cardInside(pd.cd,pd.note):cardFront(p.art,pd.cd);
 if(p.msg)return cakeView(p,pd.msg);
 return pic(p);
}
function designer(p){
 const d=pd.cd;
 return `<a class="btn full studiob" href="#studio-${p.id}">Open in Card Studio<small>Move words and photos, add stickers</small></a><p class="muted small" style="margin:8px 0 12px;text-align:center">Or make quick changes here:</p><div class="seg sides"><button data-cside="front" class="${d.side!=='in'?'on':''}">Front<small>See the cover</small></button><button data-cside="in" class="${d.side==='in'?'on':''}">Inside<small>See your message</small></button></div>
 <div class="cdmini" id="cdMini">${cdMini(p)}</div>
 <div class="g2"><label class="f"><span>Words on the front</span><input id="cdFront" maxlength="24" value="${esc(d.front)}"></label><label class="f"><span>Their name (optional)</span><input id="cdTo" maxlength="20" value="${esc(d.to)}" placeholder="Hira"></label></div>
 <p class="lbl">Font</p><div class="chips">${Object.entries(FONTS).map(([k,f])=>`<button data-cfont="${k}" class="${d.font===k?'on':''}" style="${fstyle(k)}">${f[0]}</button>`).join('')}</div>
 <p class="lbl">Text colour</p><div class="sw">${COLS.map(c=>`<button data-ccol="${c[0]}" class="${d.col===c[0]?'on':''}" aria-label="${c[1]}" title="${c[1]}" style="${c[0]?'background:'+c[0]+'!important':''}">${c[0]?'':'Aa'}</button>`).join('')}</div>
 <p class="lbl">Photo on the front (optional)</p><div class="up"><div class="pv">${d.photo?`<img src="${d.photo}" alt="">`:icon('M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z')}</div><div style="flex:1;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label class="btn ghost" for="cdFile" style="min-height:40px;padding:8px 14px">${d.photo?'Change photo':'Add a photo'}</label>${d.photo?'<button class="ghost" data-cdrm="1" style="min-height:40px;padding:8px 12px">Remove</button>':''}<input type="file" id="cdFile" accept="image/*" class="vh"></div></div>
 <label class="f"><span>Message inside <span class="muted" id="noteCount">${200-pd.note.length} letters left</span></span><textarea id="pdNote" rows="3" maxlength="200" placeholder="Happy birthday! Love, Sara">${esc(pd.note)}</textarea></label>
 <label class="f"><span>Sign it from</span><input id="cdFrom" maxlength="30" value="${esc(d.from)}" placeholder="Love, Sara and Ali"></label>`;
}
const cdMini=p=>`<div>${cardFront(p.art,pd.cd)}<small>Front</small></div><div>${cardInside(pd.cd,pd.note)}<small>Inside</small></div>`;
function refreshCd(side){const p=byId(pd.id);grabPd();pd.note=$('#pdNote')?.value??pd.note;if(side)pd.cd.side=side;$('#pdMedia').innerHTML=pdMedia(p);$('#cdMini').innerHTML=cdMini(p);$$('[data-cside]').forEach(b=>b.classList.toggle('on',(b.dataset.cside==='in')===(pd.cd.side==='in')))}
function readPhoto(file,cb,after,max=480){
 const r=new FileReader();
 r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,max/Math.max(im.width,im.height));c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const url=c.toDataURL('image/jpeg',.78);grabPd();if(cb)cb(url,c.width,c.height);else{pd.photo=url;pd.later=false}if(after)after();else renderProduct(pd.id);toast('Photo added')};im.onerror=()=>{$('#pdErr').textContent='That file could not be read. Try a JPG or PNG.'};im.src=r.result};
 r.readAsDataURL(file);
}
function addFromPd(){
 grabPd();const p=byId(pd.id),err=m=>{$('#pdErr').textContent=m};
 if(!canSell(p))return err(window.FUDJ_CATALOGUE_UI?FUDJ_CATALOGUE_UI.COMING_SOON:'This item is not available yet.');
 if(p.photo&&!pd.photo&&!pd.later)return err('Add a photo, or tick that you will send it on WhatsApp.');
 if(p.ask&&!pd.ask.trim())return err('Please tell us the number.');
 if(p.build&&pd.bld.length<2)return err('Pick at least two items for the basket.');
 if(p.photo)pushLine({id:p.id,si:pd.size,size:p.sz[pd.size][0],price:p.sz[pd.size][1],qty:pd.qty,msg:pd.text.trim(),photo:pd.photo});
 else if(pd.cd){const {side,...d}=pd.cd;pushLine({id:p.id,si:pd.size,size:p.sz[pd.size][0],price:p.sz[pd.size][1],qty:pd.qty,msg:pd.note.trim(),design:{...d,tpl:p.art}})}
 else if(p.build)pushLine({id:p.id,si:0,size:'Basket',price:unitOf(p),qty:pd.qty,opt:pd.bld.map(i=>BUILD[i][0]).join('; ')});
 else if(p.flav){const price=unitOf(p);pushLine({id:p.id,si:pd.size,size:p.sz[pd.size][0]+(pd.flav?' · '+pd.flav:''),price,qty:pd.qty,msg:(pd.msg||'').trim(),opt:pd.flav||''})}
 else{S.opt[p.id]=pd.opt;const m=(p.msg?pd.msg:p.note?pd.note:p.ask?pd.ask:'').trim();addOne(p.id,pd.size,pd.qty,m||undefined)}
 pixel('AddToCart',{content_ids:[p.id],content_name:p.n,value:unitOf(p)*pd.qty,currency:'PKR'});
 toast(p.n+' added to cart');pd.qty=1;if(p.photo){pd.photo='';pd.text='';pd.later=false;pd.mugSrc='';pd.mugEdit=null}renderProduct(p.id);
}

/* ---------- cart drawer + sticky bar ---------- */
function refreshCart(){
 const n=count();$('#cartCount').textContent=n;
 const v=location.hash.slice(1);const hide=!n||['checkout','confirmed','admin','preview'].includes(v);
 $('#sbar').classList.toggle('show',!hide);document.body.classList.toggle('hasbar',!hide);
 $('#sbarInfo').textContent=`${n} item${n===1?'':'s'} · ${rs(sub())}`;
 if($('#cart').classList.contains('show'))drawCart();
}
function lineInfo(l){
 const p=byId(l.id),bits=[p.sz.length>1||p.build?l.size:'',l.opt&&!p.build?l.opt:'',rs(l.price)+' each'].filter(Boolean);
 if(l.buy){const b=l.buy;return `<small>${esc(b.what)}</small><small>From ${esc(b.store||'any shop')}. Item budget ${rs(b.budget)}, service ${rs(b.fee)}${b.wrap?', gift wrap '+rs(b.wrap):''}</small>`}
 if(l.decor){const d=l.decor;return `<small>${esc(d.type)} · ${esc(d.area)} · ${esc(d.date)} · ${esc(d.window)}</small><small>Setup fee ${rs(5000)}. Supplies est. ${rs(d.estMin)}–${rs(d.estMax)} at actual cost, approved before purchase.</small>`}
 return `<small>${esc(bits.join(' · '))}</small>${p.build?`<small>${esc(l.opt)}</small>`:''}${p.photo?`<small>${l.photo?'Photo added':'Photo to follow on WhatsApp'}${l.msg?' · "'+esc(l.msg)+'"':''}</small>`:''}${l.design?`<small>Front: "${esc(l.design.front)}"${l.design.to?' for '+esc(l.design.to):''}${l.design.photo?' · with photo':''}</small>`:''}`;
}
function drawCart(){
 if(!S.cart.length){$('#cartBody').innerHTML=`<div class="empty"><h3>Your cart is empty</h3><p class="muted">Add a cake, a gift basket or some balloons.</p><a class="btn" href="#shop" data-close>Start shopping</a></div>`;$('#cartFoot').innerHTML='';return}
 $('#cartBody').innerHTML=S.cart.map((l,i)=>{const p=byId(l.id);return `<div class="li">${lineThumb(l)}<div><div class="t">${esc(p.n)}</div>${lineInfo(l)}
 ${p.msg?`<input class="msg" data-lmsg="${i}" maxlength="30" value="${esc(l.msg)}" placeholder="Message on cake (optional)" aria-label="Message on the cake">`:''}
 ${p.ask?`<input class="msg" data-lmsg="${i}" maxlength="${p.askMax}" value="${esc(l.msg)}" placeholder="${esc(p.ask)}" aria-label="${esc(p.ask)}">`:''}
 ${p.note?`<input class="msg" data-lmsg="${i}" maxlength="200" value="${esc(l.msg)}" placeholder="Message inside the card" aria-label="Message inside the card">`:''}
 <div class="qty"><button data-lq="${i}" data-d="-1" aria-label="One less">−</button><span>${l.qty}</span><button data-lq="${i}" data-d="1" aria-label="One more">+</button></div></div><div class="p">${rs(lineTotal(l))}</div></div>`}).join('')
 +(S.cart.some(l=>!ADDONS.includes(l.id)&&!byId(l.id).bread)?`<div class="upsell"><p class="lbl">Make it a gift</p><div class="minis">${ADDONS.slice(0,6).map(a=>mini(byId(a))).join('')}</div></div>`:'');
 const s=sub(),left=Math.max(0,FREE-s);
 $('#cartFoot').innerHTML=`<div class="free">${left?`Add ${rs(left)} more for free delivery`:'You get free delivery'}<div class="bar2"><i style="width:${Math.min(100,s/FREE*100)}%"></i></div></div>
 <div class="tot"><span>Subtotal</span><b>${rs(s)}</b></div><div class="tot muted small"><span>Delivery to ${esc(S.area)}</span><span>${left?rs(feeOf(S.area)):'Free'}</span></div>
 ${S.cart.some(l=>!byId(l.id).bread)?'<a class="btn ghost full" href="#preview" style="margin-top:10px">See your gift</a>':''}<button class="full" data-go="checkout" style="margin-top:8px">Checkout · ${rs(s+(left?feeOf(S.area):0))}</button>`;
}
function openCart(){sanitizeSavedDates();applyDateMins();drawCart();$('#cart').classList.add('show');$('#cart').setAttribute('aria-hidden','false');$('#shade').classList.add('show')}
function closeAll(){$('#cart').classList.remove('show');$('#cart').setAttribute('aria-hidden','true');$('#areaSheet').classList.remove('show');$('#shade').classList.remove('show');if(window.FUDJ_MUG_STUDIO?.isOpen())FUDJ_MUG_STUDIO.close()}

/* ---------- calendar ---------- */
const hasCustomCake=()=>S.cart.some(l=>l.id==='customcake'||byId(l.id)?.custom);
function slotsFor(s){
 const o=offOf(s);if(o<0||o>MAXAHEAD)return [];
 if(hasCustomCake()&&o<2)return [];
 const dayBk=o>0&&seed(s,'d')%11===0;
 if(hasBread())return BSLOT.map((t,i)=>{const ok=o>=1&&!(o===1&&hourNow()>=18),bk=ok&&(dayBk||seed(s,'b'+i)%6===0);return{t,ok:ok&&!bk,bk,sub:'Morning drop'}});
 const h=hourNow(),today=o===0;
 const list=SLOTS.map((x,i)=>{const ok=!today||(h<CUT&&x[1]>=h+3),bk=ok&&(dayBk||seed(s,i)%5===0);return{t:x[0],ok:ok&&!bk,bk,sub:'Free'}});
 list.unshift({t:'Express, within 3 hours',ok:today&&h>=9&&h<17,bk:false,sub:'+'+rs(EXPFEE)});
 const mok=!today||h<20,mbk=mok&&(dayBk||seed(s,'m')%4===0);
 list.push({t:'Midnight surprise',ok:mok&&!mbk,bk:mbk,sub:'11:30 PM, +'+rs(MIDFEE)});
 return list;
}
function dayState(s){const sl=slotsFor(s);if(!sl.length)return 'off';const n=sl.filter(x=>x.ok).length;if(!n)return sl.some(x=>x.bk)?'bk':'closed';return n<=2?'few':'open'}
function firstOpenDay(){for(let d=0;d<=MAXAHEAD;d++){const s=addDays(d);if(slotsFor(s).some(x=>x.ok))return s}return addDays(1)}
const shiftMonth=(m,n)=>{const d=fromIso(m+'-01');d.setMonth(d.getMonth()+n);return iso(d).slice(0,7)};
function calHtml(sel,o={}){
 const attr=o.attr||'cal',nav=o.nav||'calnav',floor=pktTodayIso().slice(0,7);
 let month=o.month||(sel||addDays(0)).slice(0,7);if(month<floor)month=floor;
 const base=fromIso(month+'-01');
 const y=base.getFullYear(),m=base.getMonth(),startW=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();
 const t0=today0(),minM=new Date(t0.getFullYear(),t0.getMonth(),1),mx=fromIso(addDays(o.marks?365:MAXAHEAD)),maxM=new Date(mx.getFullYear(),mx.getMonth(),1);
 const minSel=o.min||pktTodayIso();
 let cells='';for(let i=0;i<startW;i++)cells+='<span></span>';
 for(let d=1;d<=n;d++){
  const s=iso(new Date(y,m,d)),off=offOf(s);let st,dis=false,lab=fullLabel(s);
  if(s<minSel||off<0){st='off';dis=true;lab+=', past date'}
  else if(o.marks){st=o.marks[s]?'mark':'';if(o.marks[s])lab+=', '+o.marks[s]}
  else{st=dayState(s);dis=['off','bk','closed'].includes(st);if(st==='bk')lab+=', fully booked';if(st==='few')lab+=', few slots left';if(st==='closed')lab+=', closed'}
  cells+=`<button type="button" data-${attr}="${s}" class="d ${st}${s===sel?' on':''}${off===0?' today':''}" ${dis?'disabled aria-disabled="true"':''} aria-label="${esc(lab)}">${d}${o.marks&&o.marks[s]?'<i></i>':''}</button>`;
 }
 return `<div class="cal"><div class="calh"><button type="button" data-${nav}="-1" ${base<=minM?'disabled aria-disabled="true"':''} aria-label="Previous month">‹</button><b>${base.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</b><button type="button" data-${nav}="1" ${base>=maxM?'disabled':''} aria-label="Next month">›</button></div><div class="calw">${['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>`<span>${x}</span>`).join('')}</div><div class="cald">${cells}</div>${o.marks?'':`<div class="legend"><span><i class="open"></i>Open</span><span><i class="few"></i>Few slots left</span><span><i class="bk"></i>Fully booked</span></div>`}</div>`;
}

/* ---------- one-page checkout ---------- */
let calM=null;
function fees(){
 const c=S.co,s=sub(),disc=c.code===CODE?Math.round(s*.1):0,base=s>=FREE?0:feeOf(S.area);
 const mid=c.slot==='Midnight surprise'?MIDFEE:0,exp=c.slot==='Express, within 3 hours'?EXPFEE:0,card=c.gift&&c.card&&!S.cart.some(l=>l.design)?byId(c.card).sz[0][1]:0;
 return{s,disc,base,mid,exp,card,total:s-disc+base+mid+exp+card};
}
function sumBox(){
 const f=fees();
 const sc=giftScene(S.cart,{card:S.co.gift?S.co.card:'',note:S.co.gift?(S.co.f.note??''):''});
 return `<div class="panel sum"><h3>Order summary</h3>${sc?`<a class="pvlink" href="#preview">${sc}<span>See your gift full size</span></a>`:''}${S.cart.map(l=>{const p=byId(l.id);return `<div class="li">${lineThumb(l)}<div><div class="t">${esc(p.n)}</div><small>${l.qty} × ${esc(l.size)}${l.opt&&!p.build?' · '+esc(l.opt):''}${l.msg?' · "'+esc(l.msg)+'"':''}</small></div><div class="p">${rs(lineTotal(l))}</div></div>`}).join('')}
 <div class="coupon"><input id="code" placeholder="Promo code" value="${esc(S.co.code)}" aria-label="Promo code"><button class="ghost" id="applyCode">Apply</button></div>
 <p class="muted small" style="margin:-4px 0 8px">Discount codes can be entered on Shopify checkout.</p>
 <div class="tot"><span>Subtotal</span><span>${rs(f.s)}</span></div>${f.disc?`<div class="tot" style="color:var(--ok)"><span>Promo FUDJ10</span><span>−${rs(f.disc)}</span></div>`:''}<div class="tot"><span>Delivery to ${esc(S.area)}</span><span>${f.base?rs(f.base):'Free'}</span></div>${f.mid?`<div class="tot"><span>Midnight slot</span><span>${rs(f.mid)}</span></div>`:''}${f.exp?`<div class="tot"><span>Express slot</span><span>${rs(f.exp)}</span></div>`:''}${f.card?`<div class="tot"><span>Designer card</span><span>${rs(f.card)}</span></div>`:''}<div class="tot big"><span>Total</span><span>${rs(f.total)}</span></div>
 <button class="full" id="placeOrder" style="margin-top:12px">Continue to Shopify Checkout</button>
 ${fxNote()}
 <p class="muted small" style="margin:8px 0 0;text-align:center">No account needed. Shopify checkout is charged in PKR.</p></div>`;
}
function readCo(){$$('#co [data-f]').forEach(e=>{S.co.f[e.dataset.f]=e.type==='checkbox'?e.checked:e.value});save()}
function renderCheckout(){
 if(!S.cart.length){$('#co').innerHTML=`<div class="empty"><h2>Your cart is empty</h2><p class="muted">Add something first.</p><a class="btn" href="#shop">Go to the shop</a></div>`;return}
 const c=S.co,F=c.f,v=k=>esc(F[k]??'');
 if(onlyBread())c.gift=false;
 if(c.gift&&c.pay==='cod'&&!F.allowCod)c.pay='bank';
 if(c.gift&&F.unknownAddr&&c.pay==='cod')c.pay='bank';
 sanitizeSavedDates();
 if(typeof c.date!=='string'||!c.date||isPastArrival(c.date)||c.date<cartLeadMin()||!slotsFor(c.date).some(s=>s.ok))c.date=firstOpenDay();
 if(c.slot&&!slotsFor(c.date).some(s=>s.t===c.slot&&s.ok))c.slot='';
 if(!calM||calM<pktTodayIso().slice(0,7))calM=c.date.slice(0,7);
 applyDateMins();
 const sl=slotsFor(c.date),note=F.note??'',notePh=(OCC.find(o=>o[0]===S.occ)?.[1]||'Write an optional card message'),pre=offOf(c.date)>=2;
 $('#co').innerHTML=`<div class="crumbs"><a href="#shop">Keep shopping</a></div><div class="co"><div>
 <h2 style="margin:6px 0 12px">Checkout</h2>
 <p class="note">Secure Shopify Checkout — you'll be redirected to FUDJ Bakers on Shopify to choose payment (COD, card, or bank transfer) and confirm your order.</p>
 ${S.cart.some(l=>l.decor)?'<p class="note">This order includes decoration. Full setups need 24 hours notice. Supplies are billed at actual cost after you approve the receipts.</p>':''}
 ${hasCustomCake()?'<p class="note">This order includes a custom cake. Earliest delivery is 48 hours from today.</p>':''}
 <div class="blk"><h3><i>1</i>Who is this for?</h3>
  ${onlyBread()?'':`<div class="seg"><button data-gift="0" class="${!c.gift?'on':''}">Order for Myself<small>To my address</small></button><button data-gift="1" class="${c.gift?'on':''}">Send as a Gift<small>To someone else</small></button></div>`}
  <div class="g2"><label class="f"><span>Your name</span><input data-f="name" value="${v('name')}" autocomplete="name"></label><label class="f"><span>Your WhatsApp number</span><input data-f="phone" type="tel" inputmode="tel" value="${v('phone')}" placeholder="0300 1234567" autocomplete="tel"></label></div>
  <label class="f"><span>Your email (optional)</span><input data-f="email" type="email" value="${v('email')}" placeholder="you@email.com" autocomplete="email"></label>
  ${c.gift?`<div class="g2"><label class="f"><span>Their name</span><input data-f="rname" value="${v('rname')}"></label><label class="f"><span>Their phone number</span><input data-f="rphone" type="tel" inputmode="tel" value="${v('rphone')}"></label></div>
  <label class="check"><input type="checkbox" data-f="unknownAddr" ${F.unknownAddr?'checked':''}> Send without knowing the recipient's address. You pay now; FUDJ discreetly collects the address from them.</label>
  ${F.unknownAddr?'<p class="note">Address fields are hidden. FUDJ will discreetly collect the recipient address. This order must be sender-paid.</p>':''}`:''}
  ${c.gift&&F.unknownAddr?'':`<div class="g2"><label class="f"><span>Area</span><select data-f="area" id="coArea">${areaOptions(S.area)}</select></label><label class="f"><span>House and street</span><input data-f="addr" value="${v('addr')}" placeholder="House 12, Street 4, Block K" autocomplete="street-address"></label></div>
  <label class="f"><span>Landmark or map-pin note</span><input data-f="landmark" value="${v('landmark')}" placeholder="Near the mosque, pin: 31.47, 74.40"></label>`}
  ${c.gift?`<label class="f"><span>${S.cart.some(l=>l.design)?'Gift tag note (free)':'Card note (optional)'}</span><textarea data-f="note" rows="2" maxlength="200" placeholder="${esc(notePh)}">${esc(note)}</textarea></label>
  ${S.occ?`<div class="chips"><button type="button" data-notesug="${esc(notePh)}">Use suggested note</button></div>`:''}
  ${S.cart.some(l=>l.design)?'<p class="preo">Your designed card is in the cart, so we print that one. This note goes on a small gift tag.</p>':`<p class="lbl">Card style</p><div class="cstyle"><button data-cstyle="" class="${!c.card?'on':''}"><div class="th"><div class="plain">Your note</div></div>Plain<small>Free</small></button>${CARDS.map(id=>{const p=byId(id);return `<button data-cstyle="${id}" class="${c.card===id?'on':''}"><div class="th">${art(p)}</div>${esc(p.n.replace(/ Card$/,''))}<small>+${rs(p.sz[0][1])}</small></button>`}).join('')}</div><p class="small" style="margin:-4px 0 12px"><a href="#studio" style="color:var(--or-d);font-weight:600">Open Card Studio</a> for English or Urdu, photos and stickers.</p>`}
  <div class="g2"><label class="f"><span>Sign it from</span><input data-f="from" value="${v('from')}" placeholder="Love, Sara and Ali"></label><label class="check" style="align-self:center"><input type="checkbox" data-f="surprise" ${F.surprise!==false?'checked':''}> Keep it a surprise</label></div>
  <label class="check"><input type="checkbox" data-f="anon" ${F.anon?'checked':''}> Send anonymously — hide my name on the card</label>
  <label class="check"><input type="checkbox" data-f="saveplan" ${F.saveplan?'checked':''}> Save this date to my birthday planner and remind me next year</label>`:''}
 </div>
 <div class="blk" id="timeBlk"><h3><i>2</i>Delivery date and time</h3>
  <div class="when"><div>${calHtml(c.date,{month:calM,min:cartLeadMin()})}</div><div>
   <p class="seld">${esc(fullLabel(c.date))}</p>
   <div class="err date-err" id="coDateErr" role="alert"></div>
   ${S.planning&&S.planning.date===c.date?`<div class="preo">Set from your birthday planner for ${esc(S.planning.name)}.</div>`:''}
   ${pre?`<div class="preo">Pre-order. We bake it fresh on the day and confirm on WhatsApp the day before.</div>`:''}
   <div class="slots">${sl.map(s=>`<button data-slot="${esc(s.t)}" ${s.ok?'':'disabled'} class="${c.slot===s.t?'on':''}${s.bk?' bk':''}">${esc(s.t)}<small>${s.ok?esc(s.sub):s.bk?'Fully booked':'Closed'}</small></button>`).join('')}</div>
  </div></div>
  <label class="f" style="margin:12px 0 0"><span>Rider instructions (optional)</span><input data-f="notes" value="${v('notes')}" placeholder="Call the guard first"></label>
 </div>
 <div class="blk"><h3><i>3</i>Add a gift <span class="muted small" style="font:400 13px 'Plus Jakarta Sans',sans-serif">optional</span></h3><div class="minis">${ADDONS.map(a=>mini(byId(a))).join('')}</div></div>
 <div class="blk"><h3><i>4</i>Payment</h3><p class="note" style="margin:0">Secure Shopify Checkout — you'll be redirected to FUDJ Bakers on Shopify to choose payment (COD, card, or bank transfer) and confirm your order.</p></div>
 <div class="err" id="coErr" role="alert"></div>
 </div>${sumBox()}</div>`;
}
function validateCo(){
 readCo();const c=S.co,F=c.f,bad=[];const ph=x=>/^[0-9+ ]{10,15}$/.test((x||'').trim());
 $$('#co .bad').forEach(e=>e.classList.remove('bad'));
 const need=(k,ok,label)=>{if(!ok){bad.push(label);$(`#co [data-f="${k}"]`)?.classList.add('bad')}};
 need('name',F.name,'your name');need('phone',ph(F.phone),'your WhatsApp number');
 if(c.gift){need('rname',F.rname,'their name');need('rphone',ph(F.rphone),'their phone number')}
 if(!(c.gift&&F.unknownAddr))need('addr',F.addr,'the house and street');
 if(!c.date||isPastArrival(c.date)||c.date<cartLeadMin()){bad.push('a delivery date of today or later');if($('#coDateErr'))$('#coDateErr').textContent=PAST_DATE_MSG}
 const s=slotsFor(c.date).find(x=>x.t===c.slot);if(!s||!s.ok)bad.push('a delivery time');
 if(S.cart.some(l=>l.decor)&&offOf(c.date)<1)bad.push('a decoration date at least 24 hours ahead');
 if(hasCustomCake()&&offOf(c.date)<2)bad.push('a custom cake date at least 48 hours ahead');
 if(bad.length){$('#coErr').textContent='Please add '+bad.join(', ')+'.';($('#co .bad')||$('#timeBlk')).scrollIntoView({block:'center',behavior:'smooth'});return false}
 return true;
}
function placeOrder(){
 if(!validateCo())return;
 if(S.cart.some(l=>!canSell(byId(l.id)))){$('#coErr').textContent=window.FUDJ_CATALOGUE_UI?FUDJ_CATALOGUE_UI.COMING_SOON:'This cart contains an item that is not available yet.';return}
 const c=S.co,f=fees();
 if(S.cart.some(l=>l.design))c.card='';
 const buyOnly=S.cart.length>0&&S.cart.every(l=>l.id==='buy'||l.buy);
 if(buyOnly){
  const no=token();
  S.orders.unshift({no,at:Date.now(),date:c.date,items:JSON.parse(JSON.stringify(S.cart)),co:JSON.parse(JSON.stringify(c)),area:S.area,fees:f,day:fullLabel(c.date),concierge:1});
  S.orders=S.orders.slice(0,10);S.st[no]=0;
  if(c.gift&&c.f.saveplan&&c.f.rname)S.plan.push({id:'p'+Date.now(),name:c.f.rname,rel:'',occ:S.occ||'Birthday',md:md(c.date),rem:'3',wa:true});
  S.planning=null;S.cart=[];S.co=Object.assign(blankCo(),{f:{name:c.f.name,phone:c.f.phone,email:c.f.email}});calM=null;save();
  location.hash='confirmed';
  return;
 }
 let built;
 if(!c.date||isPastArrival(c.date)||c.date<cartLeadMin()){$('#coErr').textContent=PAST_DATE_MSG;return}
 try{built=window.FUDJ_SHOPIFY.buildShopifyCheckout({cart:S.cart,co:c,area:S.area,nameOf:id=>byId(id)?.n||id})}
 catch(err){$('#coErr').textContent=err.message||'This cart could not be sent to Shopify checkout.';return}
 if(c.gift&&c.f.saveplan&&c.f.rname)S.plan.push({id:'p'+Date.now(),name:c.f.rname,rel:'',occ:S.occ||'Birthday',md:md(c.date),rem:'3',wa:true});
 save();
 window.location.href=built.url;
}
function orderText(o){
 const F=o.co.f,L=[`FUDJ order ${o.no}`,''];
 o.items.forEach(l=>{const p=byId(l.id);if(l.buy){L.push(`Buy it for me: ${l.buy.what}${l.buy.store?' from '+l.buy.store:''}. Item budget ${pkr(l.buy.budget)}, service ${pkr(l.buy.fee)}${l.buy.wrap?', gift wrap':''}. Estimate ${pkr(lineTotal(l))}`);return}if(l.decor){const d=l.decor;L.push(`Decoration: ${d.type} in ${d.area} on ${d.date}, ${d.window}. Setup fee ${pkr(5000)}. Supplies est. ${pkr(d.estMin)}-${pkr(d.estMax)} at actual cost after approval. Theme: ${d.palette}${d.notes?'. Notes: '+d.notes:''}${d.supplies.length?'. Supplies: '+d.supplies.join(', '):''}`);return}L.push(`${l.qty} x ${p.n}, ${l.size}${l.opt?' ('+l.opt+')':''}${l.msg?', "'+l.msg+'"':''}${p.photo?(l.photo?', photo added in the app':', photo to follow'):''}${l.design?`, card front "${l.design.front}"${l.design.to?' for '+l.design.to:''}${l.design.photo?' with photo':''}, ${FONTS[l.design.font]?.[0]||'Script'} font${l.design.from?', signed '+l.design.from:''}`:''}: ${pkr(lineTotal(l))}`)});
 L.push('',`Total: ${pkr(o.fees.total)} (${payName[o.co.pay]})`,`From: ${F.name}, ${F.phone}`);
 if(o.co.gift){L.push(`To: ${F.rname}, ${F.rphone}`);if(F.unknownAddr)L.push('Address: sender asked FUDJ to collect it from the recipient');if(F.note)L.push(`Card: "${F.note}"${F.from&&!F.anon?', '+F.from:''}`);if(o.co.card)L.push(`Card design: ${byId(o.co.card).n}`);L.push(F.surprise!==false?'Keep it a surprise':'OK to call ahead');if(F.anon)L.push('Anonymous gift')}
 L.push(`Address: ${F.unknownAddr?'To be collected':F.addr}, ${o.area}, Lahore`,`When: ${o.day}, ${o.co.slot}`);if(F.landmark)L.push(`Landmark: ${F.landmark}`);if(F.notes)L.push(`Rider note: ${F.notes}`);if(F.email)L.push(`Email: ${F.email}`);
 return L.join('\n');
}
const trackHtml=(step,buy)=>`<div class="track">${(buy?CSTAGES:STAGES).map((t,i)=>`<div class="${i<=step?'on':''}"><i></i><span><b>${t[0]}</b><small>${t[1]}</small></span></div>`).join('')}</div>`;
function renderConfirmed(){
 const o=S.orders[0];if(!o){location.hash='home';return}
 const bank=o.concierge?'':(o.co.pay==='bank'?`<div class="receipt"><p class="lbl">Bank transfer</p><p class="small" style="margin:0">We will send the account details on WhatsApp. Use order ${o.no} as the reference. Do not transfer until those details arrive.</p></div>`:'');
 const extra=o.fees.base+o.fees.mid+o.fees.exp+(o.fees.card||0);
 $('#conf').innerHTML=`<div class="done"><div class="ok">${icon('M5 12l5 5L20 7')}</div><h2>${o.concierge?'Concierge request received':'Thank you, your order is in'}</h2><p class="muted">${o.concierge?'This Buy it for me request has no Shopify payment yet. We message you on WhatsApp with the real shop price before the rider buys.':(o.co.gift?`We'll deliver to ${esc(o.co.f.rname)} on `:'Arriving ')+esc(o.day)+', '+esc(o.co.slot)+'.'}${!o.concierge&&offOf(o.date)>=2?' We confirm on WhatsApp the day before.':''}${!o.concierge&&o.items.some(l=>l.buy)?' For Buy it for me, we message you the real price before the rider buys.':''}</p><div class="ordno">${o.no}</div>${bank}
 <div class="receipt">${o.items.map(l=>`<div class="tot"><span>${l.qty} × ${esc(byId(l.id).n)}, ${esc(l.size)}</span><span>${rs(lineTotal(l))}</span></div>`).join('')}${o.fees.disc?`<div class="tot"><span>Promo</span><span>−${rs(o.fees.disc)}</span></div>`:''}<div class="tot"><span>Delivery, slot and card</span><span>${rs(extra)}</span></div><div class="tot big"><span>${o.concierge?'Estimate':'Total, '+(payName[o.co.pay]||'Shopify checkout').toLowerCase()}</span><span>${rs(o.fees.total)}</span></div></div>
 <p class="lbl" style="text-align:left">Your gift</p>${giftScene(o.items,{cap:esc((o.co.gift&&o.co.f.rname?'For '+o.co.f.rname:'Your order')+' · '+shortLabel(o.date)+', '+o.co.slot),card:o.co.gift?o.co.card:'',note:o.co.gift?o.co.f.note:''})}
 ${trackHtml(0,o.items.some(l=>l.buy))}
 <div class="nav2"><a class="btn" href="${wa(orderText(o))}" target="_blank" rel="noopener">Send a copy on WhatsApp</a><a class="btn ghost" href="#track-${o.no}">Track this order</a></div>
 <p class="muted small" style="margin-top:12px">${o.concierge?'No Shopify checkout was opened because this request has no catalog items to charge yet.':'Paid catalog orders continue on Shopify checkout.'} Track this order with your FUDJ order number, or ask us on WhatsApp.</p></div>`;
}

/* ---------- FUDJ Card Studio ---------- */
const BGC={'confetti':'#ffffff','rose':'#fde4ea','gold':'#1f1915','kids':'#e4f4ff','eid':'#132a52','cloud':'#eef0ff','t-wreath':'#fbf6ef','t-botanic':'#f2f6ef','t-cake':'#fff6ec','t-balloon':'#eef7ff','t-mehndi':'#6e1a28','t-lantern':'#12312d','t-stars':'#1b1f4b','t-water':'#ffffff','t-terrazzo':'#f7efe6','t-heart':'#fdf1ee','b-cream':'#fffaf3','b-pink':'#ffe3ea','b-sky':'#e3f1ff','b-mint':'#e3f6ec','b-ink':'#22201f','inside':'#fffdf8'};
const TCOL={'confetti':'#2a160e','rose':'#a8244a','gold':'#e8c46e','kids':'#1d3b6b','eid':'#f3d38a','cloud':'#45406e','t-wreath':'#5b3a29','t-botanic':'#3f5a3b','t-cake':'#7a3e2b','t-balloon':'#1d3b6b','t-mehndi':'#f1cf7c','t-lantern':'#f1cf7c','t-stars':'#f1cf7c','t-water':'#b5446e','t-terrazzo':'#264653','t-heart':'#b83250','b-cream':'#4a2512','b-pink':'#a8244a','b-sky':'#1d3b6b','b-mint':'#2d6a4f','b-ink':'#f1cf7c'};
const TY={'t-cake':9,'t-balloon':66,'t-mehndi':68,'t-lantern':70,'t-heart':68,'kids':54,'eid':54};
const STPL=['t-wreath','t-cake','t-mehndi','t-balloon','t-lantern','t-botanic','t-stars','t-water','t-terrazzo','t-heart','confetti','rose','gold','kids','eid','cloud','b-cream','b-pink','b-sky','b-mint','b-ink'];
const STNAME={'t-wreath':'Floral wreath','t-cake':'Make a wish','t-mehndi':'Mehndi','t-balloon':'Balloons','t-lantern':'Eid lanterns','t-botanic':'Eucalyptus','t-stars':'Starry night','t-water':'Watercolour','t-terrazzo':'Terrazzo','t-heart':'Line heart','confetti':'Confetti','rose':'Rose garden','gold':'Gold script','kids':'Party','eid':'Crescent','cloud':'Cloud','b-cream':'Plain cream','b-pink':'Plain pink','b-sky':'Plain sky','b-mint':'Plain mint','b-ink':'Plain dark'};
function oldDecoG(t){
 const cs=(a)=>a.map(([x,y,r,c])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
 if(t==='confetti')return cs([[11,13,3,'#ff7420'],[48,10,2.4,'#3bb4f2'],[14,69,3,'#ffc93c'],[50,66,3,'#ff5c8a'],[40,24,1.8,'#7c5cff'],[6,44,1.8,'#2fbf71'],[54,42,1.5,'#ff7420'],[28,74,1.3,'#3bb4f2']]);
 if(t==='rose')return cs([[0,0,14,'#f7a1b5'],[60,80,17,'#f48aa4'],[55,6,6,'#fbc7d3'],[5,74,5.5,'#fbc7d3']]);
 if(t==='gold')return `<rect x="3" y="3" width="54" height="74" fill="none" stroke="#c9a050" stroke-width=".5"/><rect x="4.4" y="4.4" width="51.2" height="71.2" fill="none" stroke="#c9a050" stroke-width=".2"/>`;
 if(t==='kids')return [[16,16,'#ff6b6b'],[30,11,'#ffc93c'],[44,16,'#4dabf7']].map(([x,y,c])=>`<path d="M${x} ${y+7}Q${x+2} ${y+15} 30 34" stroke="#9a8b84" stroke-width=".3" fill="none"/><ellipse cx="${x}" cy="${y}" rx="5.4" ry="6.6" fill="${c}"/>`).join('');
 if(t==='eid')return `<path d="M41 22a8 8 0 1 1-5-14a6.3 6.3 0 1 0 5 14z" fill="#f3d38a"/>`;
 if(t==='cloud')return `<ellipse cx="18" cy="16" rx="16" ry="7" fill="#fff"/><ellipse cx="42" cy="12" rx="13" ry="6" fill="#fff"/><ellipse cx="36" cy="68" rx="14" ry="6" fill="#fff"/>`;
 return '';
}
const decoG=t=>t.startsWith('t-')?(deco(t),DECOG[t]||''):oldDecoG(t);
const svgURL=(inner,vb='0 0 60 80',w=600,h=800)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${inner}</svg>`);
const BGURL={};
const bgURL=t=>BGURL[t]||(BGURL[t]=svgURL(`<rect width="60" height="80" fill="${BGC[t]||'#fff'}"/>${t==='inside'?'<path d="M0 0h1.2v80H0z" fill="#0000000f"/>':decoG(t)}`));
const STK={
 heart:'<path d="M50 88C20 66 6 50 6 32 6 18 17 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 13 0 24 10 24 24 0 18-14 34-44 56z" fill="#e0284f"/><ellipse cx="30" cy="27" rx="9" ry="5" fill="#ffffff66" transform="rotate(-32 30 27)"/>',
 star:'<polygon points="50,6 61,37 94,37 67,57 77,90 50,70 23,90 33,57 6,37 39,37" fill="#f2b632" stroke="#d1921a" stroke-width="2"/>',
 balloon:'<ellipse cx="50" cy="38" rx="27" ry="33" fill="#ff8fab"/><ellipse cx="40" cy="24" rx="6" ry="10" fill="#ffffff88" transform="rotate(-25 40 24)"/><path d="M46 72h8l-4-5z" fill="#ff8fab"/><path d="M50 72q-8 12 2 26" stroke="#8d7b72" stroke-width="1.6" fill="none"/>',
 sprinkles:'<g stroke-linecap="round" stroke-width="7" fill="none"><path d="M14 18l14 14" stroke="#a7665a"/><path d="M70 12l-14 15" stroke="#c9503a"/><path d="M20 70l-6 16" stroke="#94e6f4"/><path d="M52 50l16-8" stroke="#63b4f0"/><path d="M78 76l12 14" stroke="#e07480"/><path d="M40 88l10-14" stroke="#c8f99a"/><path d="M84 38l10 4" stroke="#bb6cdd"/></g>',
 cake:'<ellipse cx="50" cy="88" rx="40" ry="5" fill="#ead6c6"/><rect x="16" y="56" width="68" height="32" rx="4" fill="#f6b8c6"/><rect x="26" y="36" width="48" height="22" rx="4" fill="#fde8d6"/><path d="M16 60q4 7 8 0q4 8 8 0q4 7 8 0q4 8 8 0q4 7 8 0q4 8 8 0q4 7 8 0q4 8 8 0q2 4 4 0V56H16z" fill="#7a3e2b"/><rect x="48.5" y="20" width="3" height="16" rx="1" fill="#7cc6f2"/><path d="M50 10q4 5 0 9q-4-4 0-9z" fill="#ffb703"/>',
 crescent:'<path d="M70 78a34 34 0 1 1-20-62a27 27 0 1 0 20 62z" fill="#f1cf7c"/><polygon points="76,26 79,34 87,34 81,39 83,47 76,42 69,47 71,39 65,34 73,34" fill="#f1cf7c"/>',
 flower:'<g fill="#f4a6b8"><circle cx="50" cy="28" r="16"/><circle cx="72" cy="44" r="16"/><circle cx="64" cy="70" r="16"/><circle cx="36" cy="70" r="16"/><circle cx="28" cy="44" r="16"/></g><circle cx="50" cy="52" r="11" fill="#ffd166"/>',
 gift:'<rect x="14" y="40" width="72" height="50" rx="4" fill="#e8712c"/><rect x="10" y="30" width="80" height="14" rx="3" fill="#f28a4b"/><rect x="45" y="30" width="10" height="60" fill="#fff1c9"/><path d="M50 30c-10-16-28-12-22-2 4 6 22 2 22 2zM50 30c10-16 28-12 22-2-4 6-22 2-22 2z" fill="#fff1c9"/>',
 dots:'<g><circle cx="18" cy="20" r="7" fill="#ff7420"/><circle cx="76" cy="16" r="5" fill="#3bb4f2"/><circle cx="50" cy="48" r="6" fill="#ffc93c"/><circle cx="20" cy="80" r="5" fill="#2fbf71"/><circle cx="82" cy="76" r="7" fill="#ff5c8a"/><circle cx="84" cy="46" r="3.5" fill="#7c5cff"/></g>'
};
const stkURL=k=>svgURL(STK[k],'0 0 100 100',300,300);
let studio=null;
const sSnap=()=>JSON.stringify(studio.pages);
function sCommit(){studio.hist=studio.hist.slice(0,studio.hi+1);studio.hist.push(sSnap());if(studio.hist.length>40)studio.hist.shift();studio.hi=studio.hist.length-1}
function newStudio(pid){
 const p=byId(pid)||byId('card-wreath'),tpl=p.art,c=TCOL[tpl]||'#4a2512',to=S.co.gift&&S.co.f.rname||'';
 studio={pid:p.id,tpl,page:'front',sel:0,si:0,mode:'quick',rtl:false,qr:'',qrPriv:true,pages:{front:[{t:'text',v:p.at,x:8,y:TY[tpl]??40,w:84,s:9,c,a:'center',f:'script',r:0}],inside:[{t:'text',v:(to?'Dear '+to+',\n\n':'')+'Write your message here.\n\nLove,',x:10,y:22,w:80,s:5.4,c:'#3a2a24',a:'center',f:'script',r:0}]},hist:[],hi:-1,stk:false,pf:''};
 sCommit();
}
function layerHtml(l,i){
 const on=studio.sel===i,base=`left:${l.x}%;top:${l.y}%;width:${l.w}%;transform:rotate(${l.r||0}deg)`;
 const h=on?`<i class="rz" data-rz="${i}" aria-hidden="true"></i>`:'';
 if(l.t==='text')return `<div class="ly lt${on?' on':''}${l.f==='urdu'||studio.rtl?' rtl':''}" data-ly="${i}" style="${base};font-size:${l.s}cqw;color:${l.c};text-align:${l.f==='urdu'||studio.rtl?'right':l.a};${fstyle(l.f)}">${esc(l.v).replace(/\n/g,'<br>')||'&nbsp;'}${h}</div>`;
 return `<div class="ly li sh-${l.sh||'sq'}${l.bd?' bd':''}${on?' on':''}" data-ly="${i}" style="${base};aspect-ratio:${l.ar}"><img src="${l.src}" alt="" draggable="false">${h}</div>`;
}
function stageHtml(){return `<div class="stage${studio.rtl?' rtl':''}" id="stage"><img class="sbg" src="${bgURL(studio.page==='front'?studio.tpl:'inside')}" alt="" draggable="false">${studio.pages[studio.page].map(layerHtml).join('')}</div>`}
function panelHtml(){
 const L=studio.pages[studio.page],l=L[studio.sel];
 if(!l)return `<p class="lbl">Edit</p><p class="muted small" style="margin:0">Tap words, a photo or a sticker on the card to change it. Drag to move it, and pull the corner dot to make it bigger.</p>`;
 const common=`<label class="f" style="margin-top:4px"><span>Tilt</span><input type="range" id="lyRot" min="-30" max="30" step="1" value="${l.r||0}"></label>
 <div class="lyacts"><button class="ghost" data-lyz="1">Bring forward</button><button class="ghost" data-lyz="-1">Send back</button><button class="ghost" data-lydup="1">Copy</button><button class="ghost dangerb" data-lydel="1">Delete</button></div>`;
 if(l.t==='text')return `<p class="lbl">Words</p><textarea id="lyText" rows="3" maxlength="240">${esc(l.v)}</textarea>
 <p class="lbl" style="margin-top:10px">Font</p><div class="chips">${Object.entries(FONTS).map(([k,f])=>`<button data-lyf="${k}" class="${l.f===k?'on':''}" style="${fstyle(k)}">${f[0]}</button>`).join('')}</div>
 <label class="f"><span>Size</span><input type="range" id="lySize" min="3" max="18" step=".5" value="${l.s}"></label>
 <p class="lbl">Colour</p><div class="sw">${[TCOL[studio.tpl]||'#4a2512','#3a2a24','#c8102e','#e8712c','#1d4ed8','#2d6a4f','#b8860b','#ffffff'].filter((c,i,a)=>a.indexOf(c)===i).map(c=>`<button data-lyc="${c}" class="${l.c===c?'on':''}" aria-label="Colour ${c}" style="background:${c}!important"></button>`).join('')}</div>
 <p class="lbl">Align</p><div class="chips">${[['left','Left'],['center','Centre'],['right','Right']].map(a=>`<button data-lya="${a[0]}" class="${l.a===a[0]?'on':''}">${a[1]}</button>`).join('')}</div>${common}`;
 return `<p class="lbl">${l.k?'Sticker':'Photo'}</p>${l.k?'':`<p class="lbl" style="font-weight:500">Shape</p><div class="chips">${[['sq','Square'],['rd','Rounded'],['ci','Circle']].map(s=>`<button data-lysh="${s[0]}" class="${(l.sh||'sq')===s[0]?'on':''}">${s[1]}</button>`).join('')}</div><label class="check"><input type="checkbox" id="lyBd" ${l.bd?'checked':''}> White border</label><label class="btn ghost" for="stFile" data-repl="1" style="min-height:40px;margin:4px 0 8px">Replace photo</label>`}${common}`;
}
function renderStudio(pid){
 if(!studio||(pid&&studio.pid!==pid&&byId(pid)?.c==='cards'))newStudio(pid||'card-wreath');
 const p=byId(studio.pid);
 const sugg=(QMSG[S.occ]||QMSG.Birthday);
 $('#stv').innerHTML=`<div class="crumbs"><a href="#shop-cards">Cards</a> / Card Studio</div>
 <div class="sthead"><div><h2 style="margin:6px 0 4px">FUDJ Card Studio</h2><p class="muted" style="margin:0">English and Urdu, photos, stickers, and a print preview. Quick mode covers the message; Advanced lets you move every layer.</p></div></div>
 <div class="seg" style="max-width:420px"><button data-smode="quick" class="${studio.mode!=='adv'?'on':''}">Quick<small>Message and template</small></button><button data-smode="adv" class="${studio.mode==='adv'?'on':''}">Advanced<small>Move, resize, stickers</small></button></div>
 <div class="studio"><div class="sleft">
  <div class="seg pgtabs"><button data-spg="front" class="${studio.page==='front'?'on':''}">Front</button><button data-spg="inside" class="${studio.page==='inside'?'on':''}">Inside</button></div>
  <div class="stwrap" id="stwrap">${stageHtml()}</div>
  ${studio.mode==='adv'?`<div class="tools"><button data-sadd="text">${icon('M5 6h14M12 6v13')}<span>Text</span></button><label class="btn" for="stFile">${icon('M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z')}<span>Photo</span></label><button data-stk="1" class="${studio.stk?'on':''}">${icon('M12 3l2.6 5.8 6.4.7-4.8 4.3 1.4 6.2L12 17l-5.6 3 1.4-6.2L3 9.5l6.4-.7z')}<span>Sticker</span></button><button data-sundo="1" ${studio.hi<1?'disabled':''} aria-label="Undo">${icon('M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3')}</button><button data-sredo="1" ${studio.hi>=studio.hist.length-1?'disabled':''} aria-label="Redo">${icon('M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3')}</button><input type="file" id="stFile" accept="image/*" class="vh"></div>
  ${studio.stk?`<div class="stks">${Object.keys(STK).map(k=>`<button data-sstk="${k}" aria-label="Add ${k} sticker"><img src="${stkURL(k)}" alt=""></button>`).join('')}</div>`:''}`:`<p class="muted small">Quick mode: pick a template, write the message, add a photo. Switch to Advanced to drag layers.</p><label class="btn ghost" for="stFile">Add a photo</label><input type="file" id="stFile" accept="image/*" class="vh">`}
 </div><div class="sright">
  <div class="panel" id="sPanel">${studio.mode==='adv'?panelHtml():quickPanel()}</div>
  <p class="lbl" style="margin-top:14px">Occasion templates</p><div class="tgal">${STPL.map(t=>`<button data-stpl="${t}" class="${studio.tpl===t?'on':''}"><img src="${bgURL(t)}" alt=""><small>${STNAME[t]}</small></button>`).join('')}</div>
  <p class="lbl">Quick messages</p><div class="chips">${sugg.map(m=>`<button data-sugg="${esc(m)}">${esc(m)}</button>`).join('')}</div>
  <label class="check"><input type="checkbox" id="stRtl" ${studio.rtl?'checked':''}> Urdu / RTL layout with Noto Nastaliq Urdu</label>
  <label class="f"><span>Optional QR voice or video greeting link</span><input id="stQr" value="${esc(studio.qr||'')}" placeholder="https:// link to a private greeting"></label>
  <p class="muted small">Privacy: only share a link you control. Anyone with the printed QR can open it. Leave blank if you prefer a paper-only card.</p>
  <div class="panel sbuy"><p class="lbl">Card size</p><div class="opts">${p.sz.map((s,i)=>`<button data-ssz="${i}" class="${studio.si===i?'on':''}">${esc(s[0])}<small>${rs(s[1])}</small></button>`).join('')}</div>
   <button class="full" id="sAdd">Add card to cart · ${rs(p.sz[studio.si][1])}</button>
   <button class="ghost full" id="sPrint" style="margin-top:8px">See the print preview</button>
   <div id="sPf">${studio.pf?`<p class="muted small" style="margin:10px 0 6px">Print preview, 1500 by 2000 pixels. This is the file the bakery would print.</p><img class="pfimg" src="${studio.pf}" alt="Print file preview"><a class="small" download="fudj-card.png" href="${studio.pf}" style="color:var(--or-d);font-weight:600">Download it</a>`:''}</div>
  </div>
 </div></div>`;
}
function quickPanel(){
 const L=studio.pages[studio.page],l=L.find(x=>x.t==='text')||L[0];
 return `<p class="lbl">${studio.page==='front'?'Front words':'Inside message'}</p><textarea id="lyText" rows="4" maxlength="240">${esc(l&&l.v||'')}</textarea>
 <p class="lbl">Font</p><div class="chips">${Object.entries(FONTS).map(([k,f])=>`<button data-lyf="${k}" class="${l&&l.f===k?'on':''}" style="${fstyle(k)}">${f[0]}</button>`).join('')}</div>`;
}
function drawStage(){$('#stwrap').innerHTML=stageHtml()}
function drawPanel(){$('#sPanel').innerHTML=panelHtml()}
function selLayer(){const L=studio.pages[studio.page];if(studio.mode!=='adv'){const i=L.findIndex(x=>x.t==='text');studio.sel=i<0?0:i}return L[studio.sel]}
let drag=null;
document.addEventListener('pointerdown',e=>{
 const st=e.target.closest('#stage');if(!st)return;
 const rz=e.target.closest('[data-rz]'),ly=e.target.closest('[data-ly]');
 if(!ly&&!rz){if(studio.sel!==null){studio.sel=null;drawStage();drawPanel()}return}
 const i=+(rz?rz.dataset.rz:ly.dataset.ly),l=studio.pages[studio.page][i];
 if(studio.sel!==i){studio.sel=i;drawStage();drawPanel()}
 const r=$('#stage').getBoundingClientRect();
 drag={i,rz:!!rz,sx:e.clientX,sy:e.clientY,x:l.x,y:l.y,w:l.w,W:r.width,H:r.height,moved:false};
 e.preventDefault();
});
document.addEventListener('pointermove',e=>{
 if(!drag)return;const l=studio.pages[studio.page][drag.i],dx=(e.clientX-drag.sx)/drag.W*100,dy=(e.clientY-drag.sy)/drag.H*100;
 if(Math.abs(dx)+Math.abs(dy)>.3)drag.moved=true;
 if(drag.rz)l.w=Math.max(8,Math.min(110,drag.w+dx));
 else{l.x=Math.max(-40,Math.min(100,drag.x+dx));l.y=Math.max(-20,Math.min(100,drag.y+dy))}
 const el=$(`#stage [data-ly="${drag.i}"]`);if(el){el.style.left=l.x+'%';el.style.top=l.y+'%';el.style.width=l.w+'%'}
});
document.addEventListener('pointerup',()=>{if(drag){if(drag.moved){sCommit();studio.pf='';$('#sPf').innerHTML='';const u=$('[data-sundo]');if(u)u.disabled=false}drag=null}});
function addLayer(l){const L=studio.pages[studio.page];L.push(l);studio.sel=L.length-1;sCommit();studio.pf='';renderStudio()}
async function renderCard(d,page,W=1500){
 await document.fonts.ready;await Promise.all(Object.values(FONTS).map(F=>document.fonts.load(`${F[1]==='italic'?'italic ':''}${F[2]} 40px ${F[3]}`).catch(()=>0)));
 const H=Math.round(W*4/3),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const ld=src=>new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src});
 x.drawImage(await ld(bgURL(page==='front'?d.tpl:'inside')),0,0,W,H);
 for(const l of d.pages[page]){
  const px=l.x/100*W,py=l.y/100*H,pw=l.w/100*W;x.save();
  if(l.t==='text'){
   const F=FONTS[l.f]||FONTS.script,fs=l.s/100*W,lh=fs*1.15;x.font=`${F[1]==='italic'?'italic ':''}${F[2]} ${fs}px ${F[3]}`;x.fillStyle=l.c;x.textBaseline='top';
   const lines=[];String(l.v).split('\n').forEach(par=>{let cur='';par.split(' ').forEach(w=>{const t=cur?cur+' '+w:w;if(x.measureText(t).width>pw&&cur){lines.push(cur);cur=w}else cur=t});lines.push(cur)});
   const hh=lines.length*lh;x.translate(px+pw/2,py+hh/2);x.rotate((l.r||0)*Math.PI/180);x.translate(-pw/2,-hh/2);
   const rtl=l.f==='urdu';x.direction=rtl?'rtl':'ltr';x.textAlign=rtl?'right':l.a==='left'?'left':l.a==='right'?'right':'center';const tx=rtl||l.a==='right'?pw:l.a==='left'?0:pw/2;
   lines.forEach((ln,k)=>x.fillText(ln,tx,k*lh+fs*.05));
  }else{
   const im=await ld(l.src),ph=pw/l.ar;x.translate(px+pw/2,py+ph/2);x.rotate((l.r||0)*Math.PI/180);x.translate(-pw/2,-ph/2);
   const path=new Path2D();if(l.sh==='ci')path.ellipse(pw/2,ph/2,pw/2,ph/2,0,0,Math.PI*2);else if(l.sh==='rd')path.roundRect(0,0,pw,ph,pw*.08);else path.rect(0,0,pw,ph);
   if(l.bd){x.save();x.shadowColor='#0004';x.shadowBlur=W*.01;x.fillStyle='#fff';x.fill(path);x.restore()}
   x.save();x.clip(path);const ir=im.width/im.height;let sw=im.width,sh=im.height,sx=0,sy=0;if(ir>l.ar){sw=im.height*l.ar;sx=(im.width-sw)/2}else{sh=im.width/l.ar;sy=(im.height-sh)/2}x.drawImage(im,sx,sy,sw,sh,0,0,pw,ph);x.restore();
   if(l.bd){x.lineWidth=W*.012;x.strokeStyle='#fff';x.stroke(path)}
  }
  x.restore();
 }
 return c;
}
async function studioAdd(){
 const p=byId(studio.pid),d={studio:1,tpl:studio.tpl,pages:JSON.parse(JSON.stringify(studio.pages))};
 const f=(await renderCard(d,'front',360)).toDataURL('image/jpeg',.85),n=(await renderCard(d,'inside',360)).toDataURL('image/jpeg',.85);
 const t1=d.pages.front.find(l=>l.t==='text'),t2=d.pages.inside.filter(l=>l.t==='text').map(l=>l.v).join('\n');
 Object.assign(d,{thumb:f,thumbIn:n,front:t1?t1.v:'',font:t1?t1.f:'script',photo:(d.pages.front.find(l=>l.t==='img'&&!l.k)||{}).src||''});
 if($('#stQr'))studio.qr=$('#stQr').value.trim();
 d.qr=studio.qr;d.rtl=studio.rtl;
 pushLine({id:p.id,si:studio.si,size:p.sz[studio.si][0],price:p.sz[studio.si][1],qty:1,msg:t2.trim(),design:d});
 toast('Your card is in the cart');openCart();
}

/* ---------- gift preview ---------- */
function renderPreview(){
 const c=S.co,F=c.f;
 if(!S.cart.some(l=>!byId(l.id).bread)){$('#pv').innerHTML=`<div class="empty"><h2>Nothing to preview yet</h2><p class="muted">Add a cake or a gift and you will see it here, put together the way it arrives.</p><a class="btn" href="#shop">Go to the shop</a></div>`;return}
 const cap=esc((c.gift&&F.rname?'For '+F.rname:'Your gift')+(c.date&&c.slot?' · '+shortLabel(c.date)+', '+c.slot:''));
 $('#pv').innerHTML=`<div class="crumbs"><a href="#shop">Keep shopping</a></div><h2 style="margin-top:8px">See your gift</h2><p class="muted">This is how your order comes together, with your cake message, card and photos.</p>
 ${giftScene(S.cart,{cap,card:c.gift?c.card:'',note:c.gift?(F.note??''):''})}
 <div class="pvl">${S.cart.filter(l=>!byId(l.id).bread).map(l=>{const p=byId(l.id);const what=l.design?`Your card: "${esc(l.design.front)}" on the front${l.design.photo?', your photo':''}, ${esc(FONTS[l.design.font]?.[0]||'Script').toLowerCase()} font`:p.photo?(l.photo?'Your photo'+(l.msg?' and "'+esc(l.msg)+'"':''):'Photo to follow on WhatsApp'):p.msg?(l.msg?'Plaque: "'+esc(l.msg)+'"':'No message yet'):l.opt&&!p.build?esc(l.opt):p.build?esc(l.opt):'';return `<div class="li">${lineThumb(l)}<div><div class="t">${l.qty} × ${esc(p.n)}</div><small>${what}</small></div><a class="small" href="#product-${p.id}" style="color:var(--or-d);font-weight:600">${p.photo||p.note?'Add another':'View'}</a></div>`}).join('')}</div>
 <p class="muted small" style="margin-top:12px">The preview is a guide to colours and layout. Every gift is packed by hand, and we send you a photo before it leaves.</p>
 <div class="nav2"><a class="btn ghost" href="#shop">Add more</a><a class="btn" href="#checkout">Checkout · ${rs(fees().total)}</a></div>`;
}

/* ---------- buy it for me ---------- */
let buyPh='';
const BEX=[['A cake from another bakery','A 2 lb chocolate cake from a bakery near you, with Happy Birthday on top'],['Flowers','A bunch of red roses from a florist, about 20 stems'],['Perfume or gift set','A perfume gift set for men, budget below'],['A toy for a child','A soft toy or a building set for a 6 year old'],['Groceries or fruit','A fruit basket with mangoes and grapes']];
function renderBuy(){
 const keep={w:$('#bWhat')?.value,s:$('#bStore')?.value,b:$('#bBudget')?.value,x:$('#bWrap')?.checked};
 $('#buyv').innerHTML=`<h2>Buy it for me</h2><p class="muted">Want a cake from another bakery, flowers, perfume or anything from any shop in Lahore? Tell us what to get. Our rider buys it, wraps it and brings it with your card on the day you pick.</p>
 <div class="steps4"><div><b>1</b>Tell us what and where</div><div><b>2</b>We confirm the price on WhatsApp</div><div><b>3</b>The rider buys it and sends the receipt</div><div><b>4</b>Delivered on your date</div></div>
 <div class="pl"><div class="panel">
  <p class="lbl">Ideas</p><div class="chips">${BEX.map(e=>`<button data-bex="${esc(e[1])}">${esc(e[0])}</button>`).join('')}</div>
  <label class="f"><span>What should we buy?</span><textarea id="bWhat" rows="3" maxlength="300" placeholder="Describe the item, size, colour and any message"></textarea></label>
  <label class="f"><span>Which shop or link (optional)</span><input id="bStore" maxlength="120" placeholder="Shop name and area, or a link to the item"></label>
  <label class="f"><span>Your budget for the item, in Rs</span><input id="bBudget" type="number" inputmode="numeric" min="500" step="100" placeholder="5000"></label>
  <p class="lbl">Reference photo (optional)</p><div class="up"><div class="pv">${buyPh?`<img src="${buyPh}" alt="">`:icon('M4 7h3l2-3h6l2 3h3v13H4zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z')}</div><div style="flex:1;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><label class="btn ghost" for="bFile" style="min-height:40px;padding:8px 14px">${buyPh?'Change photo':'Add a photo'}</label>${buyPh?'<button class="ghost" data-brm="1" style="min-height:40px;padding:8px 12px">Remove</button>':''}<input type="file" id="bFile" accept="image/*" class="vh"></div></div>
  <label class="check"><input type="checkbox" id="bWrap" checked> Gift wrap it (${rs(WRAP)})</label>
  <div class="err" id="bErr" role="alert"></div>
 </div><div>
  <div class="panel est" id="bEst"></div>
  <p class="muted small">You pick the receiver, the date and the time slot at checkout, the same as any order. The delivery fee is added there.</p>
 </div></div>`;
 if(keep.w!=null){$('#bWhat').value=keep.w;$('#bStore').value=keep.s;$('#bBudget').value=keep.b;$('#bWrap').checked=keep.x}
 buyCalc();
}
function buyCalc(){
 const b=Math.max(0,+($('#bBudget')?.value||0)),w=$('#bWrap')?.checked,e=buyEst(b,w);
 $('#bEst').innerHTML=`<h3>Your estimate</h3><div class="tot"><span>Item budget</span><span>${b?rs(b):'Add your budget'}</span></div><div class="tot"><span>Service fee, 10% (at least ${rs(BUYMIN)})</span><span>${rs(e.fee)}</span></div>${w?`<div class="tot"><span>Gift wrap</span><span>${rs(WRAP)}</span></div>`:''}<div class="tot big"><span>Estimate</span><span>${b?rs(e.total):'–'}</span></div>
 <p class="small" style="margin:10px 0 12px">We message you the real price before the rider buys. If it costs more than your budget, we ask you first. If it costs less, you pay less.</p>
 <button class="full" id="bAdd">Add to cart${b?' · '+rs(e.total):''}</button>`;
}
function addBuy(){
 const what=$('#bWhat').value.trim(),store=$('#bStore').value.trim(),b=+$('#bBudget').value||0,w=$('#bWrap').checked;
 $('#bWhat').classList.toggle('bad',!what);$('#bBudget').classList.toggle('bad',b<500);
 if(!what||b<500){$('#bErr').textContent=!what?'Please tell us what to buy.':'Please add a budget of at least Rs 500.';$('#bErr').scrollIntoView({block:'center',behavior:'smooth'});return}
 const e=buyEst(b,w);
 pushLine({id:'buy',si:0,size:'Buy it for me',price:e.total,qty:1,msg:what,opt:store,photo:buyPh,buy:{what,store,budget:b,fee:e.fee,wrap:e.wrap}});
 buyPh='';$('#bWhat').value='';$('#bStore').value='';$('#bBudget').value='';renderBuy();toast('Added. Pick the date and receiver at checkout');openCart();
}

/* ---------- orders (owner) ---------- */
const DEMO_N=[['Ayesha Khan','Hira'],['Usman Tariq',''],['Fatima Noor','Dadi'],['Bilal Ahmed','Zainab'],['Maryam Ali',''],['Hamza Riaz','Saad'],['Sana Javed','Ammi'],['Omar Sheikh','Lahore office team'],['Zara Malik',''],['Ali Raza','Sara'],['Noor Fatima','Abbu'],['Daniyal Butt',''],['Hina Aslam','Areeba'],['Kamran Shah','']];
const DEMO_I=[[['fudge',1,'Happy birthday Hira'],['b-latex',0],['card-confetti',0]],[['basque',1]],[['h-classic',0]],[['velvet',0,'Happy 5th Zainab'],['b-num',0,'5']],[['cookies',2]],[['candles',0,'Happy birthday Saad'],['x-candles',0]],[['ph-mug',0,'Best Ammi'],['ch-truffle',0]],[['giftbox',1]],[['brioche',0],['buns',1]],[['orange',1,'Happy anniversary'],['b-foil',1]],[['caramel',0],['card-rose',0]],[['strawcheese',1]],[['drip',2,'Congratulations Areeba'],['b-bouquet',0]],[['h-eid',0]]];
const DEMO_D=[0,0,0,0,0,0,0,1,1,1,2,4,6,12];
const DEMO_S=[4,2,2,1,5,0,1,1,0,0,1,0,0,0];
const DEMO_SL=['2 to 4 PM','4 to 6 PM','4 to 6 PM','6 to 8 PM','12 to 2 PM','Midnight surprise','6 to 8 PM','2 to 4 PM','9 to 11 AM','6 to 8 PM','4 to 6 PM','12 to 2 PM','8 to 10 PM','4 to 6 PM'];
const DEMO_B=[{name:'Rabia Khalid',rname:'Mehwish',what:'A 2 lb red velvet cake from a bakery near Liberty Market, with Happy Birthday Mehwish on top',store:'Any good bakery in Gulberg',budget:4500,wrap:true,d:0,slot:'6 to 8 PM',st:2,area:'Gulberg',pay:'bank'},{name:'Faisal Iqbal',rname:'Amna',what:'A perfume gift set and a small bunch of white roses',store:'A perfume shop in a DHA mall, and a florist nearby',budget:9000,wrap:true,d:1,slot:'4 to 6 PM',st:0,area:'DHA',pay:'card'},{name:'Saima Rauf',rname:'Ali',what:'A remote control car for a 7 year old, blue if they have it',store:'Any toy shop',budget:3500,wrap:true,d:3,slot:'2 to 4 PM',st:1,area:'Johar Town',pay:'cod'}];
let demoCache=null;
function demoOrders(){
 if(demoCache)return demoCache;const pays=['cod','bank','wallet','card'];
 demoCache=DEMO_N.map((n,i)=>{
  const items=DEMO_I[i].map(([id,si,msg])=>{const p=byId(id);return{key:id+'|d'+i,id,si,size:p.sz[si][0],price:p.sz[si][1],qty:1,msg:msg||'',opt:p.opt?p.opt[1][0]:''}});
  const area=AREAS[(i*3)%AREAS.length],s=items.reduce((a,l)=>a+l.price,0),slot=DEMO_SL[i];
  return{no:'FJ-D'+((seed('demo',i)>>>0).toString(16).toUpperCase().padStart(8,'0')),date:addDays(DEMO_D[i]),slot,name:n[0],phone:'0300 000 '+(1000+i*7),rname:n[1],area,addr:'House '+(10+i*3)+', Street '+(1+i%6)+', '+area,items,total:s+(s>=FREE?0:feeOf(area))+(slot==='Midnight surprise'?MIDFEE:0),pay:pays[i%4],note:n[1]?OCC[i%OCC.length][1]:'',from:n[1]?n[0].split(' ')[0]:'',notes:i%3===0?'Call the guard first':'',st0:DEMO_S[i]};
 }).concat(DEMO_B.map((b,i)=>{const e=buyEst(b.budget,b.wrap),s=e.total,area=canonArea(b.area);return{no:'FJ-B'+((seed('buy',i)>>>0).toString(16).toUpperCase().padStart(8,'0')),date:addDays(b.d),slot:b.slot,name:b.name,phone:'0301 000 '+(2000+i*9),rname:b.rname,area,addr:'House '+(30+i*4)+', Street '+(2+i)+', '+area,items:[{key:'buy|db'+i,id:'buy',si:0,size:'Buy it for me',price:s,qty:1,msg:b.what,opt:b.store,buy:{what:b.what,store:b.store,budget:b.budget,fee:e.fee,wrap:e.wrap}}],total:s+(s>=FREE?0:feeOf(area)),pay:b.pay,note:'Happy birthday! Love, '+b.name.split(' ')[0],from:'',notes:'',st0:b.st}}));
 return demoCache;
}
const normC=o=>({no:o.no,date:o.date||addDays(0),slot:o.co.slot,name:o.co.f.name,phone:o.co.f.phone,rname:o.co.gift?o.co.f.rname:'',area:o.area,addr:o.co.f.addr+', '+o.area,items:o.items,total:o.fees.total,pay:o.co.pay,note:o.co.gift?o.co.f.note:'',from:o.co.f.from||'',notes:o.co.f.notes||'',card:o.co.card,mine:1,st0:0});
const allOrders=()=>[...S.orders.map(normC),...demoOrders()];
const stOf=o=>S.st[o.no]??o.st0;
const isBuy=o=>o.items.some(l=>l.buy);
const stList=o=>isBuy(o)?CSTATUS:STATUS;
const stage=o=>isBuy(o)?CMAP[stOf(o)]:stOf(o);
const slotRank=t=>{const m={'7 to 9 AM':7,'9 to 11 AM':9,'Express, within 3 hours':10,'Midnight surprise':23.5};if(m[t]!==undefined)return m[t];const s=SLOTS.find(x=>x[0]===t);return s?s[1]:30};
const WH=[['today','Today'],['tomorrow','Tomorrow'],['week','Next 7 days'],['upcoming','Pre-orders, 2 days and later'],['all','All dates']];
let adm={when:'today',st:-1,slot:'All',q:'',open:'',tab:'orders',type:'all'};
function renderAdmin(){
 const slots=[...new Set(allOrders().map(o=>o.slot))].sort((a,b)=>slotRank(a)-slotRank(b));
 $('#adm').innerHTML=`<div class="shead" style="margin-top:14px"><div><h2>Orders</h2><p class="muted small" style="margin:4px 0 0">Shop owner view, demo. Sample orders use made-up names. Orders you place in this demo show here too.</p></div><a class="btn ghost" href="#home">Back to the shop</a></div>
 <div class="fbar"><select id="admWhen" aria-label="Delivery date">${WH.map(w=>`<option value="${w[0]}" ${adm.when===w[0]?'selected':''}>${w[1]}</option>`).join('')}</select><select id="admSlot" aria-label="Delivery slot"><option value="All">All slots</option>${slots.map(s=>`<option ${adm.slot===s?'selected':''}>${esc(s)}</option>`).join('')}</select><select id="admType" aria-label="Order type"><option value="all" ${adm.type==='all'?'selected':''}>All orders</option><option value="bakery" ${adm.type==='bakery'?'selected':''}>Bakery orders</option><option value="buy" ${adm.type==='buy'?'selected':''}>Buy it for me</option></select><input id="admQ" type="search" value="${esc(adm.q)}" placeholder="Search order, name or area" aria-label="Search orders"></div>
 <div id="admList"></div>`;
 admList();
}
function ordRow(o){
 const st=stOf(o),open=adm.open===o.no,d=offOf(o.date),dl=d===0?'Today':d===1?'Tomorrow':shortLabel(o.date),buy=isBuy(o),NX=buy?CNEXT:NEXTL;
 return `<div class="ord${o.mine?' mine':''}" id="o-${o.no}"><div class="top"><b>${o.no}${o.mine?' <small class="muted">your test order</small>':''}</b><span class="pill ${STCLS[stage(o)]}">${stList(o)[st]}</span></div>
 ${buy?'<span class="typ">Buy it for me</span>':''}<div class="meta">${dl}, ${esc(o.slot)} · ${esc(o.area)} · ${rs(o.total)} · ${payName[o.pay]}</div>
 <div class="its"><b>${esc(o.name)}</b>${o.rname?' to '+esc(o.rname):''}: ${o.items.map(l=>l.buy?esc(l.buy.what):null).filter(Boolean).join('; ')}${buy&&o.items.some(l=>!l.buy)?'; ':''}${o.items.filter(l=>!l.buy).map(l=>{const p=byId(l.id);return l.qty+' × '+esc(p.n)+(p.sz.length>1?', '+esc(l.size):'')}).join('; ')}</div>
 <div class="acts">${NX[st]?`<button data-adv="${o.no}">${NX[st]}</button>`:`<button class="ghost" disabled>Delivered</button>`}<button class="ghost" data-odet="${o.no}" aria-expanded="${open}">${open?'Hide details':'Details'}</button></div>
 ${open?detHtml(o):''}</div>`;
}
function detHtml(o){
 const st=stOf(o),bl=o.items.find(l=>l.buy),rc=S.rcpt[o.no];
 return `<div class="det">${bl?`<div class="buyblk"><p class="lbl">Shopping request</p><p style="margin:0 0 6px">${esc(bl.buy.what)}</p><small class="muted">Where: ${esc(bl.buy.store||'Any shop')}. Item budget ${rs(bl.buy.budget)}, service ${rs(bl.buy.fee)}${bl.buy.wrap?', gift wrap '+rs(bl.buy.wrap):''}.</small>${bl.photo?`<div class="phs"><img src="${bl.photo}" alt="Reference photo from the customer"></div>`:''}${rc?`<p class="rcpt">Receipt saved: paid ${rs(rc)} at the shop${rc>bl.buy.budget?', over budget by '+rs(rc-bl.buy.budget):', under budget by '+rs(bl.buy.budget-rc)}.</p>`:st>=1?`<div class="coupon"><input id="rc-${o.no}" type="number" inputmode="numeric" placeholder="Price on the receipt, Rs" aria-label="Price on the receipt"><button class="ghost" data-rcpt="${o.no}">Save receipt</button></div>`:'<p class="small muted" style="margin:6px 0 0">Send the real price on WhatsApp, then mark it approved once the customer says yes.</p>'}</div>`:''}<dl><dt>Deliver</dt><dd>${esc(fullLabel(o.date))}, ${esc(o.slot)}</dd><dt>Address</dt><dd>${esc(o.addr)}</dd><dt>Customer</dt><dd>${esc(o.name)}, ${esc(o.phone)}</dd>${o.rname?`<dt>Receiver</dt><dd>${esc(o.rname)}</dd>`:''}${o.note?`<dt>Card</dt><dd>"${esc(o.note)}"${o.from?', '+esc(o.from):''}${o.card?' · '+esc(byId(o.card).n):''}</dd>`:''}${o.notes?`<dt>Rider</dt><dd>${esc(o.notes)}</dd>`:''}<dt>Payment</dt><dd>${payName[o.pay]}, ${rs(o.total)}</dd></dl>
 <p class="lbl">Items</p>${o.items.map(l=>{const p=byId(l.id);return `<div class="tot"><span>${l.qty} × ${esc(p.n)}, ${esc(l.size)}${l.opt?' ('+esc(l.opt)+')':''}${l.design?' · front "'+esc(l.design.front)+'"':''}${l.msg?' · "'+esc(l.msg)+'"':''}${p.photo?(l.photo?' · photo uploaded':' · photo to follow'):''}</span><span>${rs(lineTotal(l))}</span></div>`}).join('')}
 ${o.items.some(l=>l.photo||l.design?.photo)?`<p class="lbl" style="margin-top:8px">Customer photos</p><div class="phs">${o.items.filter(l=>l.photo||l.design?.photo).map(l=>`<img src="${l.photo||l.design.photo}" alt="Photo from the customer">`).join('')}</div>`:''}
 ${o.items.map((l,k)=>l.design?`<p class="lbl" style="margin-top:8px">Card to print</p><div class="cdmini"><div>${cardFront(l.design.tpl,l.design)}<small>Front</small></div><div>${cardInside(l.design,l.msg)}<small>Inside</small></div></div>${l.design.studio?`<button class="ghost" data-pfo="${o.no}|${k}" style="min-height:38px;margin-top:4px">Make the print files</button><div id="pfo-${o.no}-${k}" class="pfo"></div>`:''}`:'').join('')}
 <p class="lbl" style="margin-top:8px">Gift as the customer saw it</p><div class="ownscene">${giftScene(o.items,{card:o.card,note:o.note})}</div>
 <label class="f" style="margin-top:10px"><span>Status</span><select data-stsel="${o.no}">${stList(o).map((s,i)=>`<option value="${i}" ${i===st?'selected':''}>${s}</option>`).join('')}</select></label>
 <a class="small" href="#track-${o.no}">See what the customer sees</a></div>`;
}
function admList(){
 const inWhen=o=>{const d=offOf(o.date);return adm.when==='today'?d===0:adm.when==='tomorrow'?d===1:adm.when==='week'?d>=0&&d<=6:adm.when==='upcoming'?d>=2:true};
 const q=adm.q.toLowerCase();
 const base=allOrders().filter(o=>adm.type==='all'||(adm.type==='buy')===isBuy(o)).filter(inWhen).filter(o=>adm.slot==='All'||o.slot===adm.slot).filter(o=>!q||(o.no+' '+o.name+' '+o.rname+' '+o.area).toLowerCase().includes(q));
 const sv=o=>adm.type==='buy'?stOf(o):stage(o),CH=adm.type==='buy'?CSTATUS:STATUS;
 const shown=(adm.st<0?base:base.filter(o=>sv(o)===adm.st)).sort((a,b)=>a.date===b.date?slotRank(a.slot)-slotRank(b.slot):a.date<b.date?-1:1);
 const rev=base.reduce((s,o)=>s+o.total,0),toDo=base.filter(o=>stage(o)<4).length,out=base.filter(o=>stage(o)===4).length;
 let body='';
 if(adm.tab==='orders')body=shown.length?shown.map(ordRow).join(''):`<div class="nores">No orders match these filters.</div>`;
 else if(adm.tab==='bake'){
  const agg={};base.filter(o=>stage(o)<4).forEach(o=>o.items.forEach(l=>{const p=byId(l.id);if(p.c==='service'||p.x||p.c==='cards'||p.c==='balloons')return;const k=p.n+(p.sz.length>1?', '+l.size:'');(agg[k]=agg[k]||{q:0,m:[]}).q+=l.qty;if(l.msg&&p.msg)agg[k].m.push(l.msg)}));
  const rows=Object.entries(agg).sort((a,b)=>a[0]<b[0]?-1:1);
  body=`<div class="panel"><table class="bake"><thead><tr><th>Item</th><th>Qty</th></tr></thead><tbody>${rows.length?rows.map(([k,v])=>`<tr><td>${esc(k)}${v.m.length?`<br><small class="muted">Write: ${v.m.map(m=>'"'+esc(m)+'"').join(', ')}</small>`:''}</td><td>${v.q}</td></tr>`).join(''):'<tr><td colspan="2" class="muted">Nothing to make for these filters.</td></tr>'}</tbody></table><p class="muted small" style="margin:10px 0 0">Counts orders that are New, Confirmed or Baking. Balloons, cards and extras are packed, not baked.</p></div>`;
 }else{
  const sl=[...new Set(base.map(o=>o.slot))].sort((a,b)=>slotRank(a)-slotRank(b));
  body=`<div class="panel"><p class="lbl">Orders per slot, ${esc(WH.find(w=>w[0]===adm.when)[1].toLowerCase())}</p><div class="load">${sl.length?sl.map(s=>{const n=base.filter(o=>o.slot===s).length;return `<div><span>${esc(s)}</span><div class="bar3"><i class="${n>=CAP?'hi':''}" style="width:${Math.min(100,n/CAP*100)}%"></i></div><b>${n}/${CAP}</b></div>`}).join(''):'<p class="muted">No orders.</p>'}</div><p class="muted small" style="margin:10px 0 0">Demo capacity is ${CAP} orders a slot. When a slot is full, the calendar at checkout shows it as fully booked.</p></div>`;
 }
 $('#admList').innerHTML=`<div class="kpis"><div><small>Orders</small><b>${base.length}</b></div><div><small>Order value</small><b>${rs(rev)}</b></div><div><small>Still preparing or packing</small><b>${toDo}</b></div><div><small>Out for delivery</small><b>${out}</b></div></div>
 <div class="stchips"><button data-ast="-1" class="${adm.st<0?'on':''}">All<i>${base.length}</i></button>${CH.map((s,i)=>`<button data-ast="${i}" class="${adm.st===i?'on':''}">${s}<i>${base.filter(o=>sv(o)===i).length}</i></button>`).join('')}</div>
 <div class="seg tabs3"><button data-atab="orders" class="${adm.tab==='orders'?'on':''}">Order list</button><button data-atab="bake" class="${adm.tab==='bake'?'on':''}">Bake list</button><button data-atab="load" class="${adm.tab==='load'?'on':''}">Slot load</button></div>
 ${body}`;
}

/* ---------- tracking ---------- */
function renderTrack(no){
 const o=no?S.orders.map(normC).find(x=>x.no===no):(S.orders[0]?normC(S.orders[0]):null);
 const form=`<form id="trkForm" class="panel" novalidate style="margin-top:18px"><h3>${o?'Track another order':'Track your order'}</h3><label class="f"><span>FUDJ order number</span><input id="trkNo" placeholder="FJ- followed by your order number"></label><div class="err" id="trkErr"></div><button class="full" type="submit">Track order</button><p class="muted small" style="margin:8px 0 0">Enter the FUDJ order number from checkout or your confirmation message. For help, WhatsApp us with that number.</p></form>`;
 if(!o){$('#trk').innerHTML=(no?`<h2>Track your order</h2><p class="err">We could not find ${esc(no)}. Check the FUDJ order number, or message us on WhatsApp.</p>`:'<h2>Track your order</h2><p class="note">Track with your FUDJ order number. WhatsApp support is available if you need an update.</p>')+form;return}
 const st=stOf(o),bl=o.items.find(l=>l.buy),rc=S.rcpt[o.no];
 const step=bl?st:Math.min(5,st);
 $('#trk').innerHTML=`<h2>Order ${o.no}</h2><p class="note">Status for FUDJ order ${esc(o.no)}. Message us on WhatsApp if you need a delivery update.</p><p class="muted">${o.rname?'Gift for '+esc(o.rname)+', ':''}${esc(fullLabel(o.date))}, ${esc(o.slot)}</p><span class="pill ${STCLS[Math.min(stage(o),STCLS.length-1)]}">${stList(o)[st]}</span>${bl?`<p class="small" style="margin:10px 0 0"><b>Buy it for me:</b> ${esc(bl.buy.what)}${rc?`. Paid ${rs(rc)} at the shop.`:''}</p>`:''}${trackHtml(step,!!bl)}<p class="muted small">Message us on WhatsApp if you need to change it. Shopping stays self-service.</p><div class="nav2"><a class="btn ghost" href="${wa('Hi FUDJ, about my order '+o.no)}" target="_blank" rel="noopener">Ask about this order</a>${o.mine?`<button data-reorder="${o.no}">Order again</button>`:''}</div>${form}`;
}

/* ---------- birthday planner ---------- */
let planM=null;
function renderPlanner(){
 const ids=['pName','pRel','pOcc','pDate','pRem'],keep=ids.map(i=>$('#'+i)?.value),kw=$('#pWa')?.checked;
 const list=upcoming(),marks={};list.forEach(e=>{marks[e.next]=(marks[e.next]?marks[e.next]+', ':'')+e.name+"'s "+e.occ.toLowerCase()});
 $('#plan').innerHTML=`<h2>Birthday planner</h2><p class="muted">Save the dates that matter. We remind you before each one, and you can order the gift ahead with the delivery date already set.</p>
 <div class="pl"><div>
  <div class="panel"><h3>Coming up</h3>${list.length?list.map(e=>{const o=offOf(e.next),dt=fromIso(e.next);return `<div class="ev" id="ev-${e.id}"><div class="dt"><b>${dt.getDate()}</b><small>${dt.toLocaleDateString('en-GB',{month:'short'})}</small></div><div class="info"><b>${esc(e.name)}</b><small>${esc(e.occ)}${e.rel?' · '+esc(e.rel):''} · ${dIn(e.next)}</small><small>Reminder ${esc(REMS[e.rem]||'3 days before')}${e.wa?' on WhatsApp':''}${e.sample?' · sample':''}</small></div><div class="act"><button data-plango="${e.id}">${o<=1?'Send a gift':'Plan the gift'}</button><button class="ghost x" data-pldel="${e.id}" aria-label="Remove ${esc(e.name)}">×</button></div></div>`}).join(''):`<p class="muted">Nothing saved yet. Add the first date below.</p>`}</div>
  <form class="panel" id="planForm" novalidate><h3>Add a date</h3>
   <div class="g2"><label class="f"><span>Name</span><input id="pName" placeholder="Ammi"></label><label class="f"><span>Relation</span><select id="pRel">${RELS.map(r=>`<option>${r}</option>`).join('')}</select></label></div>
   <div class="g2"><label class="f"><span>Occasion</span><select id="pOcc"><option>Birthday</option><option>Anniversary</option><option>Other</option></select></label><label class="f"><span>Date</span><input id="pDate" type="date" min="${pktTodayIso()}"></label></div>
   <div class="err date-err" id="pDateErr" data-for="pDate" role="alert"></div>
   <label class="f"><span>Remind me</span><select id="pRem">${Object.entries(REMS).map(([k,t])=>`<option value="${k}" ${k==='3'?'selected':''}>${t}</option>`).join('')}</select></label>
   <label class="check"><input type="checkbox" id="pWa" checked> Send the reminder on WhatsApp</label>
   <div class="err" id="pErr"></div><button class="full" type="submit">Save date</button>
   <p class="muted small" style="margin:8px 0 0">Dates are saved on this device. We can also remind you on WhatsApp before the day.</p>
  </form>
 </div><div>
  <div class="panel">${calHtml('',{month:planM,marks,attr:'pcal',nav:'pnav',min:pktTodayIso()})}<p class="muted small" style="margin:8px 0 0">Pink days have a saved date. Tap any other day to add it. Past dates stay closed.</p></div>
  <div class="panel tip">${icon(CALI)}<div><b>Order ahead, relax on the day</b><p class="small muted" style="margin:4px 0 0">Pre-orders up to 90 days ahead. Change or cancel up to 4 hours before the slot.</p></div></div>
 </div></div>`;
 ids.forEach((i,k)=>{if(keep[k]!=null)$('#'+i).value=keep[k]});if(kw!==undefined)$('#pWa').checked=kw;
 if(!planM||planM<pktTodayIso().slice(0,7))planM=pktTodayIso().slice(0,7);
 applyDateMins($('#plan')||document);
 if($('#pDate')&&$('#pDate').value&&$('#pDate').value<$('#pDate').min)$('#pDate').value='';
 restoreDateErrs();
}

/* ---------- gift finder, box builder, custom cake, abroad, policies ---------- */
let finder={step:0,who:'',occ:'',bud:'',when:'',pref:''};
function finderMatches(){
 let list=LIVE_SHOPP.filter(p=>!p.bread&&!p.x&&p.c!=='service');
 if(finder.occ)list=list.filter(p=>(p.occ||[]).includes(finder.occ)||['hampers','boxes','cards'].includes(p.c));
 if(finder.bud){const b=BUDGET.find(x=>x[0]===finder.bud);if(b)list=list.filter(p=>finder.bud==='luxe'?p.sz.some(z=>z[1]>=b[3]):minP(p)<=b[4])}
 if(finder.who){const r=REC.find(x=>x[0]===finder.who);if(r){const pref=list.filter(p=>r[3].includes(p.id));if(pref.length)list=pref.concat(list.filter(p=>!r[3].includes(p.id)))}}
 if(finder.pref==='cake')list=list.filter(p=>['cakes','sweets'].includes(p.c));
 if(finder.pref==='hamper')list=list.filter(p=>['hampers','boxes'].includes(p.c));
 if(finder.pref==='card')list=list.filter(p=>p.c==='cards'||p.photo);
 if(finder.pref==='decor')list=[];
 if(finder.when==='today')list=list.filter(p=>!(p.lead>0)&&!p.custom);
 return sortList(list,'pop').slice(0,8);
}
const finderWantsDecor=()=>finder.pref==='decor'||finder.bud==='luxe';
function renderFinder(){
 const steps=['Recipient','Occasion','Budget','Delivery timing','Preferences'];
 const body=[
  `<div class="choice">${REC.map(r=>`<button data-fw="${r[0]}" class="${finder.who===r[0]?'on':''}">${r[1]}</button>`).join('')}<button data-fw="" class="${!finder.who?'on':''}">Anyone</button></div>`,
  `<div class="choice">${OCC.map(o=>`<button data-fo="${esc(o[0])}" class="${finder.occ===o[0]?'on':''}">${esc(o[0])}</button>`).join('')}</div>`,
  `<div class="choice">${BUDGET.map(b=>`<button data-fb="${b[0]}" class="${finder.bud===b[0]?'on':''}">${b[1]}</button>`).join('')}</div>`,
  `<div class="choice"><button data-ft="today" class="${finder.when==='today'?'on':''}">Today / same day</button><button data-ft="later" class="${finder.when==='later'?'on':''}">A later date</button><button data-ft="midnight" class="${finder.when==='midnight'?'on':''}">Midnight surprise</button></div>`,
  `<div class="choice"><button data-fp="cake" class="${finder.pref==='cake'?'on':''}">Cakes &amp; desserts</button><button data-fp="hamper" class="${finder.pref==='hamper'?'on':''}">Gift boxes</button><button data-fp="card" class="${finder.pref==='card'?'on':''}">Cards &amp; photo gifts</button><button data-fp="decor" class="${finder.pref==='decor'?'on':''}">Room / surprise setup</button><button data-fp="" class="${!finder.pref?'on':''}">Open to anything</button></div>`
 ][finder.step];
 const recs=finder.step>=4?finderMatches():[];
 $('#findv').innerHTML=`<h2>Gift Finder</h2><p class="muted">Five short steps, under a minute. Recommendations come from the live catalog.</p>
 <div class="steps">${steps.map((s,i)=>`<span class="${i===finder.step?'on':''}">${i+1}. ${s}</span>`).join('')}</div>
 <div class="panel">${body}
  <div class="nav2"><button class="ghost" data-fstep="-1" ${finder.step===0?'disabled':''}>Back</button><button data-fstep="1">${finder.step===4?'See matches':'Next'}</button></div>
 </div>
 ${finder.step>=4?`<div class="shead"><h2>Matching gifts</h2></div>${finderWantsDecor()?`<div class="band cream" style="margin-bottom:14px"><h3>Decoration Services</h3><p class="muted">Rs 5,000 setup fee + supplies at actual cost. On-site surprise setup across Lahore delivery zones dispatched from Johar Town.</p><a class="btn" href="#decor">Configure a room or surprise setup</a></div>`:''}<div class="grid">${recs.length?recs.map(card).join(''):(finder.pref==='decor'?'':'<div class="nores">No catalog match. Try a wider budget.</div>')}</div>
 <div class="filters" style="margin-top:16px"><p class="muted small">Or keep shopping with filters on the gift floor.</p><a class="btn ghost" href="#gifts">Open gifting shop</a></div>`:''}`;
}

const BOXES=[['Gift box, small',800,4],['Gift box, large',1200,6],['Wicker basket',800,5],['Hamper crate',1500,8]];
const FILLS=[['cookies',1],['ch-truffle',0],['basque',0],['ch-dates',0],['b-latex',0],['x-flowers',0],['card-wreath',0],['ph-mug',0]];
let box={step:0,style:0,items:[],wrap:'Ivory',ribbon:'Cocoa',card:'Happy birthday! Wishing you the sweetest year yet.',from:''};
function boxPrice(){const b=BOXES[box.style];return b[1]+box.items.reduce((s,i)=>{const p=byId(FILLS[i][0]);return s+p.sz[FILLS[i][1]][1]},0)+300}
function renderBox(){
 const steps=['Box style','Fill','Wrap & ribbon','Card','Preview','Add to cart'];
 const b=BOXES[box.style],cap=b[2],used=box.items.length;
 let inner='';
 if(box.step===0)inner=`<div class="choice">${BOXES.map((x,i)=>`<button data-bx="${i}" class="${box.style===i?'on':''}">${x[0]}<small>${rs(x[1])} · holds ${x[2]}</small></button>`).join('')}</div>
  <p class="lbl" style="margin-top:14px">Or start from a curated combo</p><div class="combos">${COMBOS.map((c,i)=>`<div class="combo"><h3>${c[0]}</h3><button data-combo="${i}">Add combo to cart</button></div>`).join('')}</div>`;
 if(box.step===1)inner=`<p class="muted">${used} of ${cap} spaces used.</p><div class="capbar"><i style="width:${Math.min(100,used/cap*100)}%"></i></div>
  <div class="choice">${FILLS.map((f,i)=>{const p=byId(f[0]),on=box.items.includes(i);return `<button data-bf="${i}" class="${on?'on':''}">${esc(p.n)}<small>${rs(p.sz[f[1]][1])}</small></button>`}).join('')}</div>`;
 if(box.step===2)inner=`<p class="lbl">Wrapping</p><div class="choice">${['Ivory','Kraft','Blush','Sage'].map(w=>`<button data-bw="${w}" class="${box.wrap===w?'on':''}">${w}</button>`).join('')}</div>
  <p class="lbl">Ribbon</p><div class="choice">${['Cocoa','Gold','Rose','Ivory'].map(w=>`<button data-br="${w}" class="${box.ribbon===w?'on':''}">${w}</button>`).join('')}</div>`;
 if(box.step===3)inner=`<label class="f"><span>Greeting card message</span><textarea id="boxCard" rows="3">${esc(box.card)}</textarea></label><label class="f"><span>From</span><input id="boxFrom" value="${esc(box.from)}"></label>`;
 if(box.step>=4)inner=`<div class="band"><p><b>${esc(b[0])}</b> · ${esc(box.wrap)} wrap · ${esc(box.ribbon)} ribbon</p><ul class="inc">${box.items.map(i=>`<li>${esc(byId(FILLS[i][0]).n)}</li>`).join('')}<li>Card: ${esc(box.card)}</li></ul><p class="price">${rs(boxPrice())}</p><p class="muted small">Live arrangement preview. Packing is done by hand; we can send a photo before dispatch on a live order.</p></div>`;
 $('#boxv').innerHTML=`<h2>Build Your Own Gift Box</h2><p class="muted">Six steps, real catalog items, capacity shown as you fill.</p>
 <div class="steps">${steps.map((s,i)=>`<span class="${i===box.step?'on':''}">${i+1}. ${s}</span>`).join('')}</div>
 <div class="panel">${inner}<div class="nav2"><button class="ghost" data-bstep="-1" ${box.step===0?'disabled':''}>Back</button>${box.step<5?`<button data-bstep="1">Next</button>`:`<button id="boxAdd">Add complete gift to cart · ${rs(boxPrice())}</button>`}</div></div>`;
}

let cake={size:'2 lb',flav:'Chocolate fudge',shape:'Round',frost:'Buttercream',col:'Cocoa',theme:'Classic',write:'Happy birthday',top:'Fresh flowers',photo:'',when:minDate(2)};
const CAKEP={'1 lb':2800,'2 lb':4200,'3 lb':5800};
function cakePrice(){return CAKEP[cake.size]+(cake.theme==='Custom sculpted'?1500:0)+(cake.photo?200:0)}
function renderCustom(){
 if(!cake.when||cake.when<minDate(2))cake.when=minDate(2);
 $('#custv').innerHTML=`<h2>Custom cake designer</h2><p class="muted">Guided options with a live concept preview. Complex custom cakes need 48 hours and kitchen approval. Same-day is not offered.</p>
 <div class="pdp"><div>
  <div class="cake-preview"><div class="cake-vis">
   <div class="tier t1" style="background:${cake.col==='Ivory'?'#f6e7d3':cake.col==='Blush'?'#f3c6c0':cake.col==='Sage'?'#c9d7c0':'#5a331c'}"></div>
   ${cake.size!=='1 lb'?`<div class="tier t2" style="background:${cake.col==='Ivory'?'#fff4e4':cake.col==='Blush'?'#f8d5d0':'#6b3d22'}"></div>`:''}
   <div class="write">${esc(cake.write||'Your message')}</div>
  </div></div>
  <p class="note" style="margin-top:10px">Concept preview only. The finished cake follows the approved sketch, not this illustration.</p>
 </div><div class="panel">
  <p class="lbl">Size</p><div class="opts">${Object.keys(CAKEP).map(s=>`<button data-ck="size" data-v="${s}" class="${cake.size===s?'on':''}">${s}<small>${rs(CAKEP[s])}</small></button>`).join('')}</div>
  <p class="lbl">Flavour</p><div class="chips">${['Chocolate fudge','Red velvet','Vanilla','Lotus'].map(s=>`<button data-ck="flav" data-v="${s}" class="${cake.flav===s?'on':''}">${s}</button>`).join('')}</div>
  <p class="lbl">Shape</p><div class="chips">${['Round','Heart','Square'].map(s=>`<button data-ck="shape" data-v="${s}" class="${cake.shape===s?'on':''}">${s}</button>`).join('')}</div>
  <p class="lbl">Frosting</p><div class="chips">${['Buttercream','Ganache','Cream cheese'].map(s=>`<button data-ck="frost" data-v="${s}" class="${cake.frost===s?'on':''}">${s}</button>`).join('')}</div>
  <p class="lbl">Colour</p><div class="chips">${['Cocoa','Ivory','Blush','Sage'].map(s=>`<button data-ck="col" data-v="${s}" class="${cake.col===s?'on':''}">${s}</button>`).join('')}</div>
  <p class="lbl">Theme</p><div class="chips">${['Classic','Floral','Kids','Custom sculpted'].map(s=>`<button data-ck="theme" data-v="${s}" class="${cake.theme===s?'on':''}">${s}</button>`).join('')}</div>
  <label class="f"><span>Writing on the cake</span><input id="ckWrite" maxlength="30" value="${esc(cake.write)}"></label>
  <p class="lbl">Toppers</p><div class="chips">${['None','Fresh flowers','Macarons','Number topper'].map(s=>`<button data-ck="top" data-v="${s}" class="${cake.top===s?'on':''}">${s}</button>`).join('')}</div>
  <p class="lbl">Reference photo (optional)</p><div class="up"><div class="pv">${cake.photo?`<img src="${cake.photo}" alt="">`:'+'}</div><label class="btn ghost" for="ckFile">Upload reference</label><input id="ckFile" class="vh" type="file" accept="image/*"></div>
  <label class="f"><span>Needed by</span><input id="ckWhen" type="date" min="${minDate(2)}" value="${esc(cake.when)}"></label>
  <div class="err date-err" id="ckWhenErr" data-for="ckWhen" role="alert"></div>
  <p class="price">${rs(cakePrice())} estimated</p>
  <p class="muted small">Prep lead time: 48 hours. We confirm the quote on WhatsApp before baking.</p>
  <button class="full" id="ckAdd">Request quote &amp; add to cart</button>
 </div></div>`;
 applyDateMins($('#custv')||document);
 restoreDateErrs();
}

function renderAbroad(){
 const picks=['fudge','giftbox','h-classic','basque'].map(byId);
 $('#abv').innerHTML=`<h2>Sending from abroad</h2>
 <p class="muted">For overseas Pakistanis in the UAE, UK, USA, Canada, KSA and Europe. You order from anywhere. We deliver to family in Lahore. Checkout prices stay in PKR.</p>
 <div class="note">Optional currency display is an indicative conversion using mid-market rates from ${FX.asOf}: 1 USD ≈ Rs ${FX.USD}, 1 AED ≈ Rs ${FX.AED}, 1 GBP ≈ Rs ${FX.GBP}, 1 CAD ≈ Rs ${FX.CAD}. Banks and card issuers use their own rates. Shopify checkout is charged in PKR.</div>
 <p class="lbl" style="margin-top:14px">Show prices as</p>
 <div class="chips" id="fxAbroad">${fxButtons()}</div>
 ${fxNote()}
 <div class="grid">${picks.map(p=>card(p)).join('')}</div>
 <div class="panel" style="margin-top:18px"><h3>How it works</h3>
  <ol class="inc"><li>Pick a gift and choose Send as a Gift at checkout.</li><li>Continue to Shopify Checkout and pay as the sender. Address-free gifts stay sender-paid.</li><li>If you do not have the address, tick “Send without knowing the recipient's address”.</li><li>Track with your FUDJ order number, or ask us on WhatsApp.</li></ol>
  <a class="btn" href="#gifts">Send a gift</a>
 </div>`;
}

const POL={
 about:['About FUDJ','FUDJ Bakers is a Lahore bakery and gifting studio. We bake cakes and desserts, pack gift boxes, print cards, and deliver across the city. Overseas families can order for relatives in Lahore.'],
 pack:['How gifts are prepared & packaged','Cakes are boxed on a board. Hampers are packed by hand with ribbon and a card. We can share a packing photo on a live order before dispatch. Cold items travel chilled.'],
 fresh:['Freshness & quality','Cakes are baked for the delivery slot. Cream cakes are best within 24 hours and should be refrigerated. Bread is baked at 4 AM against confirmed morning orders.'],
 delivery:['Delivery areas & schedules','Lahore delivery zones are dispatched from Johar Town: Near Zone, Central Zone and Extended Zone. Orders use scheduled time slots. Travel time depends on traffic and zone, including outer societies such as Bahria Orchard and Paragon City. Same-day slots need an order by 2 PM. Express runs 9 AM to 5 PM. Midnight delivery can be ordered until 8 PM. Bread orders close at 6 PM for the next morning. Delivery is free over Rs 4,000.'],
 refund:['Cancellation, refunds & late delivery','Cakes can be changed or cancelled up to 4 hours before the slot. Bread until 6 PM the day before. If we miss a confirmed slot, message WhatsApp with the order code and we will arrange a remake, credit or refund. Catalog orders are paid on Shopify checkout.'],
 allergens:['Allergens & food safety','Our kitchen handles gluten, dairy, egg, nuts and soy. Recipe labels on product pages are kitchen notes, not lab certificates. Tell us about allergies before a live order. We cannot guarantee a nut-free kitchen.'],
 privacy:['Privacy policy','This site stores cart and planner dates in your browser. Checkout details are sent to FUDJ Bakers on Shopify so the order can be fulfilled. Photos you upload stay on the device unless you send them on WhatsApp. Card QR links are optional and under your control.'],
 terms:['Terms of service','Catalog checkout continues on FUDJ Bakers Shopify, where you choose payment and confirm the order. Custom cakes need kitchen approval. Decoration supplies are billed at actual cost with receipts. Prices follow the published Lahore menu in PKR.']
};
const DECOR_FEE=5000;
const DECOR_SETUPS=[
 {id:'birthday',n:'Birthday Room Surprise',d:'Balloons, a banner and a styled room ready before they walk in.',min:2500,max:6000,sup:['balloons','foil','petals','lights']},
 {id:'anni',n:'Anniversary Romantic Room Setup',d:'Candles, rose petals, fairy lights and heart balloons.',min:3500,max:7500,sup:['balloons','petals','lights','flowers']},
 {id:'trunk',n:'Car Trunk Surprise',d:'Balloons, fairy lights, a banner and gift placement in the boot.',min:2000,max:4500,sup:['balloons','lights','sign']},
 {id:'arch',n:'Balloon Arch & Photo Backdrop',d:'Organic balloon garland, shimmer or arch frame, and custom signage.',min:5000,max:12000,sup:['balloons','arch','sign']},
 {id:'kids',n:'Kids Theme Party Decor',d:'Themed foil balloons, table runner, backdrop and number stands.',min:4000,max:9000,sup:['balloons','foil','arch','sign']},
 {id:'nikah',n:'Nikah / Bridal Shower / Mehndi Home Decor',d:'Floral accents, soft drapes, warm lights and a welcome board.',min:6000,max:15000,sup:['flowers','lights','sign','arch']},
 {id:'corp',n:'Corporate / Office Celebration Setup',d:'Branded balloon clusters and a desk or boardroom setup.',min:4000,max:10000,sup:['balloons','sign','lights']}
];
const DECOR_SUP=[
 ['balloons','Latex & metallic balloon cluster',800,1800],
 ['foil','Foil age or letter balloons',600,1600],
 ['petals','Fresh rose petals & LED candles',700,1800],
 ['lights','Fairy light curtain',900,2200],
 ['arch','Backdrop arch or shimmer wall rental',2500,6000],
 ['flowers','Fresh floral vase or bouquet',1500,3500],
 ['sign','Happy Birthday or custom neon sign rental',1200,3000]
];
const DECOR_WIN=['Morning, 10 AM to 1 PM','Afternoon, 2 to 5 PM','Evening, 6 to 9 PM'];
let decor={type:'birthday',occ:'Birthday',area:'',date:'',window:DECOR_WIN[1],palette:'Blush and ivory',notes:'',photo:'',sup:['balloons','foil','petals','lights'],cake:false,card:false};
function decorSetup(){return DECOR_SETUPS.find(s=>s.id===decor.type)||DECOR_SETUPS[0]}
function decorEst(){const picked=DECOR_SUP.filter(s=>decor.sup.includes(s[0]));const min=picked.reduce((n,s)=>n+s[2],0),max=picked.reduce((n,s)=>n+s[3],0);return{min:min||decorSetup().min,max:max||decorSetup().max}}
function renderDecor(){
 if(!decor.area)decor.area=S.area;
 if(!decor.date||decor.date<minDate(1))decor.date=minDate(1);
 const st=decorSetup(),est=decorEst();
 $('#decorv').innerHTML=`<p class="crumbs"><a href="#home">Home</a> / Decoration Services</p>
 <h2>Decoration Services</h2>
 <p class="muted"><b>Rs 5,000 Decoration &amp; Setup Fee + Supplies at Actual Cost.</b> We set up on-site across Lahore delivery zones dispatched from Johar Town. Travel time depends on traffic and zone. Supplies are purchased at actual market cost and approved by you before we buy — receipts shared transparently.</p>
 <div class="decor-grid">${DECOR_SETUPS.map(s=>`<article class="decor-card"><h3>${esc(s.n)}</h3><p>${esc(s.d)}</p><div class="fee">Rs 5,000 setup fee</div><p>Indicative supplies est. ${rs(s.min)}–${rs(s.max)}. Actual supplies billed at cost.</p><button data-dtype="${s.id}" class="${decor.type===s.id?'':'ghost'}">${decor.type===s.id?'Selected':'Choose this setup'}</button></article>`).join('')}</div>
 <div class="decor-layout">
  <div class="panel">
   <h3>Configure your setup</h3>
   <div class="g2"><label class="f"><span>Occasion</span><select id="dOcc">${OCC.map(o=>`<option ${decor.occ===o[0]?'selected':''}>${esc(o[0])}</option>`).join('')}</select></label>
   <label class="f"><span>Lahore area</span><select id="dArea">${areaOptions(decor.area)}</select></label></div>
   <p class="muted small">Transport tier for ${esc(decor.area)}: ${rs(feeOf(decor.area))} delivery fee on the order, free over ${rs(FREE)}.</p>
   <div class="g2"><label class="f"><span>Event date</span><input id="dDate" type="date" min="${minDate(1)}" value="${esc(decor.date)}"></label>
   <label class="f"><span>Setup window</span><select id="dWin">${DECOR_WIN.map(w=>`<option ${decor.window===w?'selected':''}>${w}</option>`).join('')}</select></label></div>
   <div class="err date-err" id="dDateErr" data-for="dDate" role="alert"></div>
   <p class="note">Full setups need 24 hours advance notice. For urgent same-day availability, message us on WhatsApp — we will say honestly if the team can make it.</p>
   <label class="f"><span>Colour palette or theme notes</span><input id="dPal" value="${esc(decor.palette)}" placeholder="Blush, ivory and gold"></label>
   <label class="f"><span>Extra notes</span><textarea id="dNotes" rows="2" placeholder="Room size, favourite colours, surprise timing">${esc(decor.notes)}</textarea></label>
   <p class="lbl">Reference photo (optional)</p><div class="up"><div class="pv">${decor.photo?`<img src="${decor.photo}" alt="">`:'+'}</div><label class="btn ghost" for="dFile">Upload reference</label><input id="dFile" class="vh" type="file" accept="image/*"></div>
   <p class="lbl">Supplies checklist</p>
   <p class="muted small">Indicative estimates only. Actual supplies are billed at cost after you approve the receipts.</p>
   <div class="supplies">${DECOR_SUP.map(s=>`<label><input type="checkbox" data-dsup="${s[0]}" ${decor.sup.includes(s[0])?'checked':''}><span><b>${esc(s[1])}</b><small class="muted" style="display:block">Indicative ${rs(s[2])}–${rs(s[3])}</small></span></label>`).join('')}</div>
   <p class="lbl" style="margin-top:14px">Pair with FUDJ cake &amp; card</p>
   <label class="check"><input type="checkbox" id="dCake" ${decor.cake?'checked':''}> Add Chocolate Fudge Birthday Cake, 1 lb (${rs(byId('fudge').sz[0][1])})</label>
   <label class="check"><input type="checkbox" id="dCard" ${decor.card?'checked':''}> Add a greeting card (${rs(byId('card-wreath').sz[0][1])})</label>
  </div>
  <div class="panel est">
   <h3>Transparent summary</h3>
   <div class="tot"><span>FUDJ Decoration &amp; Setup Fee</span><span>${rs(DECOR_FEE)}</span></div>
   <div class="tot"><span>Estimated supplies, at actual cost</span><span>${rs(est.min)}–${rs(est.max)}</span></div>
   <div class="tot"><span>Area transport tier</span><span>${esc(decor.area)} · ${rs(feeOf(decor.area))}</span></div>
   ${decor.cake?`<div class="tot"><span>Fudge cake, 1 lb</span><span>${rs(byId('fudge').sz[0][1])}</span></div>`:''}
   ${decor.card?`<div class="tot"><span>Greeting card</span><span>${rs(byId('card-wreath').sz[0][1])}</span></div>`:''}
   <div class="tot big"><span>Due at booking</span><span>${rs(DECOR_FEE+(decor.cake?byId('fudge').sz[0][1]:0)+(decor.card?byId('card-wreath').sz[0][1]:0))}</span></div>
   <p class="muted small">Supplies are purchased at actual market cost and approved by you before we buy—receipts shared transparently. The cart holds the Rs 5,000 setup fee. Supply cost is confirmed after approval.</p>
   <button class="full" id="dAdd">Add Rs 5,000 Decoration Booking to Cart</button>
   <a class="btn ghost full" style="margin-top:8px" href="${wa('Hi FUDJ, I would like a custom decoration quote for '+st.n+' in '+decor.area+' on '+decor.date)}" target="_blank" rel="noopener">Request a custom decor quote</a>
  </div>
 </div>`;
 applyDateMins($('#decorv')||document);
 restoreDateErrs();
}
function grabDecor(){
 if(!$('#decorv')||!$('#v-decor').classList.contains('show'))return;
 if($('#dOcc'))decor.occ=$('#dOcc').value;
 if($('#dArea'))decor.area=canonArea($('#dArea').value);
 if($('#dDate'))decor.date=$('#dDate').value;
 if($('#dWin'))decor.window=$('#dWin').value;
 if($('#dPal'))decor.palette=$('#dPal').value;
 if($('#dNotes'))decor.notes=$('#dNotes').value;
 if($('#dCake'))decor.cake=$('#dCake').checked;
 if($('#dCard'))decor.card=$('#dCard').checked;
}
function addDecor(){
 grabDecor();
 if(($('#dDate')&&$('#dDate').dataset.past==='1')||datePastKeep.dDate){guardDateInput($('#dDate'),{clamp:true,required:true});toast('Decoration setups need at least 24 hours notice');return}
 if(!decor.date||isPastArrival(decor.date)||decor.date<minDate(1)||offOf(decor.date)<1){toast('Decoration setups need at least 24 hours notice');if($('#dDate'))guardDateInput($('#dDate'),{clamp:true,required:true});return}
 const st=decorSetup(),est=decorEst();
 S.area=canonArea(decor.area);S.co.date=decor.date;
 pushLine({id:'decor',si:0,size:st.n,price:DECOR_FEE,qty:1,msg:decor.notes,opt:decor.palette,photo:decor.photo,decor:{type:st.n,occ:decor.occ,area:decor.area,date:decor.date,window:decor.window,palette:decor.palette,notes:decor.notes,supplies:decor.sup.map(id=>DECOR_SUP.find(s=>s[0]===id)[1]),estMin:est.min,estMax:est.max}});
 if(decor.cake)addOne('fudge',0);
 if(decor.card)addOne('card-wreath',0);
 toast('Decoration booking added. Supplies will be approved before purchase.');
 openCart();
}

function renderPolicy(key){
 const p=POL[key]||POL.about;
 const zones=key==='delivery'?ZONES.map(z=>`<div class="panel" style="margin:12px 0"><h3>${esc(z.label)}</h3><p class="muted small">${esc(z.feeHint)} delivery, free over ${rs(FREE)}.</p><ul class="inc">${z.areas.map(([a,f])=>`<li>${esc(a)} · ${rs(f)}</li>`).join('')}</ul></div>`).join(''):'';
 $('#polv').innerHTML=`<p class="crumbs"><a href="#home">Home</a> / ${esc(p[0])}</p><h2>${esc(p[0])}</h2><p>${esc(p[1])}</p>${zones}<p class="muted">WhatsApp help is available, and shopping stays self-service.</p>`;
}

/* ---------- router ---------- */
function route(){
 closeAll();$('#mnav').classList.remove('show');$('#menuBtn').setAttribute('aria-expanded','false');
 document.body.classList.remove('pdp-open');
 const sticky=$('#pdpSticky');if(sticky)sticky.innerHTML='';
 let h=location.hash.slice(1)||'home',v=h,arg='';shopBud='';shopRec='';shopFav=false;
 if(h==='breads'){location.replace('#shop-bread');return}
 if(h.startsWith('product-')){v='product';arg=h.slice(8)}
 else if(h.startsWith('track-')){v='track';arg=h.slice(6)}
 else if(h.startsWith('shop-')){if(h==='shop-decor'){location.replace('#decor');return}v='shop';shopCat=CATS.some(c=>c[0]===h.slice(5))?h.slice(5):'all';shopOcc='';query=''}
 else if(h.startsWith('studio')){v='studio';arg=h.slice(7)}
 else if(h.startsWith('budget-')){v='shop';shopBud=BUDGET.some(b=>b[0]===h.slice(7))?h.slice(7):'';shopOcc='';query='';shopCat='all'}
 else if(h.startsWith('for-')){v='shop';shopRec=REC.some(r=>r[0]===h.slice(4))?h.slice(4):'';shopOcc='';query='';shopCat='all'}
 else if(h==='saved'){v='shop';shopFav=true;shopOcc='';query='';shopCat='all'}
 else if(h==='gifts'){v='shop';shopCat='gifts';shopOcc='';query=''}
 else if(h.startsWith('occ-')){v='shop';const o=OCC.find(x=>x[0].toLowerCase().replace(/[' ]/g,'-').replace(/--/g,'-')===h.slice(4)||x[0].toLowerCase().replace(/ /g,'-')===h.slice(4));shopOcc=o?o[0]:'';query=''}
 else if(h==='shop'){if(!query){shopCat='all';shopOcc=''}}
 else if(h.startsWith('policy-')){v='policy';arg=h.slice(7)}
 else if(h==='shop-decor'||h==='decorations'){location.replace('#decor');return}
 if(!document.getElementById('v-'+v))v='home';
 $$('.view').forEach(e=>e.classList.toggle('show',e.id==='v-'+v));
 $$('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+h));
 document.body.classList.toggle('giftmode',['gifts','finder','box','abroad','studio','decor'].includes(v)||h==='gifts'||h==='shop-flowers'||h==='shop-chocgifts'||h==='shop-newbaby'||h==='shop-baskets'||h==='shop-signature');
 document.body.classList.toggle('dessertmode',h.startsWith('shop-cakes')||h==='custom');
 if(v!=='shop'){query='';if($('#q'))$('#q').value=''}
 if(v==='home')renderHome();
 if(v==='shop')renderShop();
 if(v==='product')renderProduct(arg);
 if(v==='checkout')renderCheckout();
 if(v==='confirmed')renderConfirmed();
 if(v==='track')renderTrack(arg);
 if(v==='planner')renderPlanner();
 if(v==='admin'){$('#adm').innerHTML='<div class="shead" style="margin-top:14px"><div><h2>Orders</h2><p class="muted">The shop order screen is not public. Message us on WhatsApp about an order.</p></div><a class="btn ghost" href="#home">Back to the shop</a></div>';}
 if(v==='preview')renderPreview();
 if(v==='buy')renderBuy();
 if(v==='studio')renderStudio(arg);
 if(v==='finder')renderFinder();
 if(v==='box')renderBox();
 if(v==='custom')renderCustom();
 if(v==='decor')renderDecor();
 if(v==='abroad')renderAbroad();
 if(v==='policy')renderPolicy(arg);
 if(v==='occasions')renderStatic();
 applyDateMins();
 restoreDateErrs();
 refreshCart();window.scrollTo(0,0);
}
const occHash=o=>'occ-'+o.toLowerCase().replace(/ /g,'-');
function rerenderCurrent(){const h=location.hash.slice(1)||'home';if(h==='home')renderHome();else if(h.startsWith('shop')||h.startsWith('occ-')||h==='gifts'||h.startsWith('budget-')||h.startsWith('for-')||h==='saved')renderShop();else if(h.startsWith('product-')){grabPd();renderProduct(pd?.id||h.slice(8))}else if(h==='checkout'){readCo();renderCheckout()}else if(h==='abroad')renderAbroad();else if(h==='finder')renderFinder();else if(h==='box')renderBox();else if(h==='custom')renderCustom();else if(h==='decor')renderDecor();else if(h.startsWith('studio'))renderStudio();else if(h==='buy')renderBuy();else if(h==='preview')renderPreview()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a,[data-go]');if(!t)return;const d=t.dataset;
 if(d.cadd){const p=byId(d.cadd);if(!canSell(p)){toast(FUDJ_CATALOGUE_UI.COMING_SOON);return}addOne(p.id,S.sel[p.id]??0);rerenderCard(p.id);toast(p.n+' added to cart');return}
 if(d.cinc){const p=byId(d.cinc);addOne(p.id,S.sel[p.id]??0);rerenderCard(p.id);return}
 if(d.cdec){const p=byId(d.cdec);addOne(p.id,S.sel[p.id]??0,-1);rerenderCard(p.id);return}
 if(d.csz){S.sel[d.csz]=+d.i;save();rerenderCard(d.csz);return}
 if(d.fav){const i=S.fav.indexOf(d.fav);if(i<0){S.fav.push(d.fav);toast('Saved. Find it under the heart at the top.')}else S.fav.splice(i,1);save();$('#favCount').textContent=S.fav.length||'';if(shopFav&&$('#v-shop').classList.contains('show'))renderShop();else rerenderCard(d.fav);return}
 if(d.combo){const c=COMBOS[+d.combo];c[1].forEach(([id,si])=>addOne(id,si));c[1].forEach(([id])=>rerenderCard(id));toast(c[0]+' added to cart');openCart();return}
 if(d.go){grabPd();if(t.tagName!=='A'){e.preventDefault();location.hash=d.go}else closeAll();return}
 if(d.baby!==undefined){launchBaby=d.baby;renderShop();return}
 if(d.locc!==undefined){launchOcc=d.locc;renderShop();return}
 if(d.cat){if(d.cat==='decor'){location.hash='decor';return}if(t.closest('#homeCats')){homeCat=d.cat;renderHome()}else location.hash=d.cat==='all'?'shop':d.cat==='gifts'?'gifts':'shop-'+d.cat;return}
 if(d.occ){S.occ=d.occ;delete S.co.f.note;save();location.hash=occHash(d.occ);return}
 if(d.size){grabPd();pd.size=+d.size;renderProduct(pd.id);return}
 if(d.popt!==undefined){grabPd();pd.opt=d.popt;renderProduct(pd.id);return}
 if(d.pq){grabPd();pd.qty=Math.max(1,pd.qty+ +d.pq);renderProduct(pd.id);return}
 if(t.id==='pdAdd'||t.id==='pdAddSticky'){addFromPd();return}
 if(t.id==='pdEditPhoto'){grabPd();if(pd.mugSrc)FUDJ_MUG_STUDIO.openExisting(pd.mugSrc,pd.mugEdit);else if(pd.photo)FUDJ_MUG_STUDIO.openExisting(pd.photo,pd.mugEdit);return}
 if(d.flav){grabPd();pd.flav=d.flav;renderProduct(pd.id);return}
 if(d.fstep){finder.step=Math.max(0,Math.min(4,finder.step+ +d.fstep));renderFinder();return}
 if(d.fw!==undefined){finder.who=d.fw;renderFinder();return}
 if(d.fo){finder.occ=d.fo;S.occ=d.fo;renderFinder();return}
 if(d.fb){finder.bud=d.fb;renderFinder();return}
 if(d.ft){finder.when=d.ft;renderFinder();return}
 if(d.fp!==undefined){finder.pref=d.fp;renderFinder();return}
 if(d.bstep){if($('#boxCard'))box.card=$('#boxCard').value;if($('#boxFrom'))box.from=$('#boxFrom').value;box.step=Math.max(0,Math.min(5,box.step+ +d.bstep));renderBox();return}
 if(d.bx!==undefined){box.style=+d.bx;box.items=box.items.slice(0,BOXES[box.style][2]);renderBox();return}
 if(d.bf!==undefined){const i=+d.bf,cap=BOXES[box.style][2];if(box.items.includes(i))box.items=box.items.filter(x=>x!==i);else if(box.items.length<cap)box.items.push(i);else toast('This box is full');renderBox();return}
 if(d.bw){box.wrap=d.bw;renderBox();return}
 if(d.br){box.ribbon=d.br;renderBox();return}
 if(t.id==='boxAdd'){if(box.items.length<2){toast('Pick at least two items');return}pushLine({id:'h-build',si:0,size:BOXES[box.style][0],price:boxPrice(),qty:1,opt:box.items.map(i=>byId(FILLS[i][0]).n).join('; ')+' · '+box.wrap+' / '+box.ribbon,msg:box.card});toast('Gift box added');openCart();return}
 if(d.ck){cake[d.ck]=d.v;renderCustom();return}
 if(d.dtype){grabDecor();decor.type=d.dtype;decor.sup=[...decorSetup().sup];renderDecor();document.getElementById('dDate')?.scrollIntoView({block:'center'});return}
 if(t.id==='dAdd'){addDecor();return}
 if(t.id==='ckAdd'){if($('#ckWrite'))cake.write=$('#ckWrite').value;if($('#ckWhen'))cake.when=$('#ckWhen').value;if(($('#ckWhen')&&$('#ckWhen').dataset.past==='1')||datePastKeep.ckWhen){guardDateInput($('#ckWhen'),{clamp:true,required:true});toast('Custom cakes need 48 hours');return}if(!guardDateInput($('#ckWhen'),{clamp:true,required:true})){toast('Custom cakes need 48 hours');return}cake.when=$('#ckWhen').value;if(offOf(cake.when)<2||cake.when<minDate(2)){toast('Custom cakes need 48 hours');return}pushLine({id:'customcake',si:0,size:cake.size+' · '+cake.flav,price:cakePrice(),qty:1,msg:cake.write,opt:[cake.shape,cake.frost,cake.col,cake.theme,cake.top].join(', '),photo:cake.photo});toast('Custom cake quote added. Kitchen approval follows.');openCart();return}
 if(d.fx){S.fx=FXLIST.includes(d.fx)?d.fx:'PKR';save();renderStatic();refreshCart();rerenderCurrent();if($('#v-abroad').classList.contains('show'))renderAbroad();if($('#v-finder').classList.contains('show'))renderFinder();if($('#v-box').classList.contains('show'))renderBox();if($('#v-custom').classList.contains('show'))renderCustom();if($('#v-decor').classList.contains('show'))renderDecor();if($('#v-studio').classList.contains('show'))renderStudio();if($('#v-buy').classList.contains('show'))renderBuy();if($('#v-preview').classList.contains('show'))renderPreview();if($('#cart').classList.contains('show'))drawCart();return}
 if(d.smode){studio.mode=d.smode==='adv'?'adv':'quick';renderStudio();return}
 if(d.sugg){const l=selLayer();if(l&&l.t==='text'){l.v=d.sugg;sCommit();renderStudio()}return}
 if(d.spg){studio.page=d.spg;studio.sel=null;studio.pf='';renderStudio();return}
 if(d.sadd){addLayer({t:'text',v:'Your words',x:15,y:44,w:70,s:7,c:studio.page==='inside'?'#3a2a24':(TCOL[studio.tpl]||'#4a2512'),a:'center',f:'script',r:0});return}
 if(d.stk){studio.stk=!studio.stk;renderStudio();return}
 if(d.sstk){addLayer({t:'img',k:d.sstk,src:stkURL(d.sstk),ar:1,x:37,y:30,w:26,r:0});return}
 if(d.sundo){if(studio.hi>0){studio.hi--;studio.pages=JSON.parse(studio.hist[studio.hi]);studio.sel=null;studio.pf='';renderStudio()}return}
 if(d.sredo){if(studio.hi<studio.hist.length-1){studio.hi++;studio.pages=JSON.parse(studio.hist[studio.hi]);studio.sel=null;studio.pf='';renderStudio()}return}
 if(d.stpl){const old=TCOL[studio.tpl];studio.tpl=d.stpl;studio.pages.front.forEach(l=>{if(l.t==='text'&&l.c===old)l.c=TCOL[d.stpl]||l.c});const cp=P.find(x=>x.art===d.stpl);if(cp)studio.pid=cp.id;studio.page='front';studio.sel=null;studio.pf='';sCommit();renderStudio();return}
 if(d.lyf||d.lyc||d.lya||d.lysh){const l=selLayer();if(!l)return;if(d.lyf)l.f=d.lyf;if(d.lyc)l.c=d.lyc;if(d.lya)l.a=d.lya;if(d.lysh)l.sh=d.lysh;sCommit();studio.pf='';drawStage();drawPanel();return}
 if(d.lyz){const L=studio.pages[studio.page],i=studio.sel,j=i+ +d.lyz;if(j>=0&&j<L.length){[L[i],L[j]]=[L[j],L[i]];studio.sel=j;sCommit();drawStage()}return}
 if(d.lydup){const c=JSON.parse(JSON.stringify(selLayer()));c.x+=5;c.y+=5;addLayer(c);return}
 if(d.lydel){studio.pages[studio.page].splice(studio.sel,1);studio.sel=null;sCommit();studio.pf='';renderStudio();return}
 if(d.ssz){studio.si=+d.ssz;renderStudio();return}
 if(t.id==='sAdd'){studioAdd();return}
 if(t.id==='sPrint'){t.disabled=true;t.textContent='Making the print file…';renderCard({tpl:studio.tpl,pages:studio.pages},studio.page).then(c=>{studio.pf=c.toDataURL('image/png');renderStudio();$('#sPf').scrollIntoView({block:'center',behavior:'smooth'})});return}
 if(d.pfo){const [no,k]=d.pfo.split('|'),o=allOrders().find(x=>x.no===no),dz=o.items[+k].design,box=$(`#pfo-${no}-${k}`);t.disabled=true;t.textContent='Making the print files…';Promise.all([renderCard(dz,'front'),renderCard(dz,'inside')]).then(([a,b])=>{const fa=a.toDataURL('image/png'),fb=b.toDataURL('image/png');box.innerHTML=`<div class="cdmini"><div><img class="pfimg" src="${fa}" alt="Front print file"><a class="small" download="${no}-card-front.png" href="${fa}">Download front</a></div><div><img class="pfimg" src="${fb}" alt="Inside print file"><a class="small" download="${no}-card-inside.png" href="${fb}">Download inside</a></div></div><p class="muted small" style="margin:6px 0 0">Each file is 1500 by 2000 pixels.</p>`;t.remove()});return}
 if(d.cside){refreshCd(d.cside);return}
 if(d.cfont){grabPd();pd.cd.font=d.cfont;renderProduct(pd.id);return}
 if(d.ccol!==undefined){grabPd();pd.cd.col=d.ccol;renderProduct(pd.id);return}
 if(d.cdrm){grabPd();pd.cd.photo='';renderProduct(pd.id);return}
 if(d.xadd){const x=byId(d.xadd);if(!S.cart.some(l=>l.id===x.id)){addOne(x.id,0);toast(x.n+' added')}if($('#cart').classList.contains('show'))drawCart();const h=location.hash;if(h.startsWith('#product-')){grabPd();renderProduct(pd.id)}else if(h==='#checkout'){readCo();renderCheckout()}return}
 if(d.lq!==undefined){const i=+d.lq,l=S.cart[i];l.qty+= +d.d;if(l.qty<1)S.cart.splice(i,1);save();refreshCart();drawCart();rerenderCurrent();return}
 if(d.reorder){const o=S.orders.find(x=>x.no===d.reorder)||S.orders[0];if(!o)return;o.items.forEach(l=>{const ex=S.cart.find(c=>c.key===l.key);if(ex)ex.qty+=l.qty;else S.cart.push(JSON.parse(JSON.stringify(l)))});save();refreshCart();bump();toast('Your order is back in the cart');openCart();return}
 if(t.id==='cartBtn'||t.id==='sbarCart')return openCart();
 if(t.id==='sbarGo'){location.hash='checkout';return}
 if(t.id==='cartX'||t.id==='areaClose')return closeAll();
 if(d.close!==undefined)return closeAll();
 if(t.id==='areaBtn'||t.id==='areaLink'){e.preventDefault();$('#areaSheet').classList.add('show');$('#shade').classList.add('show');return}
 if(d.area){S.area=canonArea(d.area);save();renderStatic();refreshCart();rerenderCurrent();return}
 if(t.id==='menuBtn'){const m=$('#mnav').classList.toggle('show');t.setAttribute('aria-expanded',m);return}
 if(d.gift!==undefined){readCo();S.co.gift=d.gift==='1';if(S.co.gift&&S.co.pay==='cod')S.co.pay='bank';if(!S.co.gift&&S.co.pay==='bank'&&!S.co.f.phone)S.co.pay='cod';save();renderCheckout();return}
 if(d.notesug){readCo();S.co.f.note=d.notesug;save();renderCheckout();return}
 if(d.cstyle!==undefined){readCo();S.co.card=d.cstyle;save();renderCheckout();return}
 if(d.cal){readCo();if(isPastArrival(d.cal)||d.cal<cartLeadMin()||!slotsFor(d.cal).some(s=>s.ok)){if($('#coDateErr'))$('#coDateErr').textContent=PAST_DATE_MSG;toast(PAST_DATE_MSG);return}S.co.date=d.cal;S.co.slot='';save();renderCheckout();return}
 if(d.calnav){readCo();const next=shiftMonth(calM||S.co.date.slice(0,7),+d.calnav);if(next<pktTodayIso().slice(0,7))return;calM=next;renderCheckout();return}
 if(d.slot){readCo();S.co.slot=d.slot;save();renderCheckout();return}
 if(t.id==='applyCode'){readCo();const v=$('#code').value.trim().toUpperCase();S.co.code=v===CODE?CODE:'';save();renderCheckout();toast(v===CODE?'FUDJ10 applied: 10% off':'That code is not valid');return}
 if(t.id==='placeOrder'){placeOrder();return}
 if(d.t){tradeType=d.t;$$('#tradeSeg button').forEach(b=>b.classList.toggle('on',b===t));return}
 if(d.pcal){if(isPastArrival(d.pcal)){toast(PAST_DATE_MSG);return}const ev=upcoming().find(x=>x.next===d.pcal);if(ev){const el=$('#ev-'+ev.id);$$('.ev.hl').forEach(x=>x.classList.remove('hl'));el.classList.add('hl');el.scrollIntoView({block:'center',behavior:'smooth'})}else{$('#pDate').value=d.pcal;$('#pName').focus();$('#planForm').scrollIntoView({block:'center',behavior:'smooth'})}return}
 if(d.pnav){const next=shiftMonth(planM||addDays(0).slice(0,7),+d.pnav);if(next<pktTodayIso().slice(0,7))return;planM=next;renderPlanner();return}
 if(d.plango){const ev=upcoming().find(x=>x.id===d.plango);if(!ev)return;if(isPastArrival(ev.next)){toast(PAST_DATE_MSG);return}S.planning={name:ev.name,occ:ev.occ,date:ev.next};S.occ=OCC.some(o=>o[0]===ev.occ)?ev.occ:'';Object.assign(S.co,{gift:true,date:ev.next,slot:''});S.co.f.rname=ev.name;delete S.co.f.note;calM=ev.next.slice(0,7);save();location.hash=S.occ?occHash(S.occ):'gifts';return}
 if(d.pldel){S.plan=S.plan.filter(x=>x.id!==d.pldel);save();renderPlanner();toast('Date removed');return}
 if(d.planx){S.planning=null;save();renderShop();return}
 if(d.adv){const o=allOrders().find(x=>x.no===d.adv);S.st[d.adv]=Math.min(stList(o).length-1,stOf(o)+1);save();admList();toast(d.adv+' is now '+stList(o)[S.st[d.adv]].toLowerCase());return}
 if(d.rcpt){const v=+$('#rc-'+d.rcpt).value;if(!v){$('#rc-'+d.rcpt).classList.add('bad');return}const o=allOrders().find(x=>x.no===d.rcpt);S.rcpt[d.rcpt]=v;S.st[d.rcpt]=Math.max(3,stOf(o));save();admList();toast('Receipt saved, marked purchased');return}
 if(d.bex){$('#bWhat').value=d.bex;$('#bWhat').focus();buyCalc();return}
 if(t.id==='bAdd'){addBuy();return}
 if(d.brm){buyPh='';renderBuy();return}
 if(d.odet){adm.open=adm.open===d.odet?'':d.odet;admList();return}
 if(d.ast!==undefined){adm.st=+d.ast;admList();return}
 if(d.atab){adm.tab=d.atab;admList();return}
});
document.addEventListener('change',e=>{
 const t=e.target;
 if(t.id==='coArea'){readCo();S.area=canonArea(t.value);save();renderStatic();renderCheckout();refreshCart()}
 if(t.dataset.f==='unknownAddr'){readCo();if(S.co.f.unknownAddr&&S.co.pay==='cod')S.co.pay='bank';save();renderCheckout();return}
 if(t.name==='pay'){readCo();S.co.pay=t.value;save();renderCheckout()}
 if(t.id==='homeSort')renderHome();
 if(t.id==='shopSort')renderShop();
 if(t.id==='fOcc'){shopOcc=t.value;renderShop()}
 if(t.id==='fBud'){shopBud=t.value;renderShop()}
 if(t.id==='fRec'){shopRec=t.value;renderShop()}
 if(t.id==='fType'){shopType=t.value;renderShop()}
 if(t.id==='fDiet'){shopDiet=t.value;renderShop()}
 if(t.id==='fDel'){shopDel=t.value;renderShop()}
 if(t.id==='sgPhoto'&&t.files[0]){const sku=pd&&pd.id;readPhoto(t.files[0],url=>{if(!sku)return;draftOf(sku).photo=url;draftOf(sku).photoOk=false;renderProduct(sku)},null,720);return}
 if(['lnMsg','lnName','lnName2','lnSize','lnCol','lnSizeA','lnColA','lnSizeB','lnColB','lnCompany','lnRecipients','sgOk'].includes(t.id)&&pd)grabLaunchDraft(pd.id);
 if(t.id==='stRtl'){studio.rtl=t.checked;if(t.checked){const l=selLayer();if(l&&l.t==='text')l.f='urdu'}renderStudio()}
 if(t.id==='ckFile'&&t.files[0])readPhoto(t.files[0],url=>{cake.photo=url},renderCustom);
 if(t.dataset.dsup){grabDecor();const id=t.dataset.dsup;if(t.checked){if(!decor.sup.includes(id))decor.sup.push(id)}else decor.sup=decor.sup.filter(x=>x!==id);renderDecor()}
 if(t.id==='dDate'){const ok=guardDateInput(t,{clamp:true});grabDecor();renderDecor();if(!ok)restoreDateErrs();return}
 if(t.id==='dCake'||t.id==='dCard'||t.id==='dOcc'||t.id==='dArea'||t.id==='dWin'){grabDecor();renderDecor()}
 if(t.id==='qsDate'||t.id==='cDate'||t.id==='pDate'||t.id==='ckWhen'){const ok=guardDateInput(t,{clamp:true});if(t.id==='ckWhen'){cake.when=t.value;if(!ok)renderCustom()}if(t.id==='qsDate'&&t.value&&ok&&!isPastArrival(t.value)){S.co.date=t.value;save()}return}
 if(t.id==='dFile'&&t.files[0])readPhoto(t.files[0],url=>{decor.photo=url},renderDecor);
 if(t.dataset.lmsg!==undefined){S.cart[+t.dataset.lmsg].msg=t.value.trim();save()}
 if((t.id==='pdFile'||t.id==='pdCam')&&t.files[0]){const file=t.files[0];t.value='';if(pd&&byId(pd.id)?.photo==='mug'){FUDJ_MUG_STUDIO.openFromFile(file);return}if(t.id==='pdFile')readPhoto(file);return}
 if(t.id==='cdFile'&&t.files[0])readPhoto(t.files[0],url=>{pd.cd.photo=url;pd.cd.side='front'});
 if(t.dataset.bld!==undefined){grabPd();renderProduct(pd.id)}
 if(t.dataset.stsel){const o=allOrders().find(x=>x.no===t.dataset.stsel);S.st[t.dataset.stsel]=+t.value;save();admList();toast(t.dataset.stsel+' is now '+stList(o)[+t.value].toLowerCase())}
 if(t.id==='admType'){adm.type=t.value;adm.st=-1;admList()}
 if(t.id==='bFile'&&t.files[0])readPhoto(t.files[0],url=>{buyPh=url},renderBuy);
 if(t.id==='bWrap')buyCalc();
 if(t.id==='stFile'&&t.files[0]){const repl=studio.repl;readPhoto(t.files[0],(url,w,h)=>{const l=repl&&selLayer();if(l&&l.t==='img'&&!l.k){l.src=url;l.ar=w/h;studio.sel=studio.pages[studio.page].indexOf(l);sCommit();studio.pf=''}else{const L=studio.pages[studio.page];L.push({t:'img',src:url,ar:w/h,x:18,y:studio.page==='front'?8:52,w:64,sh:'rd',bd:1,r:0});studio.sel=L.length-1;sCommit();studio.pf=''}},renderStudio,1000);t.value=''}
 if(t.id==='lyBd'){selLayer().bd=t.checked;sCommit();studio.pf='';drawStage()}
 if(t.id==='lySize'||t.id==='lyRot'||t.id==='lyText'){sCommit();studio.pf='';const b=$('[data-sundo]');if(b)b.disabled=false}
 if(t.id==='admWhen'){adm.when=t.value;admList()}
 if(t.id==='admSlot'){adm.slot=t.value;admList()}
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='pdMsg'){pd.msg=t.value;$('#msgCount').textContent=(30-t.value.length)+' letters left';$('#pdMedia').innerHTML=pdMedia(byId(pd.id))}
 if(t.id==='pdNote'){pd.note=t.value;$('#noteCount').textContent=(200-t.value.length)+' letters left';refreshCd('in')}
 if(t.id==='cdFrom')refreshCd('in');
 if(t.id==='cdFront'||t.id==='cdTo')refreshCd('front');
 if(t.id==='pdText'){pd.text=t.value;$('#pdMedia').innerHTML=photoMock(byId(pd.id),pd.photo,pd.text)}
 if(t.id==='q'){query=t.value.trim();if(location.hash!=='#shop'){location.hash='shop'}else renderShop()}
 if(t.id==='admQ'){adm.q=t.value.trim();admList()}
 if(t.id==='lyText'){const l=selLayer();if(l){l.v=t.value;drawStage()}}
 if(t.id==='ckWrite'){cake.write=t.value;const w=$('.cake-vis .write');if(w)w.textContent=t.value||'Your message'}
 if(t.id==='dPal'||t.id==='dNotes')grabDecor();
 if(t.id==='stQr'&&studio)studio.qr=t.value
 if(t.id==='lySize'){selLayer().s=+t.value;drawStage()}
 if(t.id==='lyRot'){selLayer().r=+t.value;drawStage()}
 if(t.id==='bBudget'||t.id==='bWhat')buyCalc();
 if(t.type==='date')guardDateInput(t,{clamp:false});
});
document.addEventListener('focusin',e=>{if(e.target&&e.target.type==='date')applyDateMins()});
document.addEventListener('focusout',e=>{if(e.target&&e.target.type==='date')guardDateInput(e.target,{clamp:true})});
document.addEventListener('invalid',e=>{if(e.target&&e.target.type==='date'){e.preventDefault();guardDateInput(e.target,{clamp:true})}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(window.FUDJ_MUG_STUDIO?.isOpen()){FUDJ_MUG_STUDIO.close();return}closeAll()}});
document.addEventListener('click',e=>{if(!studio)return;if(e.target.closest('[data-repl]'))studio.repl=true;else if(e.target.closest('label[for="stFile"]'))studio.repl=false},true);
$('#shade').onclick=closeAll;
let tradeType='sample';
function formDone(el,text){el.innerHTML=`<div class="receipt" style="margin-top:12px"><p class="lbl" style="color:var(--ok)">Request received</p><p class="small muted">We reply on WhatsApp within one working day.</p><a class="btn ghost full" href="${wa(text)}" target="_blank" rel="noopener">Send on WhatsApp</a></div>`}
const req=(ids,err)=>{const ok=ids.every(i=>$('#'+i).value.trim());ids.forEach(i=>$('#'+i).classList.toggle('bad',!$('#'+i).value.trim()));$('#'+err).textContent=ok?'':'Please fill in the marked fields.';return ok};
$('#corpForm').addEventListener('submit',e=>{e.preventDefault();applyDateMins($('#corpForm'));if(!req(['cCo','cName','cPhone','cDate'],'cErr'))return;if($('#cDate').dataset.past==='1'||datePastKeep.cDate||!guardDateInput($('#cDate'),{clamp:true,required:true})){$('#cErr').textContent=PAST_DATE_MSG;guardDateInput($('#cDate'),{clamp:true,required:true});return}formDone($('#cDone'),`CORPORATE QUOTE\nCompany: ${$('#cCo').value}\nName: ${$('#cName').value}\nWhatsApp: ${$('#cPhone').value}\nBoxes: ${$('#cQty').value} x ${$('#cBox').value}\nDate: ${$('#cDate').value}`)});
$('#tradeForm').addEventListener('submit',e=>{e.preventDefault();if(!req(['tBiz','tName','tPhone','tArea'],'tErr'))return;formDone($('#tDone'),`${tradeType==='sample'?'FREE SAMPLE BOX':'WHOLESALE QUOTE'}\nBusiness: ${$('#tBiz').value}\nName: ${$('#tName').value}\nWhatsApp: ${$('#tPhone').value}\nArea: ${$('#tArea').value}\nNeeds: ${$('#tNeed').value}`)});
document.addEventListener('submit',e=>{
 if(e.target.id==='trkForm'){e.preventDefault();const v=$('#trkNo').value.trim().toUpperCase();if(S.orders.some(o=>o.no===v))location.hash='track-'+v;else $('#trkErr').textContent='We could not find that FUDJ order number. Check the number, or message us on WhatsApp.'}
 if(e.target.id==='quickSel'){e.preventDefault();applyDateMins($('#quickSel'));if($('#qsDate').dataset.past==='1'||datePastKeep.qsDate||($('#qsDate').value&&!guardDateInput($('#qsDate'),{clamp:true,required:true}))){guardDateInput($('#qsDate'),{clamp:true,required:true});return}S.area=canonArea($('#qsArea').value);if($('#qsOcc').value)S.occ=$('#qsOcc').value;if($('#qsDate').value){if(isPastArrival($('#qsDate').value)){guardDateInput($('#qsDate'),{clamp:true,required:true});return}S.co.date=$('#qsDate').value;S.planning=S.planning||null}save();renderStatic();const bud=$('#qsBud').value;location.hash=bud?'budget-'+bud:(S.occ?occHash(S.occ):'gifts');return}
 if(e.target.id==='planForm'){e.preventDefault();applyDateMins($('#planForm'));const n=$('#pName').value.trim(),dt=$('#pDate').value;$('#pName').classList.toggle('bad',!n);$('#pDate').classList.toggle('bad',!dt);if(!n||!dt){$('#pErr').textContent='Please add a name and a date.';return}
  if($('#pDate').dataset.past==='1'||datePastKeep.pDate||!guardDateInput($('#pDate'),{clamp:true,required:true})||isPastArrival(dt)){$('#pErr').textContent=PAST_DATE_MSG;guardDateInput($('#pDate'),{clamp:true,required:true});return}
  const rem=$('#pRem').value;S.plan.push({id:'p'+Date.now(),name:n,rel:$('#pRel').value,occ:$('#pOcc').value,md:md($('#pDate').value),rem,wa:$('#pWa').checked});save();['pName','pDate'].forEach(i=>$('#'+i).value='');renderPlanner();toast(`Saved. We'll remind you ${REMS[rem]}.`)}
});
addEventListener('hashchange',route);

const start=d=>{if(d&&Array.isArray(d.cart))S=Object.assign(blank(),d);if(!Array.isArray(S.fav))S.fav=[];if(!FXLIST.includes(S.fx))S.fx='PKR';S.cart=(S.cart||[]).filter(l=>{const p=byId(l.id);return !p||canSell(p)});S.area=canonArea(S.area);if(S.co&&S.co.f&&S.co.f.area)S.co.f.area=canonArea(S.co.f.area);sanitizeSavedDates();save();applyDateMins();renderStatic();route();setInterval(()=>{sanitizeSavedDates();applyDateMins();renderStrip()},60000)};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
