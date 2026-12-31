
const stations = ["大阪", "福島", "野田", "西九条", "弁天町", "大正", "芦原橋", "今宮", "新今宮", "天王寺", "寺田町", "桃谷", "鶴橋", "玉造", "森ノ宮", "大阪城公園", "京橋", "桜ノ宮", "天満"];
let shops = [];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
let activeStation = "すべて";
let activeGenre = "すべて";
let query = "";
let favorites = []; try { const saved = JSON.parse(localStorage.getItem("loopnomi-favs") || "[]"); if(Array.isArray(saved)) favorites=saved; } catch {}
let onlyFavorites=false;
const stationNav = $("#stationNav");
const stationSelect = $("#stationSelect");
stationSelect.innerHTML = ["すべて",...stations].map(s=>`<option>${esc(s)}</option>`).join("");
const cards = $("#shopCards");
const count = $("#resultCount");
let genreOptions = ["すべて"];
function renderStations(){
 stationNav.innerHTML = `<button class="station-pill active" data-station="すべて">ALL</button>` + stations.map((s,i)=>`<button class="station-pill" data-station="${s}"><small>${String(i+1).padStart(2,"0")}</small>${s}</button>`).join("");
}
function filtered(){
 return shops.filter(x=>(!onlyFavorites||favorites.includes(x.name)) && (activeStation==="すべて"||x.station===activeStation) &&
 (activeGenre==="すべて"||x.genre.includes(activeGenre)) &&
 (!query || ([x.name,x.station,x.genre,x.desc,x.drink,x.food,x.representativeDrink,x.representativeFood].filter(Boolean).join(" ")).toLowerCase().includes(query.toLowerCase())));
}
function render(){
 const items=filtered(); count.textContent=`${items.length}件を表示`;
 cards.innerHTML=items.map((x,i)=>{
 const fav=favorites.includes(x.name);
 const map=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.name+" "+x.station+"駅 大阪")}`;
 const search=`https://www.google.com/search?q=${encodeURIComponent(x.name+" "+x.station+" 営業時間")}`;
 const source = /^https:\/\//.test(x.source||"") ? `<a href="${esc(x.source)}" target="_blank" rel="noopener">情報源 ↗</a>` : "";
 const numeric=v=>typeof v==="number" && Number.isFinite(v) && v>=0;
 const known=v=>typeof v==="string" && v.trim() && !/未確認|未確定|調査中|要確認|未取得|未掲載|不明/.test(v);
 const yen=v=>`¥${v.toLocaleString("ja-JP")}`;
 // Each item is independent: a documented low-price candidate first, then a representative menu.
 const choose=(kind)=>{
  const cap=kind==="drink"?"Drink":"Food";
  const originalName=x[kind], originalPrice=x[kind+"Price"];
  const low=known(originalName)&&numeric(originalPrice)&&(/最安候補/.test(x.priceScope||"")||x[kind+"IsLowest"]===true);
  const repName=x["representative"+cap],repPrice=x["representative"+cap+"Price"];
  if(low)return {name:originalName,price:originalPrice,source:x[kind+"PriceSource"]||x.priceSource,low:true};
  if(known(repName))return {name:repName,price:numeric(repPrice)?repPrice:null,source:x["representative"+cap+"Source"],low:false};
  if(known(originalName))return {name:originalName,price:numeric(originalPrice)?originalPrice:null,source:x[kind+"PriceSource"]||x.priceSource,low:false};
  return null;
 };
 const drink=choose("drink"),food=choose("food");
 const subtotal=drink&&food&&numeric(drink.price)&&numeric(food.price)?drink.price+food.price:null;
 const total=subtotal!==null&&numeric(x.fee)?subtotal+x.fee:null;
 const link=(url,label)=>/^https:\/\//.test(url||"")?`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`:"";
 const meta=known(x.distance)?`<span>徒歩：${esc(x.distance)}</span>`:"";
 const menuSearch=`https://www.google.com/search?q=${encodeURIComponent(x.name+" "+x.station+" 大阪 ドリンク 料理 メニュー 価格")}`;
 const icon=(kind)=>kind==="drink"?`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h12v15H5zM17 8h3v7h-3M8 9v7m4-7v7M4 5V3h14v2"/></svg>`:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M16 3v10h4V3c-3 0-4 5-4 10m4 0v8"/></svg>`;
 const row=(kind,item)=>{if(!item)return "";const label=(item.low?"最安候補の":"代表")+(kind==="drink"?"ドリンク":"料理");return `<div class="ln-menu-row"><span class="ln-menu-icon">${icon(kind)}</span><div class="ln-menu-name"><small>${label}</small><strong>${esc(item.name)}</strong></div>${numeric(item.price)?`<strong class="ln-menu-price">${yen(item.price)}</strong>`:""}</div>`;};
 const menuLinks=[drink?link(drink.source,"ドリンク出典"):"",food?link(food.source,"料理出典"):""].filter(Boolean);
 const priceNote=(drink&&numeric(drink.price)||food&&numeric(food.price))?`<p class="ln-price-note">参考価格（税区分・提供条件は出典を確認）${x.priceCondition?`<br>${esc(x.priceCondition)}`:""}</p>`:"";
 const menu=(drink||food)?`<div class="ln-menu-box"><div class="ln-menu-heading">MENU <span>最安候補・代表メニュー</span></div>${row("drink",drink)}${row("food",food)}${subtotal!==null?`<div class="ln-menu-total"><span>1杯＋1品<small>席料別・参考額</small></span><strong>${yen(subtotal)}</strong></div>`:""}${numeric(x.fee)?`<p class="ln-fee">席料・お通し：${yen(x.fee)}（参考）${total!==null?` ／ 席料込み ${yen(total)}`:""}</p>`:""}${priceNote}<div class="ln-menu-links">${[...new Set(menuLinks)].join("")}</div></div>`:"";
 const photo=/^photos\/shop-\d{3}\.jpg$/.test(x.photoPath||"") && x.photoLicense;
 return `<article class="shop-card">
 <div class="card-top"><span class="station-tag">${esc(x.station)}駅</span><button class="fav ${fav?"on":""}" data-fav="${esc(x.name)}" aria-label="お気に入り">${fav?"♥":"♡"}</button></div>
 ${photo?`<div class="store-photo" hidden><img loading="lazy" src="${esc(x.photoPath)}" alt="${esc(x.name)}の店頭" onload="this.parentElement.hidden=false;this.parentElement.classList.add('has-photo')" onerror="this.parentElement.remove()"></div>`:""}
 <div class="card-body"><div class="genre">${esc(x.genre)}</div><h3>${esc(x.name)}</h3>${known(x.notice)?`<p class="ln-venue-notice">${esc(x.notice)} ${link(x.noticeSource,"出典")}</p>`:""}
 ${meta?`<div class="meta">${meta}</div>`:""}
 ${menu}
 <div class="card-actions"><a href="${menuSearch}" target="_blank" rel="noopener noreferrer">メニュー情報 ↗</a><a href="${map}" target="_blank" rel="noopener">MAP ↗</a><a href="${search}" target="_blank" rel="noopener">店舗情報 ↗</a>${source}${link(x.walkSource,"徒歩出典")}${link(x.photoSearch,"外観写真")}${photo&&x.photoCredit?`<small>写真：${esc(x.photoCredit)} ${link(x.photoSource,"出典")}</small>`:""}</div>
 </div></article>`;
 }).join("") || `<div class="empty">条件に合うお店がありません。検索条件を変更してください。</div>`;
}
function setStation(s){activeStation=s;stationSelect.value=s;renderStations();$$("[data-station]").forEach(b=>b.classList.toggle("active",b.dataset.station===s));render();}
renderStations(); count.textContent="店舗データを読み込み中…";
fetch("./shops.json?v=20261231-menu3", {cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(data=>{if(!Array.isArray(data))throw Error("invalid data");shops=data;$("#spinWheel").disabled=false;genreOptions=["すべて",...new Set(shops.map(x=>x.genre))];$("#genreSelect").innerHTML=genreOptions.map(g=>`<option>${esc(g)}</option>`).join("");$("#shopTotal").textContent=shops.length;$("#candidateTotal").textContent=`${shops.length} CANDIDATE SPOTS`;render();}).catch(()=>{count.textContent="読み込みエラー";cards.textContent="shops.json を読み込めません。GitHub上に4ファイルが揃っているか確認してください。";});
stationNav.addEventListener("click",e=>{const b=e.target.closest("[data-station]");if(b)setStation(b.dataset.station);});
stationSelect.addEventListener("change",e=>setStation(e.target.value));
$("#searchInput").addEventListener("input",e=>{query=e.target.value;render();});
$("#genreSelect").innerHTML=genreOptions.map(g=>`<option>${g}</option>`).join("");
$("#genreSelect").addEventListener("change",e=>{activeGenre=e.target.value;render();});
$("#shopCards").addEventListener("click",e=>{const b=e.target.closest("[data-fav]");if(!b)return;const n=b.dataset.fav;favorites=favorites.includes(n)?favorites.filter(x=>x!==n):[...favorites,n];try {localStorage.setItem("loopnomi-favs",JSON.stringify(favorites));} catch {}render();});
$("#favoritesOnly").addEventListener("click",()=>{onlyFavorites=!onlyFavorites;$("#favoritesOnly").textContent=onlyFavorites?"♥ お気に入り表示中":"♡ お気に入り";render();});
$("#resetFilters").addEventListener("click",()=>{onlyFavorites=false;$("#favoritesOnly").textContent="♡ お気に入り";activeStation="すべて";activeGenre="すべて";query="";$("#searchInput").value="";$("#genreSelect").value="すべて";setStation("すべて");});
$("#menuToggle").addEventListener("click",()=>$("#stationNav").classList.toggle("open"));

const wheel=$("#stationWheel"), ctx=wheel.getContext("2d"), spin=$("#spinWheel"), result=$("#rouletteResult"), show=$("#showWinner"), next=$("#nextStart"), start=$("#startStation"), direction=$("#directionChoice");
start.innerHTML=stations.map(s=>`<option>${esc(s)}</option>`).join("");
const slice=2*Math.PI/6; let rotation=0, winner=null, candidates=[];
function route(origin,dir){return Array.from({length:6},(_,i)=>stations[(stations.indexOf(origin)+dir*(i+1)+stations.length)%stations.length]);}
function drawWheel(){
 const r=350,c=360; ctx.clearRect(0,0,720,720);
 candidates.forEach((name,i)=>{const a=-Math.PI/2+i*slice-slice/2;ctx.beginPath();ctx.moveTo(c,c);ctx.arc(c,c,r,a,a+slice);ctx.closePath();ctx.fillStyle=i%2?"#f3e9da":"#e85b28";ctx.fill();ctx.strokeStyle="#fff";ctx.lineWidth=3;ctx.stroke();ctx.save();ctx.translate(c,c);ctx.rotate(a+slice/2);ctx.textAlign="right";ctx.textBaseline="middle";ctx.font="bold 29px sans-serif";ctx.fillStyle=i%2?"#29231f":"#fff";ctx.fillText(`${i+1}駅先`,r-28,-20);ctx.fillText(name,r-28,22);ctx.restore();});ctx.beginPath();ctx.arc(c,c,58,0,2*Math.PI);ctx.fillStyle="#242424";ctx.fill();ctx.fillStyle="#fff";ctx.font="bold 28px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("LN",c,c);
}
function refreshRoute(){candidates=route(start.value,Number($("input[name=direction]:checked").value));rotation=0;wheel.style.transitionDuration="0ms";wheel.style.transform="rotate(0deg)";winner=null;show.hidden=true;next.hidden=true;result.textContent="どの駅に行く？";$("#routePreview").textContent=[start.value,...candidates].join(" → ");drawWheel();}
start.addEventListener("change",refreshRoute);direction.addEventListener("change",refreshRoute);refreshRoute();
spin.addEventListener("click",()=>{spin.disabled=true;start.disabled=true;direction.disabled=true;show.hidden=true;next.hidden=true;result.textContent="抽選中…";const i=Math.floor(Math.random()*6);winner=candidates[i];const target=(360-i*60)%360;rotation+=360*5+((target-rotation%360+360)%360);const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;wheel.style.transitionDuration=reduced?"0ms":"3200ms";wheel.style.transform=`rotate(${rotation}deg)`;setTimeout(()=>{result.textContent=`${winner}駅！ (${i+1}駅先)`;spin.disabled=false;start.disabled=false;direction.disabled=false;show.hidden=false;next.hidden=false;onlyFavorites=false;activeGenre="すべて";query="";$("#favoritesOnly").textContent="♡ お気に入り";$("#genreSelect").value="すべて";$("#searchInput").value="";setStation(winner);},reduced?0:3250);});
show.addEventListener("click",()=>$("#guide").scrollIntoView({behavior:"smooth"}));
next.addEventListener("click",()=>{if(winner){start.value=winner;refreshRoute();}});
