// ===== KONFIGURASI API MANUAL =====
// 1) Ganti API_KEY dengan key milik provider Anda.
// 2) API_BASE_URL harus berupa root endpoint (contoh: https://api.openai.com/v1).
// 3) Ganti MODEL sesuai model yang tersedia pada provider.
const API_CONFIG = {
  API_BASE_URL: 'https://enrai.web.id/v1',
  API_KEY: 'sk-enrai-KONPyyW8XU8S7kYYMA2wrzGh2wNppXXbZr9W2ton',
  MODEL: 'gpt-4o-mini'
};
// ===== AKHIR KONFIGURASI =====

let imageData=null, chatHistory=[];
const $=id=>document.getElementById(id);
function openPanel(){document.body.style.display='flex'} function minimize(){document.getElementById('chat').style.display='none';document.getElementById('preview').style.display='none'} function hidePanel(){document.body.style.display='none'}
function settings(){ $('modal').classList.toggle('hidden'); $('base').value=localStorage.base||'https://api.openai.com/v1';$('key').value=localStorage.key||'';$('model').value=localStorage.model||'gpt-4o-mini'; }
function saveApi(){$('testresult').textContent='Edit API_CONFIG di app/src/main/assets/app.js lalu rebuild aplikasi.'}
function eraseApi(){$('testresult').textContent='API key manual tidak dapat dihapus dari UI. Hapus/edit API_CONFIG di app.js.'}
async function testApi(){saveApi();try{let r=await fetch((localStorage.base||'https://api.openai.com/v1')+'/models',{headers:{Authorization:'Bearer '+API_CONFIG.API_KEY}});$('testresult').textContent=r.ok?'Koneksi berhasil (HTTP '+r.status+')':'Respons API: HTTP '+r.status+' — cek URL/key';}catch(e){$('testresult').textContent='Gagal: '+e.message}}
function pick(e){let f=e.target.files[0];if(!f)return;let reader=new FileReader();reader.onload=()=>{imageData=reader.result; $('preview').innerHTML='<img src="'+imageData+'"><button onclick="removeImage()">HAPUS GAMBAR</button>';};reader.readAsDataURL(f);e.target.value=''} function removeImage(){imageData=null;$('preview').innerHTML=''}
function screenShot(){alert('Untuk screenshot, Android perlu izin MediaProjection. Alur izin native masih perlu dihubungkan pada implementasi Kotlin (lihat README). Untuk saat ini gunakan tombol FOTO untuk mengunggah screenshot dari galeri.')}
function addMessage(text,who){let d=document.createElement('div');d.className='message '+who;d.textContent=text;if(who==='ai'){let b=document.createElement('button');b.className='copy';b.textContent='SALIN';b.onclick=()=>navigator.clipboard?.writeText(text);d.prepend(b)}$('messages').appendChild(d);$('chat').scrollTop=$('chat').scrollHeight;return d}
async function send(){let q=$('prompt').value.trim();if(!q&&!imageData)return;if(!API_CONFIG.API_KEY || API_CONFIG.API_KEY==='PASTE_API_KEY_DI_SINI'){settings();$('testresult').textContent='Isi API_KEY di bagian konfigurasi manual app.js terlebih dahulu.';return;}let parts=[];if(q)parts.push({type:'text',text:q});if(imageData)parts.push({type:'image_url',image_url:{url:imageData}});addMessage(q||'Analisis gambar ini.', 'user');let payloadContent=imageData?parts:q;chatHistory.push({role:'user',content:payloadContent});$('prompt').value='';removeImage();let loading=addMessage('AI sedang berpikir...','ai');loading.classList.add('loading');try{let r=await fetch(API_CONFIG.API_BASE_URL.replace(/\/$/,'')+'/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+API_CONFIG.API_KEY},body:JSON.stringify({model:API_CONFIG.MODEL,messages:[{role:'system',content:'Anda adalah AI Floating Assistant, tutor berbahasa Indonesia. Berikan jawaban jelas, ramah, dan penjelasan langkah demi langkah bila sesuai.'},...chatHistory],temperature:.6})});let data=await r.json();if(!r.ok)throw Error(data.error?.message||'HTTP '+r.status);let answer=data.choices?.[0]?.message?.content||'Tidak ada jawaban.';loading.remove();addMessage(answer,'ai');chatHistory.push({role:'assistant',content:answer});}catch(e){loading.remove();addMessage('Error API: '+e.message,'ai');chatHistory.pop();}}
function clearChat(){chatHistory=[];$('messages').innerHTML='';removeImage()}
