
const stations = ["大阪", "福島", "野田", "西九条", "弁天町", "大正", "芦原橋", "今宮", "新今宮", "天王寺", "寺田町", "桃谷", "鶴橋", "玉造", "森ノ宮", "大阪城公園", "京橋", "桜ノ宮", "天満"];
const shops = [{"station": "大阪", "name": "梅田芝田1丁目まぐろや", "genre": "海鮮・居酒屋", "desc": "海鮮を楽しむ駅前の一軒。", "budget": "要確認", "status": "候補"}, {"station": "福島", "name": "焼きとん 大森商店", "genre": "焼きとん・立ち飲み", "desc": "駅近で焼きとんをつまみに一杯。", "budget": "要確認", "status": "候補"}, {"station": "福島", "name": "居酒屋 ぎんみ -ginmi-", "genre": "和食・居酒屋", "desc": "旬の魚介や和牛などを楽しむ上質系。", "budget": "要確認", "status": "候補"}, {"station": "福島", "name": "新時代 大阪福島駅前店", "genre": "居酒屋・鶏料理", "desc": "気軽な一杯に使いやすい駅前店。", "budget": "要確認", "status": "候補"}, {"station": "野田", "name": "焼き鳥とおつまみ 佐藤", "genre": "焼鳥・居酒屋", "desc": "焼鳥とおつまみで飲みたい日に。", "budget": "要確認", "status": "候補"}, {"station": "西九条", "name": "屋台居酒屋 大阪 満マル 西九条店", "genre": "大衆居酒屋", "desc": "気軽な大衆酒場スタイル。", "budget": "要確認", "status": "候補"}, {"station": "弁天町", "name": "立呑み酒場 え", "genre": "立ち飲み", "desc": "駅周辺でサクッと立ち飲み。", "budget": "要確認", "status": "候補"}, {"station": "弁天町", "name": "たんぽぽ", "genre": "居酒屋", "desc": "駅近のコンパクトな居酒屋。", "budget": "要確認", "status": "候補"}, {"station": "大正", "name": "グーニーズ", "genre": "居酒屋", "desc": "大正エリアで飲み歩き候補に。", "budget": "要確認", "status": "候補"}, {"station": "芦原橋", "name": "くいしん坊", "genre": "居酒屋", "desc": "地元で一杯楽しみたいときの候補。", "budget": "要確認", "status": "候補"}, {"station": "今宮", "name": "店舗候補を調査中", "genre": "—", "desc": "駅周辺の営業実態・徒歩圏を確認して掲載予定。", "budget": "—", "status": "調査中"}, {"station": "新今宮", "name": "やまと屋 1号店", "genre": "大衆居酒屋", "desc": "新世界エリアの飲み歩き候補。", "budget": "要確認", "status": "候補"}, {"station": "天王寺", "name": "会津屋 天王寺MIO店", "genre": "たこ焼き・粉もん", "desc": "大阪名物をつまみに一杯。", "budget": "要確認", "status": "候補"}, {"station": "天王寺", "name": "肉汁餃子のダンダダン 天王寺店", "genre": "餃子・居酒屋", "desc": "肉汁焼餃子を看板にする餃子酒場。", "budget": "要確認", "status": "候補"}, {"station": "寺田町", "name": "炭火焼鳥居酒屋 鳥工房 寺田町駅前店", "genre": "焼鳥・居酒屋", "desc": "炭火焼鳥を楽しむ駅前候補。", "budget": "要確認", "status": "候補"}, {"station": "桃谷", "name": "串かつ うおてる 桃谷店", "genre": "串かつ", "desc": "串かつを中心に楽しむ一軒。", "budget": "要確認", "status": "候補"}, {"station": "鶴橋", "name": "餃子のかっちゃん 鶴橋", "genre": "餃子・居酒屋", "desc": "鶴橋エリアで餃子とお酒。", "budget": "要確認", "status": "候補"}, {"station": "玉造", "name": "立吞み処 二代目あかり", "genre": "立ち飲み", "desc": "玉造で気軽に立ち寄れる候補。", "budget": "要確認", "status": "候補"}, {"station": "森ノ宮", "name": "岡室商店", "genre": "酒販・立ち飲み候補", "desc": "角打ち気分で立ち寄りたい一軒。", "budget": "要確認", "status": "候補"}, {"station": "大阪城公園", "name": "たこ焼道楽 わなか 大阪城公園店", "genre": "たこ焼き", "desc": "散策の途中に大阪名物を。", "budget": "要確認", "status": "候補"}, {"station": "京橋", "name": "STAND TARO", "genre": "立ち飲み", "desc": "京橋らしい立ち飲み候補。", "budget": "要確認", "status": "候補"}, {"station": "京橋", "name": "寿司と天ぷら 海鮮居酒屋 おやじ 京橋店", "genre": "寿司・天ぷら・居酒屋", "desc": "寿司と天ぷらを軸に海鮮系のつまみ。", "budget": "要確認", "status": "候補"}, {"station": "桜ノ宮", "name": "中華料理 大王", "genre": "中華・居酒屋", "desc": "中華料理をつまみに飲みたいときに。", "budget": "要確認", "status": "候補"}, {"station": "天満", "name": "中トロと豚足", "genre": "海鮮・居酒屋", "desc": "天満の飲み歩き候補としてピックアップ。", "budget": "要確認", "status": "候補"}, {"station": "天満", "name": "天満産直市場", "genre": "海鮮居酒屋", "desc": "海鮮や大阪らしい大衆酒場メニュー。", "budget": "要確認", "status": "候補"}, {"station": "天満", "name": "もつ焼き独歩 天満店", "genre": "もつ焼き・立ち飲み", "desc": "駅近で楽しむもつ焼き。", "budget": "要確認", "status": "候補"}, {"station": "天満", "name": "Yakitori NIDO SANDO Tenma", "genre": "焼鳥", "desc": "天神橋エリアの焼鳥候補。", "budget": "要確認", "status": "候補"}];
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
let activeStation = "すべて";
let activeGenre = "すべて";
let query = "";
let favorites = JSON.parse(localStorage.getItem("loopnomi-favs") || "[]");
const stationNav = $("#stationNav");
const stationGrid = $("#stationGrid");
const cards = $("#shopCards");
const count = $("#resultCount");
const genreOptions = ["すべて","居酒屋","立ち飲み","焼鳥","海鮮","餃子","串かつ","中華","たこ焼き"];
function renderStations(){
 stationNav.innerHTML = `<button class="station-pill active" data-station="すべて">ALL</button>` + stations.map((s,i)=>`<button class="station-pill" data-station="${s}"><small>${String(i+1).padStart(2,"0")}</small>${s}</button>`).join("");
 stationGrid.innerHTML = stations.map((s,i)=>`<button class="station-tile ${activeStation===s?"selected":""}" data-station="${s}"><span>${String(i+1).padStart(2,"0")}</span><b>${s}</b><i>STATION</i></button>`).join("");
}
function filtered(){
 return shops.filter(x=>(activeStation==="すべて"||x.station===activeStation) &&
 (activeGenre==="すべて"||x.genre.includes(activeGenre)) &&
 (!query || (x.name+x.station+x.genre+x.desc).toLowerCase().includes(query.toLowerCase())));
}
function render(){
 const items=filtered(); count.textContent=`${items.length}件を表示`;
 cards.innerHTML=items.map((x,i)=>{
 const fav=favorites.includes(x.name);
 const map=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.name+" "+x.station+"駅 大阪")}`;
 const search=`https://www.google.com/search?q=${encodeURIComponent(x.name+" "+x.station+" 営業時間")}`;
 return `<article class="shop-card">
 <div class="card-top"><span class="station-tag">${x.station}駅</span><button class="fav ${fav?"on":""}" data-fav="${x.name}" aria-label="お気に入り">${fav?"♥":"♡"}</button></div>
 <div class="card-art art-${i%5}"><span>${x.station}</span><strong>${x.genre.split("・")[0]}</strong><small>OSAKA LOOP LINE / BAR GUIDE</small></div>
 <div class="card-body"><div class="genre">${x.genre}</div><h3>${x.name}</h3><p>${x.desc}</p>
 <div class="meta"><span>予算：要確認</span><span>徒歩：要確認</span></div>
 <div class="card-actions"><a href="${map}" target="_blank" rel="noopener">MAP ↗</a><a href="${search}" target="_blank" rel="noopener">店舗情報 ↗</a></div>
 </div></article>`;
 }).join("") || `<div class="empty">条件に合うお店がありません。検索条件を変更してください。</div>`;
}
function setStation(s){activeStation=s;renderStations();$$("[data-station]").forEach(b=>b.classList.toggle("active",b.dataset.station===s));render();}
renderStations(); render();
stationNav.addEventListener("click",e=>{const b=e.target.closest("[data-station]");if(b)setStation(b.dataset.station);});
stationGrid.addEventListener("click",e=>{const b=e.target.closest("[data-station]");if(b)setStation(b.dataset.station);});
$("#searchInput").addEventListener("input",e=>{query=e.target.value;render();});
$("#genreSelect").innerHTML=genreOptions.map(g=>`<option>${g}</option>`).join("");
$("#genreSelect").addEventListener("change",e=>{activeGenre=e.target.value;render();});
$("#shopCards").addEventListener("click",e=>{const b=e.target.closest("[data-fav]");if(!b)return;const n=b.dataset.fav;favorites=favorites.includes(n)?favorites.filter(x=>x!==n):[...favorites,n];localStorage.setItem("loopnomi-favs",JSON.stringify(favorites));render();});
$("#favoritesOnly").addEventListener("click",()=>{const favs=shops.filter(x=>favorites.includes(x.name));activeStation="すべて";activeGenre="すべて";query="";$("#searchInput").value="";$("#genreSelect").value="すべて";cards.innerHTML=favs.length?favs.map((x,i)=>`<article class="shop-card"><div class="card-top"><span class="station-tag">${x.station}駅</span><button class="fav on" data-fav="${x.name}">♥</button></div><div class="card-art art-${i%5}"><span>${x.station}</span><strong>${x.genre}</strong></div><div class="card-body"><h3>${x.name}</h3><p>${x.desc}</p><div class="card-actions"><a target="_blank" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.name+" "+x.station+"駅 大阪")}">MAP ↗</a></div></div></article>`).join(""):`<div class="empty">お気に入りはまだありません。♡を押して保存できます。</div>`;count.textContent=`お気に入り ${favs.length}件`; });
$("#resetFilters").addEventListener("click",()=>{activeStation="すべて";activeGenre="すべて";query="";$("#searchInput").value="";$("#genreSelect").value="すべて";setStation("すべて");});
$("#menuToggle").addEventListener("click",()=>$("#stationNav").classList.toggle("open"));
