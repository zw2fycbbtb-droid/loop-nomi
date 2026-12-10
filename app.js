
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
 (!query || (x.name+x.station+x.genre+x.desc).toLowerCase().includes(query.toLowerCase())));
}
function render(){
 const items=filtered(); count.textContent=`${items.length}件を表示`;
 cards.innerHTML=items.map((x,i)=>{
 const fav=favorites.includes(x.name);
 const map=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.name+" "+x.station+"駅 大阪")}`;
 const search=`https://www.google.com/search?q=${encodeURIComponent(x.name+" "+x.station+" 営業時間")}`;
 const source = /^https:\/\//.test(x.source||"") ? `<a href="${esc(x.source)}" target="_blank" rel="noopener">情報源 ↗</a>` : "";
 const yen=v=>typeof v==="number"?`${v.toLocaleString("ja-JP")}円`:"未確認";
 const subtotal=typeof x.drinkPrice==="number"&&typeof x.foodPrice==="number"?x.drinkPrice+x.foodPrice:null;
 const total=subtotal!==null&&typeof x.fee==="number"?subtotal+x.fee:null;
 const link=(url,label)=>/^https:\/\//.test(url||"")?`<a href="${esc(url)}" target="_blank" rel="noopener">${label} ↗</a>`:"";
 const known=v=>typeof v==="string" && v.trim() && !/未確認|未確定|調査中|要確認|未取得/.test(v);
 const numeric=v=>typeof v==="number" && Number.isFinite(v);
 const rows=[known(x.drink)&&numeric(x.drinkPrice)?`<li>お酒：${esc(x.drink)} ${yen(x.drinkPrice)}</li>`:"",known(x.food)&&numeric(x.foodPrice)?`<li>料理：${esc(x.food)} ${yen(x.foodPrice)}</li>`:"",numeric(x.fee)?`<li>席料：${yen(x.fee)}</li>`:"",total!==null?`<li>合計：${yen(total)}</li>`:"",known(x.group)?`<li>座席：${esc(x.group)}</li>`:""].filter(Boolean).join("");
 const meta=[subtotal!==null?`<span>1杯1品：${yen(subtotal)}（席料を含まない参考額）</span>`:"",known(x.distance)?`<span>徒歩：${esc(x.distance)}</span>`:""].filter(Boolean).join("");
 const photo=/^photos\/shop-\d{3}\.jpg$/.test(x.photoPath||"") && x.photoLicense;
 return `<article class="shop-card">
 <div class="card-top"><span class="station-tag">${esc(x.station)}駅</span><button class="fav ${fav?"on":""}" data-fav="${esc(x.name)}" aria-label="お気に入り">${fav?"♥":"♡"}</button></div>
 ${photo?`<div class="store-photo" hidden><img loading="lazy" src="${esc(x.photoPath)}" alt="${esc(x.name)}の店頭" onload="this.parentElement.hidden=false;this.parentElement.classList.add('has-photo')" onerror="this.parentElement.remove()"></div>`:""}
 <div class="card-body"><div class="genre">${esc(x.genre)}</div><h3>${esc(x.name)}</h3>
 ${meta?`<div class="meta">${meta}</div>`:""}
 ${rows?`<div class="menu-info"><b>注文・利用情報</b><ul>${rows}</ul></div>`:""}
 <div class="card-actions"><a href="${map}" target="_blank" rel="noopener">MAP ↗</a><a href="${search}" target="_blank" rel="noopener">店舗情報 ↗</a>${source}${link(x.priceSource,"価格出典")}${link(x.walkSource,"徒歩出典")}${link(x.photoSearch,"外観写真")}${photo&&x.photoCredit?`<small>写真：${esc(x.photoCredit)} ${link(x.photoSource,"出典")}</small>`:""}</div>
 </div></article>`;
 }).join("") || `<div class="empty">条件に合うお店がありません。検索条件を変更してください。</div>`;
}
function setStation(s){activeStation=s;stationSelect.value=s;renderStations();$$("[data-station]").forEach(b=>b.classList.toggle("active",b.dataset.station===s));render();}
renderStations(); count.textContent="店舗データを読み込み中…";
fetch("./shops.json", {cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(data=>{if(!Array.isArray(data))throw Error("invalid data");shops=data;$("#spinWheel").disabled=false;genreOptions=["すべて",...new Set(shops.map(x=>x.genre))];$("#genreSelect").innerHTML=genreOptions.map(g=>`<option>${esc(g)}</option>`).join("");$("#shopTotal").textContent=shops.length;render();}).catch(()=>{count.textContent="読み込みエラー";cards.textContent="shops.json を読み込めません。GitHub上に4ファイルが揃っているか確認してください。";});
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
