const $=id=>document.getElementById(id);
let progress=new Set();
function mark(k){progress.add(k);$('pct').textContent=Math.round(progress.size/4*100)+'%';$('bar').style.width=Math.round(progress.size/4*100)+'%'}
$('menu').onclick=()=>$('nav').classList.toggle('open');document.querySelectorAll('nav a').forEach(a=>a.onclick=()=>$('nav').classList.remove('open'));
const materials={definisi:['Apa itu lahan basah?','Lahan basah adalah wilayah yang tanahnya tergenang air atau memiliki kandungan air tinggi, baik secara tetap maupun musiman. Contohnya rawa, gambut, mangrove, dan lingkungan sungai. Kondisi air dan tanah memengaruhi cara masyarakat beraktivitas di sekitarnya.'],sungai:['Sungai sebagai ruang kehidupan','Sungai dapat menjadi sumber air, jalur transportasi, tempat mencari ikan, dan ruang kegiatan ekonomi. Di sejumlah wilayah Kalimantan Selatan, kehidupan masyarakat berkembang dekat aliran sungai. Kebersihan sungai penting untuk mendukung kesehatan lingkungan dan kegiatan warga.'],rawa:['Rawa dan pemanfaatannya','Rawa merupakan lahan basah yang dipengaruhi genangan air. Masyarakat di sekitarnya dapat memanfaatkan sumber daya perairan dan lahan sesuai kondisi setempat. Pemanfaatan perlu memperhatikan musim, kedalaman air, serta keberadaan tumbuhan dan satwa.'],pasang:['Kawasan pasang surut','Kawasan pasang surut mengalami perubahan tinggi air akibat pengaruh pasang dan surut. Kegiatan masyarakat perlu menyesuaikan perubahan kondisi air tersebut. Pengelolaan yang tepat membantu mengurangi risiko kerusakan lahan.']};
function showTab(key){$('panel').innerHTML='<h3>'+materials[key][0]+'</h3><p>'+materials[key][1]+'</p>';mark('materi')}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.remove('active'));b.classList.add('active');showTab(b.dataset.tab)});showTab('definisi');
const cards={ikan:['Perikanan','Sungai dan rawa dapat menjadi tempat mencari ikan untuk pangan dan sumber penghasilan. Kegiatan menangkap ikan perlu bertanggung jawab, tanpa racun atau bahan peledak.'],perahu:['Transportasi air','Di wilayah yang memiliki banyak sungai, perahu membantu warga bepergian dan mengangkut barang. Jalur air perlu dijaga agar aman dan tidak dipenuhi sampah.'],tani:['Pertanian','Sebagian masyarakat mengembangkan pertanian dengan menyesuaikan jenis tanaman dan waktu tanam terhadap kondisi air. Pengelolaan lahan perlu memperhatikan karakteristik tanah dan risiko genangan.'],purun:['Kerajinan purun','Purun merupakan tumbuhan rawa yang dapat dimanfaatkan sebagai bahan kerajinan, misalnya tikar dan tas. Pemanfaatannya mendukung ekonomi warga apabila habitat tetap dijaga.'],pasar:['Perdagangan','Hasil perikanan, pertanian, dan kerajinan dapat diperdagangkan. Aktivitas ini menghubungkan produsen dan pembeli serta menjadi bagian kehidupan sosial masyarakat.'],wisata:['Wisata alam','Lingkungan sungai dan rawa dapat menjadi tempat wisata dan pembelajaran alam. Kegiatan wisata sebaiknya tidak merusak habitat atau meninggalkan sampah.']};
document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-card]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');let d=cards[b.dataset.card];$('detail').innerHTML='<b>'+d[0]+'</b><p>'+d[1]+'</p>';mark('jelajah')});
$('save').onclick=()=>{if(!$('reflection').value.trim()){$('reflectMsg').textContent='Tuliskan refleksimu terlebih dahulu.';return}$('reflectMsg').textContent='Refleksi dicatat pada halaman ini. Terima kasih sudah peduli lingkungan!';mark('refleksi')};

// MISI 1: klasifikasi tindakan ramah atau merusak lingkungan
const sortCards=[
 ['🗑️','Membuang sampah plastik ke sungai.','Apa dampak tindakan ini bagi lingkungan?',false,'Sampah dapat mencemari air dan membahayakan makhluk hidup.'],
 ['🐟','Menangkap ikan menggunakan racun.','Apakah cara ini menjaga kehidupan di sungai?',false,'Racun dapat membunuh ikan dan organisme lain serta mencemari air.'],
 ['🧺','Mengambil purun secukupnya untuk dibuat kerajinan.','Apakah pemanfaatan ini dapat dilakukan secara bijak?',true,'Benar. Bahan alam dapat dimanfaatkan dengan tetap menjaga habitat dan tidak mengambil berlebihan.'],
 ['🌳','Menanam dan merawat tumbuhan di tepi sungai.','Apa manfaat tindakan ini?',true,'Tumbuhan tepi sungai membantu menjaga lingkungan dan menjadi bagian habitat.'],
 ['🛶','Menggunakan perahu tanpa membuang limbah ke air.','Apakah ini contoh perilaku bertanggung jawab?',true,'Tepat. Aktivitas transportasi air perlu disertai kebiasaan menjaga kebersihan.'],
 ['🔥','Membakar lahan rawa sembarangan.','Apakah tindakan ini aman bagi lahan basah?',false,'Pembakaran dapat merusak habitat, menimbulkan asap, dan meningkatkan risiko kebakaran.']
];
let sortIndex=0,sortPoints=0,sortAnswered=false;
function drawSort(){
 const c=sortCards[sortIndex];
 $('sortCount').textContent=`KARTU ${sortIndex+1} DARI ${sortCards.length}`;
 $('sortScore').textContent=`Poin: ${sortPoints}`;
 $('sortBar').style.width=`${sortIndex/sortCards.length*100}%`;
 $('sortEmoji').textContent=c[0];$('sortPrompt').textContent=c[1];$('sortHint').textContent=c[2];
 $('sortFeedback').textContent='Pilih jawabanmu untuk melanjutkan.';
 $('sortGood').disabled=false;$('sortBad').disabled=false;
 $('sortNext').disabled=true;$('sortNext').textContent=sortIndex===sortCards.length-1?'Lihat hasil misi':'Kartu berikutnya →';
 sortAnswered=false;
}
function answerSort(good){
 if(sortAnswered)return;sortAnswered=true;
 const c=sortCards[sortIndex],correct=good===c[3];
 if(correct)sortPoints+=10;
 $('sortScore').textContent=`Poin: ${sortPoints}`;
 $('sortFeedback').textContent=(correct?'✓ Tepat! ':'✗ Belum tepat. ')+c[4];
 $('sortGood').disabled=true;$('sortBad').disabled=true;$('sortNext').disabled=false;
}
$('sortGood').addEventListener('click',()=>answerSort(true));
$('sortBad').addEventListener('click',()=>answerSort(false));
$('sortNext').addEventListener('click',()=>{
 if(!sortAnswered)return;
 if(sortIndex<sortCards.length-1){sortIndex++;drawSort();}
 else{
  $('sortBar').style.width='100%';$('sortGood').hidden=true;$('sortBad').hidden=true;$('sortNext').hidden=true;
  $('sortResult').hidden=false;
  $('sortResult').innerHTML=`<h4>🎉 Misi 1 selesai!</h4><p>Skormu: <b>${sortPoints} dari 60 poin</b></p><p>${sortPoints>=50?'Hebat! Kamu sudah bisa membedakan tindakan yang menjaga dan merusak lahan basah.':'Terus berlatih! Baca kembali umpan balik pada setiap kartu.'}</p><button id="retrySort">Mainkan lagi ↻</button>`;
  $('retrySort').onclick=()=>{sortIndex=0;sortPoints=0;$('sortResult').hidden=true;$('sortGood').hidden=false;$('sortBad').hidden=false;$('sortNext').hidden=false;drawSort();};
  mark('misi1');
 }
});
drawSort();

// MISI 2: simulasi pengambilan keputusan dalam kehidupan kampung lahan basah
const stories=[
 {label:'MASALAH 1 · KEBERSIHAN SUNGAI',emoji:'🚣',q:'Sampah mulai menumpuk di tepi sungai. Apa yang akan kamu lakukan bersama warga?',choices:['Mengadakan kerja bakti dan menyediakan tempat sampah.','Mendorong sampah ke tengah sungai agar tidak terlihat.','Membiarkan karena sungai akan membersihkannya sendiri.'],correct:0,why:'Kerja bakti dan tempat sampah membantu mencegah sampah masuk ke aliran sungai.'},
 {label:'MASALAH 2 · SUMBER PANGAN',emoji:'🐟',q:'Hasil tangkapan ikan warga mulai berkurang. Pilihan apa yang lebih bijak?',choices:['Menangkap ikan dengan racun agar mendapat banyak ikan.','Menggunakan cara tangkap yang tidak merusak dan menjaga habitat ikan.','Mengambil semua ikan kecil yang ditemukan.'],correct:1,why:'Menjaga habitat dan menggunakan alat tangkap ramah lingkungan mendukung ketersediaan ikan dalam jangka panjang.'},
 {label:'MASALAH 3 · EKONOMI WARGA',emoji:'🧺',q:'Warga ingin mengembangkan usaha kerajinan purun. Apa langkah yang tepat?',choices:['Mengambil seluruh tumbuhan purun tanpa memperhatikan pertumbuhannya.','Membuang sisa bahan ke sungai.','Memanfaatkan purun secukupnya dan menjaga area tumbuhnya.'],correct:2,why:'Pemanfaatan bahan alam secara bijak dapat mendukung ekonomi sekaligus menjaga kelestarian lingkungan.'}
];
let storyIndex=0,storyPoints=0,storyAnswered=false;
function drawStory(){
 const s=stories[storyIndex];
 storyAnswered=false;
 $('storyCount').textContent=`TANTANGAN ${storyIndex+1} DARI ${stories.length}`;
 $('storyScore').textContent=`Poin: ${storyPoints}`;
 $('storyBar').style.width=`${storyIndex/stories.length*100}%`;
 $('storyLabel').textContent=s.label;
 $('storyEmoji').textContent=s.emoji;
 $('storyQuestion').textContent=s.q;
 $('storyFeedback').textContent='Pilih keputusan yang menurutmu paling tepat.';
 $('storyNext').disabled=true;
 $('storyNext').textContent=storyIndex===stories.length-1?'Lihat hasil simulasi':'Tantangan berikutnya →';
 $('storyChoices').innerHTML='';
 s.choices.forEach((choice,i)=>{
  const b=document.createElement('button');
  b.type='button';
  b.dataset.storyChoice=String(i);
  b.textContent=choice;
  b.addEventListener('click',()=>answerStory(i,b));
  $('storyChoices').appendChild(b);
 });
}
function answerStory(i,button){
 if(storyAnswered)return;
 storyAnswered=true;
 const s=stories[storyIndex];
 const all=[...$('storyChoices').querySelectorAll('button')];
 all.forEach(x=>x.disabled=true);
 if(i===s.correct){
  storyPoints+=20;
  button.classList.add('reveal-good');
  $('storyFeedback').textContent='✓ Keputusan tepat! '+s.why;
 }else{
  button.classList.add('reveal-wrong');
  all[s.correct].classList.add('reveal-good');
  $('storyFeedback').textContent='Belum tepat. '+s.why;
 }
 $('storyScore').textContent=`Poin: ${storyPoints}`;
 $('storyNext').disabled=false;
}

$('storyNext').addEventListener('click',()=>{
 if(!storyAnswered)return;
 if(storyIndex<stories.length-1){storyIndex++;drawStory();}
 else{
  $('storyBar').style.width='100%';$('storyChoices').innerHTML='';$('storyNext').hidden=true;
  $('storyResult').hidden=false;
  $('storyResult').innerHTML=`<h4>🏆 Simulasi selesai!</h4><p>Skormu: <b>${storyPoints} dari 60 poin</b></p><p>${storyPoints===60?'Luar biasa! Kamu berhasil memilih solusi yang bijak dalam semua tantangan.':'Kamu sudah mencoba mengambil keputusan. Pelajari kembali alasan pada setiap tantangan.'}</p><button id="retryStory">Ulangi simulasi ↻</button>`;
  $('retryStory').onclick=()=>{storyIndex=0;storyPoints=0;$('storyResult').hidden=true;$('storyNext').hidden=false;drawStory();};
  mark('misi2');
 }
});
drawStory();

const qs=[['Wilayah yang tanahnya tergenang air atau memiliki kandungan air tinggi disebut ...',['Padang rumput','Lahan basah','Gurun'],1,'Lahan basah memiliki kondisi tanah jenuh atau tergenang air.'],['Salah satu peran sungai bagi masyarakat adalah ...',['Jalur transportasi air','Tempat membuang limbah','Menghambat kegiatan ekonomi'],0,'Sungai dapat dimanfaatkan sebagai jalur transportasi dan kegiatan ekonomi.'],['Purun dapat dimanfaatkan sebagai bahan ...',['Bahan bakar kendaraan','Kerajinan anyaman','Pestisida'],1,'Purun merupakan tumbuhan rawa yang dapat diolah menjadi kerajinan.'],['Tindakan bertanggung jawab saat menangkap ikan adalah ...',['Menggunakan racun','Menggunakan bahan peledak','Menghindari cara yang merusak habitat'],2,'Cara menangkap ikan tidak boleh merusak habitat.'],['Mengapa lingkungan lahan basah perlu dijaga?',['Agar sumber daya dan habitat lestari','Agar sampah terbawa arus','Agar semua rawa dikeringkan'],0,'Pelestarian menjaga fungsi lingkungan dan keberlanjutan kehidupan masyarakat.']];
let qi=0,score=0,answered=false;function draw(){let q=qs[qi];answered=false;$('qnum').textContent=`PERTANYAAN ${qi+1} DARI 5`;$('score').textContent='Skor: '+score;$('qbar').style.width=(qi/5*100)+'%';$('question').textContent=q[0];$('feedback').textContent='';$('next').disabled=true;$('next').textContent=qi===4?'Lihat hasil':'Berikutnya →';$('answers').innerHTML='';q[1].forEach((t,i)=>{let b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(answered)return;answered=true;[...$('answers').children].forEach(x=>x.disabled=true);if(i===q[2]){score+=20;b.classList.add('correct');$('feedback').textContent='Benar! '+q[3]}else{b.classList.add('wrong');$('answers').children[q[2]].classList.add('correct');$('feedback').textContent='Belum tepat. '+q[3]}$('score').textContent='Skor: '+score;$('next').disabled=false};$('answers').append(b)})}
$('next').onclick=()=>{if(!answered)return;if(qi<4){qi++;draw()}else{$('qbar').style.width='100%';$('question').textContent='Kuis selesai!';$('answers').innerHTML='';$('feedback').textContent=`Skor akhir: ${score}/100. `+(score>=80?'Hebat, pemahamanmu sangat baik!':'Pelajari kembali materi dan coba lagi.');$('next').textContent='Ulangi kuis';$('next').onclick=()=>{qi=0;score=0;$('next').onclick=nextHandler;draw()};mark('kuis')}};const nextHandler=$('next').onclick;draw();
