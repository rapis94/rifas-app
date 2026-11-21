(() => {
  const config = window.rifappConfig;
  const status = document.getElementById('rifa-status');
  const content = document.getElementById('rifa-content');
  const numbers = document.getElementById('numeros');
  const form = document.getElementById('compra-form');
  const selected = new Set();
  let page = 1, totalPages = 1, search = '';
  if (!config.id) { status.textContent = 'La venta de números estará disponible próximamente.'; return; }
  content.hidden = false;
  const bar = document.getElementById('barra-compra');
  const raffle = document.getElementById('rifa');
  const updateBar = () => { bar.hidden = raffle.getBoundingClientRect().top > window.innerHeight; };
  window.addEventListener('scroll', updateBar, { passive: true });
  window.addEventListener('resize', updateBar);
  updateBar();
  async function post(endpoint, body) {
    const response = await fetch(`${config.api}/public/data/${endpoint}`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});
    const data = await response.json();
    if (!response.ok || data.success === false || data.exito === false) throw new Error(data.mensaje || data.message || 'No se pudo completar la operación.');
    return data;
  }
  function updateSelection() {
    document.getElementById('seleccion').textContent = selected.size ? `Seleccionados: ${[...selected].join(', ')}` : 'Todavía no seleccionaste números.';
    document.getElementById('total').textContent = `Total: $${selected.size * config.precio}`;
  }
  async function load() {
    status.textContent = 'Cargando números…';
    try {
      const data = await post('cargar-numeros', {id:config.id, page, search});
      numbers.replaceChildren(); totalPages = Math.max(1, Number(data.totalPages) || 1);
      for (const item of data.data || []) {
        const button = document.createElement('button'); button.type = 'button';
        const number = Number(item.numero), available = item.estado === 'disponible';
        button.disabled = !available; button.className = selected.has(number) ? 'number selected' : 'number';
        button.textContent = `${item.numero} · ${available ? 'Disponible' : 'Ocupado'}`;
        button.addEventListener('click', () => { selected.has(number) ? selected.delete(number) : selected.add(number); button.classList.toggle('selected', selected.has(number)); updateSelection(); });
        numbers.append(button);
      }
      status.textContent = numbers.children.length ? '' : 'No se encontraron números.';
      document.getElementById('pagina').textContent = `Página ${page} de ${totalPages}`;
      document.getElementById('anterior').disabled = page <= 1;
      document.getElementById('siguiente').disabled = page >= totalPages;
    } catch (error) { status.textContent = `No se pudieron cargar los números: ${error.message}`; }
    updateSelection();
  }
  document.getElementById('rifa-search').addEventListener('submit', event => { event.preventDefault(); search = document.getElementById('buscar-numero').value.trim(); page = 1; load(); });
  document.getElementById('anterior').addEventListener('click', () => { if(page > 1) { page--; load(); } });
  document.getElementById('siguiente').addEventListener('click', () => { if(page < totalPages) { page++; load(); } });
  document.getElementById('comprar').addEventListener('click', () => { if (!selected.size) { status.textContent = 'Seleccioná al menos un número.'; return; } status.textContent = ''; form.hidden = false; form.scrollIntoView({behavior:'smooth'}); });
  const paymentStatus = document.getElementById('pago-estado');
  const retry = document.getElementById('reintentar-pago');
  const online = document.getElementById('pago-online');
  const saleActions = document.getElementById('acciones-venta');
  const helpButton = document.getElementById('ayuda-venta');
  let registeredSale = null;
  function showHelp(openWhatsapp = false) {
    if (registeredSale) paymentStatus.textContent = `Tu venta Nº ${registeredSale} se guardó correctamente. Podés comunicarte con los organizadores para coordinar el pago.`;
    saleActions.hidden = false;
    if (openWhatsapp && config.whatsapp) {
      const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(registeredSale ? `Hola, registré la compra ${registeredSale} y necesito ayuda para pagar.` : 'Hola, necesito ayuda para verificar mi compra de la rifa.')}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
  helpButton.hidden = !config.whatsapp;
  helpButton.textContent = 'Contactar por WhatsApp';
  helpButton.addEventListener('click', () => showHelp(true));
  online.disabled = !config.mercadopago;
  if (!config.mercadopago) online.title = 'Pago online aún no disponible';
  async function payOnline() {
    retry.disabled = true;
    paymentStatus.textContent = 'Preparando el pago…';
    try {
      const response = await fetch('php/pagarOnline.php', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({idVenta:registeredSale})});
      const data = await response.json();
      if (!response.ok || !data.init_point) throw new Error(data.mensaje || 'No se pudo iniciar el pago.');
      window.location.href = data.init_point;
    } catch (error) {
      paymentStatus.textContent = `No pudimos iniciar el pago. Tu venta Nº ${registeredSale} se guardó correctamente. Podés reintentar o comunicarte con los organizadores para coordinar el pago.`;
      retry.hidden = false; retry.disabled = false; saleActions.hidden = false;
    }
  }
  retry.addEventListener('click', payOnline);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!selected.size || registeredSale) return;
    const method = event.submitter?.value;
    if (!['manual', 'online'].includes(method) || (method === 'online' && !config.mercadopago)) return;
    const buttons = [...form.querySelectorAll('button[type=submit]')];
    buttons.forEach(button => { button.disabled = true; });
    const fields = new FormData(form);
    try {
      const response = await fetch('php/comprar.php', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({numeros:[...selected], datos:{Nombre:`${fields.get('nombre').trim()} ${fields.get('apellido').trim()}`, tel1:fields.get('tel1').trim(), tel2:fields.get('tel2').trim(), mensaje:fields.get('mensaje').trim()}})});
      const result = await response.json();
      if (!response.ok || !result.idVenta) throw new Error(result.mensaje || 'No se pudo registrar la compra.');
      registeredSale = result.idVenta;
      try { sessionStorage.setItem('melanie_venta_pendiente', String(registeredSale)); } catch (_) {} 
      selected.clear(); updateSelection();
      buttons.forEach(button => { button.hidden = true; });
      document.getElementById('comprar').disabled = true;
      if (method === 'online') {
        await payOnline();
      } else {
        showHelp();
      }
      await load();
    } catch (error) {
      paymentStatus.textContent = 'No pudimos confirmar si se guardó la venta. Antes de volver a intentar, contactá a los organizadores para evitar duplicarla.';
      saleActions.hidden = false;
      await load();
    }
  });
  const returnStatus = new URLSearchParams(location.search).get('pago');
  let pendingSale = null;
  try { pendingSale = sessionStorage.getItem('melanie_venta_pendiente'); } catch (_) {}
  if (returnStatus && pendingSale && /^\d+$/.test(pendingSale)) {
    registeredSale = pendingSale;
    form.hidden = false;
    form.querySelectorAll('button[type=submit]').forEach(button => { button.hidden = true; });
    document.getElementById('comprar').disabled = true;
    saleActions.hidden = true;
    if (returnStatus === 'failure') {
      paymentStatus.textContent = `El pago falló o no se completó. Tu venta Nº ${registeredSale} se guardó correctamente. Podés reintentar o comunicarte con los organizadores para coordinar el pago.`;
      retry.hidden = false;
      saleActions.hidden = false;
    } else {
      paymentStatus.textContent = returnStatus === 'success'
        ? `Volviste de Mercado Pago. La confirmación del pago de la compra ${registeredSale} está pendiente de verificación.`
        : `El pago de la compra ${registeredSale} está pendiente de confirmación.`;
      if (returnStatus === 'pending') saleActions.hidden = false;
    }
    load().then(() => { form.scrollIntoView({behavior:'smooth', block:'center'}); });
  } else {
    load().then(() => {
      if (returnStatus === 'failure') { form.hidden = false; form.querySelectorAll('button[type=submit]').forEach(button => { button.hidden = true; }); paymentStatus.textContent = 'El pago no se completó. Tu venta ya fue registrada; contactá a los organizadores para coordinar el pago.'; saleActions.hidden = false; helpButton.hidden = !config.whatsapp; }
      else if (returnStatus === 'success' || returnStatus === 'pending') status.textContent = 'El estado del pago está pendiente de confirmación.';
    });
  }
})();
