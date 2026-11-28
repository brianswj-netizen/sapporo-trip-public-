(() => {
  const target = new Date('2027-02-20T08:30:00+09:00').getTime();
  const el = document.getElementById('countdown');
  function updateCountdown() {
    if (!el) return;
    const remaining = Math.ceil((target - Date.now())/86400000);
    el.textContent = remaining > 0 ? 'D-' + remaining : remaining === 0 ? 'D-DAY' : 'Bon voyage!';
  }
  updateCountdown();
  const shareUrl = window.location.origin + window.location.pathname;
  const toast = document.getElementById('toast');
  function notify(message) {if(!toast)return;toast.textContent=message;toast.style.display='block';clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>{toast.style.display='none'},2500);}
  async function copy(value) {
    try {await navigator.clipboard.writeText(value);return true}
    catch (e) {
      const ta=document.createElement('textarea');ta.value=value;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
      let ok=false;try{ok=document.execCommand('copy')}catch(_){}ta.remove();return ok;
    }
  }
  document.getElementById('copy-account')?.addEventListener('click',async()=>{
    notify(await copy('3333013469589')?'계좌번호를 복사했습니다':'계좌번호를 길게 눌러 복사해 주세요');
  });
  document.getElementById('share')?.addEventListener('click',async()=>{
    if(navigator.share){try {await navigator.share({title:'SAPPORO Winter Trip 2027',url:shareUrl});return}catch(e){if(e.name==='AbortError')return}}
    notify(await copy(shareUrl)?'공유 링크가 복사되었습니다':'주소창의 링크를 복사해 주세요');
  });
  const KEY='sapporo2027-packing-v2';
  const checks=[...document.querySelectorAll('.checks input[type="checkbox"]')];
  try {const saved=JSON.parse(localStorage.getItem(KEY)||'[]');checks.forEach((c,i)=>{c.checked=!!saved[i]})}catch(e){}
  checks.forEach(c=>c.addEventListener('change',()=>{try{localStorage.setItem(KEY,JSON.stringify(checks.map(x=>x.checked)))}catch(e){}}));
})();