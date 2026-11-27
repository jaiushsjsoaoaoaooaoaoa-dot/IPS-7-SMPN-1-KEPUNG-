"use strict";
const $=s=>document.querySelector(s),
sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ===== BANK SOAL: [pertanyaan, JAWABAN BENAR, salah1, salah2, salah3, penjelasan] ===== */
const B1=[
["Daerah pantai memiliki potensi ekonomi utama berupa apa?","Perikanan laut dan wisata bahari","Perkebunan teh","Pertambangan batu bara","Pertanian padi di lereng gunung","Pantai berdekatan dengan laut, sehingga cocok untuk menangkap ikan, budidaya laut, dan wisata bahari."],
["Mengapa tanah yang subur cocok untuk kegiatan pertanian?","Karena kaya unsur hara sehingga tanaman tumbuh baik","Karena mudah dijadikan bahan bangunan","Karena tanaman tidak butuh air","Karena hanya ada di perkotaan","Tanah subur mengandung banyak unsur hara, sehingga hasil panen lebih banyak dan berkualitas."],
["Apa potensi ekonomi yang dapat dikembangkan di daerah pegunungan?","Perkebunan teh, sayur, dan wisata alam","Tambak garam","Pelabuhan laut","Budidaya rumput laut","Udara sejuk dan tanah vulkanik cocok untuk perkebunan, serta pemandangannya menarik wisatawan."],
["Apa contoh kegiatan ekonomi yang memanfaatkan sumber daya lingkungan?","Nelayan menangkap ikan di laut","Siswa mengerjakan PR","Menonton film di rumah","Bermain di taman kota","Nelayan memanfaatkan sumber daya laut untuk memperoleh penghasilan."],
["Sungai yang airnya melimpah dapat dimanfaatkan untuk...","Budidaya ikan air tawar dan irigasi sawah","Tambak garam","Perkebunan di puncak gunung","Wisata ski salju","Air sungai bisa mengairi sawah dan menjadi tempat budidaya ikan air tawar."],
["Dataran rendah yang luas dan datar cocok untuk...","Pertanian, permukiman, perdagangan, dan industri","Hanya penangkapan ikan laut","Hanya wisata selam","Hanya pertambangan emas","Lahan datar memudahkan bercocok tanam, membangun pabrik, jalan, dan pusat perdagangan."],
["Salah satu cara memanfaatkan hutan secara berkelanjutan adalah...","Ekowisata dan hasil hutan non-kayu seperti madu","Menebang pohon sebanyak-banyaknya","Membakar hutan untuk lahan","Membuang limbah ke hutan","Pemanfaatan berkelanjutan menjaga hutan tetap lestari sambil memberi manfaat ekonomi."],
["Sumber daya alam yang dapat diperbarui adalah...","Hutan dan air","Minyak bumi","Batu bara","Gas alam","Hutan dan air dapat pulih jika dikelola dengan baik, sedangkan minyak, batu bara, dan gas butuh jutaan tahun."]];
const EZ=[
["Potensi ekonomi lingkungan adalah...","Kemampuan sumber daya alam suatu wilayah untuk dimanfaatkan dalam kegiatan ekonomi","Jumlah uang yang beredar di desa","Banyaknya penduduk di suatu daerah","Besarnya pajak daerah","Potensi ekonomi lingkungan berarti sumber daya di suatu wilayah yang bisa dimanfaatkan untuk menghasilkan pendapatan."],
["Nelayan paling banyak ditemukan di daerah...","Pesisir atau pantai","Pegunungan tinggi","Gurun pasir","Kutub","Nelayan menangkap ikan di laut, sehingga banyak tinggal di wilayah pesisir."],
["Perkebunan teh dan sayuran banyak dijumpai di daerah...","Pegunungan atau dataran tinggi","Pantai","Rawa pasang surut","Dataran sangat kering","Suhu yang sejuk di dataran tinggi cocok untuk teh dan sayuran."],
["Sawah di desa biasanya diairi oleh...","Sungai melalui saluran irigasi","Air laut","Air garam","Air dari awan buatan","Sungai menyediakan air untuk irigasi persawahan."],
["Garam rakyat dibuat dengan menguapkan air...","Laut","Sungai","Danau gunung","Sumur bor","Petani garam mengalirkan air laut ke tambak lalu menjemurnya hingga menjadi garam."],
["Contoh sumber daya alam hayati adalah...","Ikan dan kayu","Batu bara","Minyak bumi","Emas","Sumber daya hayati berasal dari makhluk hidup seperti ikan dan pohon."],
["Pantai yang indah dan ramai dikunjungi wisatawan termasuk potensi di bidang...","Pariwisata","Pertambangan","Kehutanan","Peternakan","Keindahan pantai menarik wisatawan sehingga membuka usaha penginapan, kuliner, dan jasa."],
["Menanam padi, jagung, dan sayur termasuk kegiatan ekonomi sektor...","Pertanian","Pertambangan","Perikanan","Industri berat","Bercocok tanam adalah kegiatan sektor pertanian."]];
const MD=[
["Sumber daya alam yang tidak dapat diperbarui adalah...","Minyak bumi","Hutan","Air hujan","Ikan di laut","Minyak bumi terbentuk jutaan tahun sehingga jumlahnya terbatas dan harus dihemat."],
["Mengapa dataran rendah sering menjadi pusat perdagangan dan industri?","Lahan luas, datar, dan transportasinya mudah","Suhunya selalu sangat dingin","Tidak ada penduduk","Jauh dari jalan raya","Lahan datar memudahkan pembangunan jalan, pabrik, dan pasar."],
["Terasering di lereng gunung dibuat untuk...","Mencegah erosi dan longsor sambil tetap bertani","Menambah garam tanah","Membuat danau","Menghalangi sinar matahari","Terasering menahan tanah dan air sehingga lereng tetap bisa ditanami."],
["Contoh pengelolaan hutan yang berkelanjutan adalah...","Tebang pilih dan reboisasi","Menebang semua pohon","Membakar semak","Membangun pabrik di tengah hutan lindung","Tebang pilih lalu menanam kembali menjaga hutan tetap lestari."],
["Budidaya rumput laut cocok dikembangkan di...","Perairan pantai yang dangkal dan jernih","Puncak gunung","Gurun","Sawah tadah hujan","Rumput laut tumbuh baik di perairan laut dangkal yang terkena cahaya matahari."],
["Ekowisata menekankan pada...","Pelestarian alam sambil memberdayakan masyarakat","Keuntungan sebesar-besarnya tanpa peduli alam","Pembangunan hotel di kawasan lindung","Pengambilan flora dan fauna langka","Ekowisata menjaga lingkungan dan memberi penghasilan bagi warga sekitar."],
["Pemanfaatan sumber daya alam secara berlebihan dapat menyebabkan...","Kerusakan lingkungan dan sumber daya cepat habis","Sumber daya bertambah banyak","Lingkungan semakin lestari","Harga barang selalu turun","Eksploitasi berlebihan merusak ekosistem dan mengurangi sumber daya untuk masa depan."],
["Wilayah yang miskin sumber daya alam tetap dapat maju dengan...","Meningkatkan kualitas sumber daya manusia dan teknologi","Menunggu bantuan saja","Merusak lingkungan sekitar","Menghentikan semua usaha","SDM yang terampil dan teknologi dapat menciptakan nilai tambah, contohnya Singapura."]];
const HD=[
["Pembangunan berkelanjutan berarti...","Memenuhi kebutuhan sekarang tanpa mengorbankan kebutuhan generasi mendatang","Menggunakan semua sumber daya sekarang juga","Menghentikan semua pembangunan","Hanya mengejar keuntungan jangka pendek","Pembangunan berkelanjutan menyeimbangkan ekonomi, lingkungan, dan sosial."],
["Harga cabai jatuh saat panen raya. Langkah paling tepat bagi petani adalah...","Mengolah menjadi produk (misal saus) dan memperluas pemasaran","Membuang hasil panen","Berhenti menanam selamanya","Menebang hutan untuk lahan baru","Pengolahan menambah nilai jual dan memperpanjang daya simpan."],
["Perbedaan potensi antardaerah menyebabkan...","Saling ketergantungan dan perdagangan antardaerah","Tiap daerah tidak butuh daerah lain","Semua daerah menghasilkan barang yang sama","Perdagangan tidak diperlukan","Daerah pantai butuh beras dari dataran rendah, dan sebaliknya butuh ikan, sehingga terjadi perdagangan."],
["Manfaat hutan mangrove bagi masyarakat pesisir adalah...","Tempat hidup ikan dan kepiting, mencegah abrasi, serta bisa untuk wisata","Hanya menghalangi perahu","Menyebabkan banjir rob","Mengurangi hasil tangkapan ikan","Mangrove menjaga pantai dan menjadi tempat berkembang biak biota laut."],
["Daerah kaya potensi tetapi jalannya rusak dan listrik terbatas. Prioritas pembangunannya adalah...","Membangun infrastruktur dan akses pasar","Menutup usaha warga","Menjual seluruh lahan","Melarang warga berdagang","Infrastruktur memperlancar distribusi sehingga potensi bisa menjadi pendapatan."],
["Penambangan pasir sungai secara berlebihan berdampak pada...","Erosi, kerusakan jembatan, dan hilangnya habitat","Air sungai makin jernih","Sungai makin dangkal dan aman","Ikan semakin banyak","Pengambilan pasir berlebihan mengubah aliran sungai dan merusak lingkungan."]];

/* ===== LEVEL 2 & 3 ===== */
const P2=[["🏖️ Pantai","Perikanan dan wisata bahari"],["⛰️ Pegunungan","Perkebunan dan wisata alam"],["🌾 Dataran rendah","Pertanian, perdagangan, dan industri"],["🏞️ Sungai","Perikanan air tawar dan sumber irigasi"],["🌳 Hutan","Hasil hutan berkelanjutan dan ekowisata"]];
// opsi: [teks, pendapatan, lingkungan, kesejahteraan, umpan balik]; opsi PERTAMA adalah yang terbaik
const SC=[
["Sebuah desa memiliki tanah subur dan sumber air yang melimpah. Usaha apa yang paling tepat dikembangkan?",[
["Pertanian dan hortikultura dengan irigasi serta pupuk organik",15,8,12,"Tepat! Potensi tanah dan air dimanfaatkan tanpa merusak lingkungan."],
["Mengubah seluruh sawah menjadi pabrik",10,-22,-6,"Pendapatan naik sementara, tetapi lahan subur hilang dan lingkungan rusak."],
["Menjual seluruh tanah kepada investor luar",5,-10,-15,"Warga kehilangan sumber penghidupan jangka panjang."]]],
["Daerah pantai ramai pengunjung tetapi sampah mulai menumpuk. Apa solusi terbaik?",[
["Menyediakan tempat sampah, bank sampah, dan retribusi kebersihan",10,16,10,"Tepat! Wisata tetap berjalan dan pantai tetap bersih."],
["Menutup pantai untuk semua pengunjung",-22,5,-10,"Pantai bersih, tetapi warga kehilangan pendapatan dari wisata."],
["Membiarkan saja asalkan pengunjung tetap banyak",10,-22,-10,"Pendapatan sesaat, tetapi pantai tercemar dan wisatawan akan pergi."]]],
["Desa memiliki hasil pertanian melimpah tetapi akses pasar terbatas. Apa langkah yang dapat dilakukan?",[
["Memperbaiki jalan, membentuk koperasi, dan memasarkan secara online",16,3,12,"Tepat! Akses dan pemasaran yang baik meningkatkan harga jual."],
["Menjual murah semua hasil panen kepada tengkulak",3,0,-10,"Petani menerima harga rendah sehingga kesejahteraan turun."],
["Membuang hasil panen yang tidak laku",-12,-6,-10,"Menyia-nyiakan potensi dan merugikan petani."]]],
["Desa di tepi hutan ingin menambah pendapatan warga. Pilihan terbaik adalah...",[
["Mengembangkan ekowisata dan budidaya madu hutan",12,12,10,"Tepat! Hutan tetap lestari dan warga mendapat penghasilan."],
["Menebang semua pohon untuk dijual",22,-30,-8,"Cepat untung, tetapi hutan hilang dan risiko banjir meningkat."],
["Membiarkan hutan tanpa dimanfaatkan sama sekali",-5,6,-6,"Hutan terjaga, tetapi warga tidak merasakan manfaat ekonominya."]]]];

const LV=[0,
{t:"Pemetaan Lingkungan",e:"🗺️",i:"Baca setiap soal, lalu pilih jawaban yang paling tepat. Ada 5 soal acak. Jawaban benar +100 poin dan kamu langsung mendapat penjelasannya."},
{t:"Manajer Sumber Daya",e:"🧰",i:"Pilih satu lingkungan di kolom kiri, lalu pilih kegiatan ekonomi yang cocok di kolom kanan. Pasangan benar pada percobaan pertama bernilai +100 poin."},
{t:"Misi Pengembangan Ekonomi",e:"🏘️",i:"Kamu adalah penasihat desa. Pilih strategi terbaik dan perhatikan dampaknya pada pendapatan, lingkungan, dan kesejahteraan masyarakat. Pilihan terbaik +100 poin."},
{t:"Tantangan Ekonomi",e:"⚡",i:"10 soal acak dengan batas waktu. Jawab cepat untuk bonus poin dan jawab benar berturut-turut untuk combo! Soal makin sulit dan waktu makin singkat."}];
const AC={1:["🌱","Pemula Lingkungan"],2:["🏞️","Penjelajah"],3:["💼","Pengusaha Muda"],4:["⚡","Pemikir Cepat"],5:["🏆","Ahli Potensi Ekonomi"]};

/* ===== STATE & UTIL ===== */
let S=null,cur=0,playing=false,shown=0,mute=localStorage.getItem("eplMute")==="1",ac;
const G=$("#game"),M=$("#modal"),MB=$("#mbox");
const show=id=>{document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("on",s.id===id));scrollTo(0,0)};
function hud(){$("#hud").classList.remove("hidden");$("#hLv").textContent=cur?`Level ${cur} • ${LV[cur].t}`:"Hasil Akhir";$("#hBar").style.width=(S.done.length/4*100)+"%"}
function setScore(){const f=shown,t=S.score,t0=performance.now();(function s(n){const p=Math.min(1,(n-t0)/600);shown=Math.round(f+(t-f)*p);$("#hSc").textContent=shown;if(p<1)requestAnimationFrame(s)})(t0)}
function fx(cls,txt,ms){const d=document.createElement("div");d.className=cls;d.textContent=txt;$("#fx").appendChild(d);setTimeout(()=>d.remove(),ms)}
const toast=t=>fx("toast",t,1800),pop=(t,ok)=>fx("pop "+(ok?"g":"r"),t,1000);
function snd(k){if(mute)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const q={ok:[[660,.1],[880,.16]],no:[[220,.28]],win:[[523,.12],[659,.12],[784,.12],[1046,.3]]}[k];let t=ac.currentTime;q.forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+d);t+=d})}catch(e){}}
function modal(h,b=[["Lanjut ▶",1]]){return new Promise(r=>{M.classList.remove("hidden");MB.innerHTML=h+`<div class="btns">${b.map((x,i)=>`<button class="btn ${x[2]||""}" data-i="${i}">${x[0]}</button>`).join("")}</div>`;MB.querySelectorAll(".btn").forEach(e=>e.onclick=()=>{M.classList.add("hidden");r(b[e.dataset.i][1])})})}
async function trans(n){const t=$("#trans");t.innerHTML=`<div><div>${LV[n].e}</div><h2>Level ${n}</h2><p>${LV[n].t}</p></div>`;t.classList.remove("hidden");await wait(1500);t.classList.add("hidden")}

/* ===== SKOR ===== */
function award(ok,sp=0){const l=S.lv[cur];S.total++;l.t++;let pts=0,b=0;
 if(ok){S.correct++;l.c++;S.combo++;b=S.combo>1?Math.min(50,(S.combo-1)*10):0;pts=100+b+sp}else S.combo=0;
 S.score+=pts;l.s+=pts;setScore();pop(ok?"+"+pts:"+0",ok);snd(ok?"ok":"no");return{pts,b,sp}}
const gain=r=>` +${r.pts} poin`+(r.b?` • combo +${r.b}`:"")+(r.sp?` • cepat +${r.sp}`:"");

/* ===== PILIHAN GANDA (Level 1 & 4) ===== */
function ask(q,i,n,time,tag){return new Promise(res=>{
 const o=sh(q.slice(1,5));
 G.innerHTML=`<div class="card"><div class="meta"><span>Soal ${i+1}/${n}${tag?" • "+tag:""}</span>${time?`<span class="tm" id="tm">⏱ ${time}</span>`:""}<span>${S.combo>1?"🔥 Combo x"+S.combo:""}</span></div><div class="bar sm"><i style="width:${i/n*100}%"></i></div><h2>${q[0]}</h2><div class="opts">${o.map((x,k)=>`<button class="opt" data-k="${k}"><b>${"ABCD"[k]}</b><span>${x}</span></button>`).join("")}</div><div id="fb"></div></div>`;
 const bs=[...G.querySelectorAll(".opt")];let done=0,iv;const t0=Date.now();
 const fin=k=>{if(done)return;done=1;clearInterval(iv);
  const ok=k>=0&&o[k]===q[1],left=time?Math.max(0,time-(Date.now()-t0)/1000):0,r=award(ok,ok&&time?Math.round(left/time*50):0);
  bs.forEach((b,j)=>{b.disabled=true;if(o[j]===q[1])b.classList.add("ok");else if(j===k)b.classList.add("no")});
  $("#fb").innerHTML=`<div class="fb ${ok?"g":"r"}"><b>${ok?"✅ Benar!"+gain(r):k<0?"⏰ Waktu habis!":"❌ Belum tepat."}</b><p>${q[5]}</p><button class="btn" id="nx">${i+1<n?"Lanjut ▶":"Selesai ✔"}</button></div>`;
  $("#nx").onclick=()=>res();$("#nx").focus()};
 bs.forEach(b=>b.onclick=()=>fin(+b.dataset.k));
 if(time)iv=setInterval(()=>{const l=time-(Date.now()-t0)/1000,e=$("#tm");if(l<=0){e.textContent="⏱ 0";fin(-1)}else{e.textContent="⏱ "+Math.ceil(l);e.classList.toggle("low",l<=5)}},100)})}

async function L1r(){const a=sh(B1).slice(0,5);for(let i=0;i<5;i++)await ask(a[i],i,5,0)}
async function L4r(){const a=[...sh(EZ).slice(0,4),...sh(MD).slice(0,3),...sh(HD).slice(0,3)],T=[20,20,20,20,15,15,15,12,12,12],D=["Mudah","Mudah","Mudah","Mudah","Sedang","Sedang","Sedang","Sulit","Sulit","Sulit"];
 for(let i=0;i<10;i++)await ask(a[i],i,10,T[i],D[i])}

/* ===== LEVEL 2: COCOKKAN ===== */
function L2r(){return new Promise(res=>{
 let sel=-1,m=0;const bad=new Set(),R=sh(P2.map((p,i)=>i));
 G.innerHTML=`<div class="card"><h2>Cocokkan lingkungan dengan kegiatan ekonominya</h2><p class="hint">Pilih satu lingkungan, lalu pilih kegiatan ekonomi yang cocok.</p><div class="match"><div>${P2.map((p,i)=>`<button class="mt L" data-i="${i}">${p[0]}</button>`).join("")}</div><div>${R.map(i=>`<button class="mt R" data-i="${i}">${P2[i][1]}</button>`).join("")}</div></div><div id="fb"></div></div>`;
 const Ls=[...G.querySelectorAll(".L")],Rs=[...G.querySelectorAll(".R")];
 Ls.forEach(b=>b.onclick=()=>{if(b.classList.contains("ok"))return;Ls.forEach(x=>x.classList.remove("sel"));b.classList.add("sel");sel=+b.dataset.i;snd("ok")});
 Rs.forEach(b=>b.onclick=()=>{if(b.classList.contains("ok"))return;if(sel<0)return toast("Pilih lingkungan dulu 👆");
  const i=+b.dataset.i,ok=i===sel;
  if(!bad.has(sel)){award(ok);if(!ok)bad.add(sel)}else snd(ok?"ok":"no");
  if(ok){Ls[sel].classList.replace("sel","ok");b.classList.add("ok");sel=-1;
   if(++m===5)$("#fb").innerHTML=`<div class="fb g"><b>🎉 Semua pasangan benar!</b><p>Setiap lingkungan punya potensi berbeda. Itu sebabnya daerah saling melengkapi lewat perdagangan.</p><button class="btn" id="nx">Selesai ✔</button></div>`,$("#nx").onclick=()=>res()}
  else{b.classList.add("no");setTimeout(()=>b.classList.remove("no"),500)}})})}

/* ===== LEVEL 3: SIMULASI ===== */
async function L3r(){const st={p:50,l:50,k:50},cl=v=>Math.max(0,Math.min(100,v)),sc=sh(SC),N=[["p","💰 Pendapatan"],["l","🌿 Lingkungan"],["k","🤝 Kesejahteraan"]];
 for(let i=0;i<sc.length;i++)await new Promise(res=>{
  const s=sc[i],o=sh(s[1]),best=s[1][0];
  G.innerHTML=`<div class="card"><div class="meta"><span>Misi ${i+1}/${sc.length}</span><span>${S.combo>1?"🔥 Combo x"+S.combo:""}</span></div>${N.map(([k,n])=>`<div class="st"><span>${n}</span><div class="bar sm"><i id="b${k}" style="width:${st[k]}%"></i></div><em id="v${k}">${st[k]}</em></div>`).join("")}<div class="sit">${s[0]}</div><div class="opts">${o.map((x,k)=>`<button class="opt" data-k="${k}"><b>${"ABC"[k]}</b><span>${x[0]}</span></button>`).join("")}</div><div id="fb"></div></div>`;
  const bs=[...G.querySelectorAll(".opt")];
  bs.forEach(b=>b.onclick=()=>{const x=o[+b.dataset.k],ok=x===best;
   bs.forEach((e,j)=>{e.disabled=true;if(o[j]===best)e.classList.add("ok")});if(!ok)b.classList.add("no");
   [x[1],x[2],x[3]].forEach((d,j)=>{const k="plk"[j];st[k]=cl(st[k]+d);$("#b"+k).style.width=st[k]+"%";$("#v"+k).textContent=st[k]});
   const r=award(ok),f=d=>(d>0?"+":"")+d;
   $("#fb").innerHTML=`<div class="fb ${ok?"g":"r"}"><b>${ok?"✅ Strategi terbaik!"+gain(r):"⚠️ Ada pilihan yang lebih baik."}</b><p>${x[4]}<br>Dampak: 💰 ${f(x[1])} • 🌿 ${f(x[2])} • 🤝 ${f(x[3])}</p><button class="btn" id="nx">${i+1<sc.length?"Lanjut ▶":"Selesai ✔"}</button></div>`;
   $("#nx").onclick=()=>res()})})}

/* ===== ALUR GAME ===== */
async function endLv(n){const l=S.lv[n];S.score+=50;l.s+=50;setScore();S.done.push(n);hud();snd("win");
 await modal(`<div class="big">🎉</div><h2>Level ${n} selesai!</h2><p>Benar ${l.c} dari ${l.t} • Skor level ${l.s} (termasuk bonus +50)</p><div class="ach"><span>${AC[n][0]} Lencana baru: ${AC[n][1]}</span></div>`,[[n<4?"Level berikutnya ▶":"Lihat hasil akhir ▶",1]])}
async function play(n){cur=n;S.combo=0;S.lv[n]={s:0,c:0,t:0};hud();await trans(n);show("game");G.innerHTML="";
 await modal(`<div class="big">${LV[n].e}</div><h2>Level ${n}: ${LV[n].t}</h2><p>${LV[n].i}</p>`,[["Mulai ▶",1]]);
 await [0,L1r,L2r,L3r,L4r][n]();await endLv(n)}
async function run(){playing=true;for(let n=1;n<=4;n++)await play(n);playing=false;result()}

function result(){cur=0;hud();const pct=S.total?Math.round(S.correct/S.total*100):0,ach=S.done.slice();if(pct>=90&&ach.length===4)ach.push(5);
 const P=pct>=90?["Ahli Potensi Ekonomi","Luar biasa! Kamu memahami potensi ekonomi lingkungan dengan sangat baik. Terus bagikan ilmumu dan jaga lingkungan di sekitarmu."]:pct>=80?["Penjelajah Hebat","Hebat! Pemahamanmu sudah kuat. Pelajari lagi bagian yang masih keliru untuk menjadi ahli."]:pct>=70?["Pengamat Lingkungan","Bagus! Kamu sudah memahami dasar-dasarnya. Coba ulangi petualangan untuk memperkuat materi."]:["Calon Penjelajah","Jangan menyerah! Pelajari lagi materi potensi ekonomi lingkungan, lalu mainkan lagi. Setiap percobaan membuatmu makin paham."];
 try{const k="eplBest",o=JSON.parse(localStorage.getItem(k)||"{}");localStorage.setItem(k,JSON.stringify({name:S.name,cls:S.cls,best:Math.max(o.best||0,S.score)}))}catch(e){}
 G.innerHTML="";show("result");snd("win");
 $("#result").innerHTML=`<div class="card res"><div class="big">${pct>=90?"🏆":pct>=70?"🎖️":"🧭"}</div><p class="tag">Hasil Petualangan</p><h1 style="font-size:1.6rem">${esc(S.name)}</h1><p>Kelas ${S.cls}</p><div class="pct">${pct}%</div><span class="pred">${P[0]}</span><p>${P[1]}</p>
 <div class="stats"><div><b>${S.score}</b>Total skor</div><div><b>${S.correct}/${S.total}</b>Jawaban benar</div><div><b>${S.done.length}/4</b>Level selesai</div></div>
 <h2>Achievement</h2><div class="ach">${ach.map(n=>`<span>${AC[n][0]} ${AC[n][1]}</span>`).join("")}</div>
 <div class="btns"><button class="btn alt" id="bView">LIHAT HASIL</button><button class="btn" id="bAgain">MAIN LAGI</button></div></div>`;
 $("#bAgain").onclick=begin;
 $("#bView").onclick=()=>modal(`<h2>Rincian hasil ${esc(S.name)} (${S.cls})</h2><table><tr><th>Level</th><th>Benar</th><th>Skor</th></tr>${[1,2,3,4].map(n=>`<tr><td>${n}. ${LV[n].t}</td><td>${S.lv[n].c}/${S.lv[n].t}</td><td>${S.lv[n].s}</td></tr>`).join("")}<tr><th>Total</th><th>${S.correct}/${S.total}</th><th>${S.score}</th></tr></table>`,[["Tutup",1,"gray"]])}
const esc=t=>t.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function begin(){const n=$("#iName").value.trim(),c=$("#iCls").value;
 S={name:n,cls:c,score:0,correct:0,total:0,combo:0,done:[],lv:{}};shown=0;$("#hSc").textContent=0;run()}

/* ===== INISIALISASI ===== */
$("#iCls").innerHTML+=[..."ABCDEFGH"].map(c=>`<option>7${c}</option>`).join("");
try{const o=JSON.parse(localStorage.getItem("eplBest")||"{}");if(o.name)$("#iName").value=o.name;if(o.cls)$("#iCls").value=o.cls}catch(e){}
$("#bStart").onclick=()=>{const n=$("#iName").value.trim(),c=$("#iCls").value,e=$("#err");
 if(n.length<2){e.textContent="Isi nama lengkapmu dulu ya.";$("#iName").focus();return}
 if(!c){e.textContent="Pilih kelasmu dulu ya.";$("#iCls").focus();return}
 e.textContent="";begin()};
$("#iName").addEventListener("keydown",e=>{if(e.key==="Enter")$("#bStart").click()});
$("#bMute").textContent=mute?"🔇":"🔊";
$("#bMute").onclick=()=>{mute=!mute;localStorage.setItem("eplMute",mute?"1":"0");$("#bMute").textContent=mute?"🔇":"🔊";if(!mute)snd("ok")};
$("#bExit").onclick=async()=>{if(await modal(`<div class="big">🚪</div><h2>Keluar dari game?</h2><p>Progres permainan saat ini akan hilang.</p>`,[["Lanjut main",0],["Ya, keluar",1,"gray"]])){playing=false;location.reload()}};
addEventListener("beforeunload",e=>{if(playing){e.preventDefault();e.returnValue=""}});
