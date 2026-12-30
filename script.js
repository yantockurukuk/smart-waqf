const starter=[
 {id:1,name:"Tanah Wakaf",type:"Tanah",value:250000000,income:2500000,status:"Produktif"},
 {id:2,name:"Bangunan Toko",type:"Bangunan",value:150000000,income:3500000,status:"Produktif"},
 {id:3,name:"Lahan Pendidikan",type:"Tanah",value:100000000,income:0,status:"Belum Produktif"}
];
let assets;
try{assets=JSON.parse(localStorage.getItem("swm_assets"))||starter}catch(e){assets=starter}
const rupiah=n=>"Rp"+Number(n||0).toLocaleString("id-ID");
const save=()=>localStorage.setItem("swm_assets",JSON.stringify(assets));
function totals(){return {value:assets.reduce((s,a)=>s+a.value,0),income:assets.reduce((s,a)=>s+a.income,0),productive:assets.filter(a=>a.status==="Produktif").length}}
function render(){
 const t=totals(),n=assets.length,p=n?Math.round(t.productive/n*100):0;
 document.getElementById("count").textContent=n;document.getElementById("total").textContent=rupiah(t.value);
 document.getElementById("income").textContent=rupiah(t.income);document.getElementById("productive").textContent=t.productive;
 document.getElementById("prod-label").textContent=t.productive+" aset";document.getElementById("prod-bar").style.width=p+"%";document.getElementById("prod-percent").textContent=p+"% dari seluruh aset";
 document.getElementById("r-total").textContent=rupiah(t.value);document.getElementById("r-count").textContent=n;
 document.getElementById("r-prod").textContent=t.productive;document.getElementById("r-idle").textContent=n-t.productive;
 document.getElementById("r-income").textContent=rupiah(t.income);document.getElementById("r-year").textContent=rupiah(t.income*12);
 const rows=assets.map(a=>`<tr><td><strong>${esc(a.name)}</strong><br><span class="muted">${esc(a.type)}</span></td><td>${rupiah(a.value)}</td><td>${rupiah(a.income)}</td><td><span class="status ${a.status==="Produktif"?"":"idle"}">${esc(a.status)}</span></td><td><button class="danger" onclick="removeAsset(${a.id})">Hapus</button></td></tr>`).join("");
 document.getElementById("asset-table").innerHTML=n?`<div class="table-wrap"><table><thead><tr><th>Nama aset</th><th>Nilai</th><th>Pendapatan/bln</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${rows}</tbody></table></div>`:'<div class="empty">Belum ada data aset.</div>';
 const recent=assets.slice(-4).reverse().map(a=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:12px 0;border-bottom:1px solid var(--line)"><div><strong>${esc(a.name)}</strong><div class="muted">${esc(a.type)} · ${esc(a.status)}</div></div><strong>${rupiah(a.value)}</strong></div>`).join("");
 document.getElementById("recent").innerHTML=n?recent:'<div class="empty">Belum ada aset yang tercatat.</div>';
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function removeAsset(id){if(confirm("Hapus aset ini dari simulasi?")){assets=assets.filter(a=>a.id!==id);save();render()}}
function showTab(tab){document.querySelectorAll("main section").forEach(s=>s.classList.add("hidden"));document.getElementById(tab).classList.remove("hidden");document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab))}
document.querySelectorAll(".nav button").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.tab)));
document.getElementById("asset-form").addEventListener("submit",e=>{
 e.preventDefault();const name=document.getElementById("name").value.trim(),value=Number(document.getElementById("value").value),income=Number(document.getElementById("monthly").value);
 if(!name||value<=0||income<0)return;
 assets.push({id:Date.now(),name,type:document.getElementById("type").value,value,income,status:document.getElementById("status").value});save();render();
 const m=document.getElementById("form-message");m.textContent="Aset berhasil ditambahkan.";m.classList.remove("hidden");e.target.reset();document.getElementById("monthly").value=0;
});
function downloadReport(){
 const t=totals(),txt=["LAPORAN SMART WAQF MANAGEMENT","Jumlah aset: "+assets.length,"Total nilai aset: "+rupiah(t.value),"Aset produktif: "+t.productive,"Aset belum produktif: "+(assets.length-t.productive),"Pendapatan bulanan: "+rupiah(t.income),"Estimasi pendapatan tahunan: "+rupiah(t.income*12),"","DAFTAR ASET",...assets.map((a,i)=>(i+1)+". "+a.name+" | "+a.type+" | "+rupiah(a.value)+" | "+rupiah(a.income)+"/bulan | "+a.status)].join("\n");
 const blob=new Blob([txt],{type:"text/plain;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="laporan-smart-waqf.txt";a.click();URL.revokeObjectURL(url)
}
render();
