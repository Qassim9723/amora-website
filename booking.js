/* ===========================================================
   THE AMORA — booking modal
   Opens a shared modal from any "data-book" trigger, then hands
   the enquiry to the guest's own WhatsApp or email app, pre-filled
   and addressed to the property. No server required.
   =========================================================== */
(function(){
  const WHATSAPP_PRIMARY = '94766889097';   // +94 76 688 9097
  const WHATSAPP_SECONDARY = '94777237140'; // +94 77 723 7140
  const EMAIL = 'theamorarest@gmail.com';

  const overlay = document.getElementById('bookingModal');
  if(!overlay) return;
  const form = overlay.querySelector('#bookingForm');
  const serviceField = overlay.querySelector('#bk_service');
  const titleEl = overlay.querySelector('#bookingModalTitle');
  const closeBtn = overlay.querySelector('.modal-close');
  let lastFocused = null;

  function openModal(serviceLabel){
    lastFocused = document.activeElement;
    if(serviceLabel){
      serviceField.value = serviceLabel;
      titleEl.textContent = 'Enquire \u2013 ' + serviceLabel;
    } else {
      titleEl.textContent = 'Send an enquiry';
    }
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    setTimeout(()=> overlay.querySelector('#bk_name').focus(), 250);
  }
  function closeModal(){
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if(lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('[data-book]').forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      e.preventDefault();
      openModal(btn.getAttribute('data-book') || '');
    });
  });
  closeBtn && closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e)=>{ if(e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal(); });

  function buildMessage(){
    const get = id => (overlay.querySelector('#'+id) || {}).value || '';
    const lines = [
      'Hello The Amora! I would like to enquire:',
      '\u2022 Service: ' + (get('bk_service') || 'General enquiry'),
      '\u2022 Name: ' + get('bk_name'),
      '\u2022 Phone/WhatsApp: ' + get('bk_phone'),
      get('bk_email') ? '\u2022 Email: ' + get('bk_email') : null,
      '\u2022 Check-in / Date: ' + get('bk_date1'),
      get('bk_date2') ? '\u2022 Check-out: ' + get('bk_date2') : null,
      '\u2022 Guests: ' + get('bk_guests'),
      get('bk_notes') ? '\u2022 Notes: ' + get('bk_notes') : null,
    ].filter(Boolean);
    return lines.join('\n');
  }

  function validate(){
    const name = overlay.querySelector('#bk_name');
    const phone = overlay.querySelector('#bk_phone');
    const date1 = overlay.querySelector('#bk_date1');
    let ok = true;
    [name, phone, date1].forEach(f=>{
      if(!f.value.trim()){ f.style.borderColor = '#FF7A50'; ok = false; }
      else f.style.borderColor = '';
    });
    return ok;
  }

  function showToast(msg){
    let toast = document.querySelector('.toast');
    if(!toast){
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.innerHTML = '<i class="bx bx-check-circle"></i><span></span>';
      document.body.appendChild(toast);
    }
    toast.querySelector('span').textContent = msg;
    toast.classList.add('is-open');
    setTimeout(()=> toast.classList.remove('is-open'), 3200);
  }

  overlay.querySelector('#bk_whatsapp').addEventListener('click', (e)=>{
    e.preventDefault();
    if(!validate()) return;
    const msg = encodeURIComponent(buildMessage());
    window.open('https://wa.me/' + WHATSAPP_PRIMARY + '?text=' + msg, '_blank');
    showToast('Opening WhatsApp\u2026');
  });

  overlay.querySelector('#bk_email').addEventListener('click', (e)=>{
    e.preventDefault();
    if(!validate()) return;
    const subject = encodeURIComponent('Enquiry: ' + (serviceField.value || 'The Amora'));
    const body = encodeURIComponent(buildMessage());
    window.location.href = 'mailto:' + EMAIL + '?subject=' + subject + '&body=' + body;
    showToast('Opening your email app\u2026');
  });

  window.AmoraBooking = { open: openModal, close: closeModal, WHATSAPP_PRIMARY, WHATSAPP_SECONDARY, EMAIL };
})();
