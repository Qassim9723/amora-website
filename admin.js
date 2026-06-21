/* ===========================================================
   THE AMORA — admin panel
   Basic client-side password gate (NOT real security — there is
   no server here, so treat this as a screen to stop casual
   visitors, not a vault). Good enough since the only thing it
   protects is displayed pricing, not sensitive data.
   =========================================================== */
(function(){
  const PASS_KEY = 'amora_admin_pass';
  const SESSION_KEY = 'amora_admin_session';
  const DEFAULT_PASS = 'amora2026';

  const CATEGORY_LABELS = {
    rooms: 'Rooms',
    safari: 'Safari',
    vehicle: 'Vehicle Rental & Transport',
    surf: 'Surf',
    extra: 'Extras'
  };

  const loginScreen = document.getElementById('loginScreen');
  const dashboard = document.getElementById('dashboard');
  const loginBtn = document.getElementById('loginBtn');
  const loginError = document.getElementById('loginError');
  const adminPassInput = document.getElementById('adminPass');
  const logoutBtn = document.getElementById('logoutBtn');
  const priceForm = document.getElementById('priceForm');
  const saveBtn = document.getElementById('saveBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const resetBtn = document.getElementById('resetBtn');
  const changePassBtn = document.getElementById('changePassBtn');
  const newPassInput = document.getElementById('newPass');
  const statusText = document.getElementById('statusText');
  const statusPill = document.getElementById('statusPill');

  function getStoredPass(){ return localStorage.getItem(PASS_KEY) || DEFAULT_PASS; }

  function showDashboard(){
    loginScreen.style.display = 'none';
    dashboard.style.display = 'block';
    buildForm();
  }
  function showLogin(){
    loginScreen.style.display = 'block';
    dashboard.style.display = 'none';
  }

  loginBtn.addEventListener('click', ()=>{
    if(adminPassInput.value === getStoredPass()){
      sessionStorage.setItem(SESSION_KEY, '1');
      loginError.style.display = 'none';
      showDashboard();
    } else {
      loginError.style.display = 'block';
    }
  });
  adminPassInput.addEventListener('keydown', e=>{ if(e.key === 'Enter') loginBtn.click(); });

  logoutBtn.addEventListener('click', ()=>{
    sessionStorage.removeItem(SESSION_KEY);
    showLogin();
  });

  if(sessionStorage.getItem(SESSION_KEY) === '1') showDashboard();

  let currentData = null;

  async function buildForm(){
    currentData = await window.AmoraPricing.load();
    renderForm(currentData);
  }

  function renderForm(data){
    priceForm.innerHTML = '';
    Object.keys(CATEGORY_LABELS).forEach(catKey=>{
      const cat = data[catKey];
      if(!cat) return;
      const card = document.createElement('div');
      card.className = 'admin-card';
      card.innerHTML = `<h3>${CATEGORY_LABELS[catKey]}</h3><p class="lede">Update the name, price, and unit shown on the website.</p>`;
      Object.keys(cat).forEach(itemKey=>{
        const item = cat[itemKey];
        const row = document.createElement('div');
        row.className = 'price-row';
        row.dataset.cat = catKey;
        row.dataset.item = itemKey;
        row.innerHTML = `
          <div><label>Name</label><input type="text" class="f-name" value="${escapeHtml(item.name||'')}"></div>
          <div><label>Price (${data.symbol||'$'})</label><input type="number" min="0" step="1" class="f-price" value="${item.price!=null?item.price:0}"></div>
          <div><label>Unit</label><input type="text" class="f-unit" value="${escapeHtml(item.unit||'')}"></div>
          <div><label>Note</label><input type="text" class="f-note" value="${escapeHtml(item.note||'')}"></div>
        `;
        card.appendChild(row);
      });
      priceForm.appendChild(card);
    });
  }

  function escapeHtml(str){
    return String(str).replace(/[&<>"']/g, s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
  }

  function collectFormData(){
    const data = JSON.parse(JSON.stringify(currentData));
    data.updated = new Date().toISOString().slice(0,10);
    priceForm.querySelectorAll('.price-row').forEach(row=>{
      const cat = row.dataset.cat, item = row.dataset.item;
      const name = row.querySelector('.f-name').value;
      const price = parseFloat(row.querySelector('.f-price').value) || 0;
      const unit = row.querySelector('.f-unit').value;
      const note = row.querySelector('.f-note').value;
      data[cat][item] = { name, price, unit, note: note || undefined };
      if(!note) delete data[cat][item].note;
    });
    return data;
  }

  saveBtn.addEventListener('click', ()=>{
    const data = collectFormData();
    currentData = data;
    try{
      localStorage.setItem(window.AmoraPricing.LS_KEY, JSON.stringify(data));
      statusPill.classList.add('ok');
      statusText.textContent = 'Saved to this browser \u2713';
    }catch(e){
      statusText.textContent = 'Save failed \u2014 storage unavailable';
    }
  });

  downloadBtn.addEventListener('click', ()=>{
    const data = collectFormData();
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'pricing.json';
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    statusText.textContent = 'pricing.json downloaded \u2014 upload it to replace data/pricing.json on your host';
    statusPill.classList.add('ok');
  });

  resetBtn.addEventListener('click', ()=>{
    if(!confirm('Reset all prices to the original defaults? This clears your saved changes in this browser.')) return;
    localStorage.removeItem(window.AmoraPricing.LS_KEY);
    currentData = JSON.parse(JSON.stringify(window.AmoraPricing.DEFAULTS));
    renderForm(currentData);
    statusPill.classList.remove('ok');
    statusText.textContent = 'Reset to defaults (not yet saved)';
  });

  changePassBtn.addEventListener('click', ()=>{
    const val = newPassInput.value.trim();
    if(val.length < 4){ alert('Please choose a password with at least 4 characters.'); return; }
    localStorage.setItem(PASS_KEY, val);
    newPassInput.value = '';
    alert('Password updated. Use it next time you log in.');
  });
})();
