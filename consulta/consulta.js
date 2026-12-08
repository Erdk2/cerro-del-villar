'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const node = (tag, text) => {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    return element;
  };
  const norm = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  let indexPromise, revision = 0, matches = [], page = 0, tableVersion = 0, tableRows = [], tableHeader = [], rowLimit = 8;
  function loadIndex() {
    if (!indexPromise) indexPromise = (async () => {
      if ('DecompressionStream' in window) {
        try {
          const file = await fetch('/consulta/indice.json.gz');
          if (file.ok) return await new Response(file.body.pipeThrough(new DecompressionStream('gzip'))).json();
        } catch { /* Use the plain JSON on browsers or servers with different gzip handling. */ }
      }
      const response = await fetch('/consulta/indice.json');
      if (!response.ok) throw Error('Índice');
      return response.json();
    })().then(data => data.map(([kind,title,url,detail,image,keys]) => ({
      kind,title,url,detail,image,heading:norm(title),body:norm([title,detail,keys,kind].join(' ')),
      ref:norm(url.split('#')[1] || '').replace(/^gal /,'')
    }))).catch(error => { indexPromise = null; throw error; });
    return indexPromise;
  }
  function showPage() {
    const first = page * 5;
    $('coincidencias').replaceChildren();
    const visible = matches.slice(first,first+5);
    $('coincidencias').classList.toggle('galeria', visible.length > 0 && visible.every(item => item.image));
    for (const item of visible) {
      const link = node('a');
      link.className = 'ficha-busqueda';
      link.href = item.url;
      if (item.image) {
        const img = node('img');
        img.src = item.image; img.alt = ''; img.loading = 'lazy';
        img.addEventListener('error', () => img.remove(), {once:true});
        link.append(img);
      }
      const copy = node('span');
      copy.append(node('small',item.kind),node('strong',item.title));
      if (item.detail) {
        const detail = node('span',item.detail);
        detail.className = 'detalle'; copy.append(detail);
      }
      link.append(copy);
      if (item.kind === 'Tablas') link.addEventListener('click',event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault(); openTable(item);
      });
      $('coincidencias').append(link);
    }
    $('estado').textContent = matches.length ? (first+1)+'–'+Math.min(matches.length,first+5)+' de '+matches.length.toLocaleString('es-ES')+' resultados' : 'Sin coincidencias. Prueba otra palabra o cambia el filtro.';
    $('previo').hidden = page === 0;
    $('siguiente').hidden = first+5 >= matches.length;
  }
  async function search() {
    const current = ++revision;
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    $('palabras').value = q;
    $('tipo').value = params.get('tipo') || '';
    const kind = $('tipo').value;
    const illustrated = params.get('imagen') === '1';
    $('con-imagen').checked = illustrated;
    const active = Boolean(q.trim() || kind || illustrated);
    $('explorar').hidden = active; $('conocer-cerro').hidden = active; $('hallados').hidden = !active;
    if (!active) return;
    $('estado').textContent = 'Buscando…';
    $('coincidencias').replaceChildren(); $('previo').hidden = $('siguiente').hidden = true;
    try {
      const index = await loadIndex();
      if (revision !== current) return;
      const phrase = norm(q);
      const tokens = phrase.split(' ').filter(Boolean);
      const ranked = [];
      for (const item of index) {
        if ((kind && item.kind !== kind) || (illustrated && !item.image)) continue;
        if (!tokens.every(t => item.body.includes(t) || item.ref.includes(t))) continue;
        let score = (item.kind==='Investigación'?5:0) + (item.image?3:0);
        if (phrase) {
          if (item.ref===phrase || item.heading===phrase) score += 300;
          if (item.heading.includes(phrase)) score += 60;
          if (item.body.includes(phrase)) score += 18;
          for (const t of tokens) if (item.heading.split(' ').includes(t)) score+=12;
        }
        ranked.push([score,item]);
      }
      ranked.sort((a,b)=>b[0]-a[0]);
      matches = ranked.map(entry=>entry[1]);
      page = Math.max(0,Math.min(Math.floor((matches.length-1)/5),Number.parseInt(params.get('pagina')||'1',10)-1 || 0));
      showPage();
    } catch { if (current===revision) $('estado').textContent = 'No se ha podido cargar la búsqueda. Pulsa Buscar para reintentar.'; }
  }
  function navigate(query,kind,p=0,illustrated=$('con-imagen').checked) {
    const url=new URL(location.href);
    for (const key of ['q','tipo','pagina']) url.searchParams.delete(key);
    if (query.trim()) url.searchParams.set('q',query.trim());
    if (kind) url.searchParams.set('tipo',kind);
    if (illustrated) url.searchParams.set('imagen','1'); else url.searchParams.delete('imagen');
    if (p) url.searchParams.set('pagina',String(p+1));
    url.hash='';
    if (url.href!==location.href) history.pushState(null,'',url);
    search();
  }
  function parseCSV(text) {
    text=text.replace(/^\uFEFF/,'');
    const first=text.split(/\r?\n/,1)[0];
    const delimiter=first.includes(',')?',':first.includes(';')?';':'\t';
    const rows=[]; let row=[],cell='',quoted=false;
    for (let i=0;i<text.length;i++) {
      const c=text[i];
      if (c==='"') {
        if (quoted && text[i+1]==='"') {cell+='"';i++;}
        else quoted=!quoted;
      } else if (!quoted && c===delimiter) {row.push(cell);cell='';}
      else if (!quoted && (c==='\n'||c==='\r')) {
        if (c==='\r'&&text[i+1]==='\n') i++;
        row.push(cell); if (row.some(Boolean)) rows.push(row);
        row=[];cell='';
      } else cell+=c;
    }
    if (cell || row.length) {row.push(cell);rows.push(row);}
    return rows;
  }
  function renderRows() {
    const words=norm($('fila').value).split(' ').filter(Boolean);
    const found=tableRows.filter(row=>words.every(word=>row.key.includes(word)));
    $('conteo').textContent=found.length.toLocaleString('es-ES')+(found.length===1?' fila':' filas');
    $('filas').replaceChildren(); $('mas-filas').hidden=found.length<=rowLimit;
    for (const {values} of found.slice(0,rowLimit)) {
      const section=node('details'), fields=node('dl');
      section.append(node('summary',values.filter(Boolean).slice(0,2).join(' · ')));
      values.forEach((v,i)=>{if(v) fields.append(node('dt',tableHeader[i]),node('dd',v));});
      section.append(fields); $('filas').append(section);
    }
  }
  async function openTable(item) {
    const current=++tableVersion;
    $('titulo-tabla').textContent=item.title;
    $('descargar').href=item.url; $('conteo').textContent='Cargando filas…';
    $('fila').value='';$('fila').disabled=true;rowLimit=8;tableRows=[];
    $('mas-filas').hidden=true;$('filas').replaceChildren();$('tabla').showModal();
    try {
      const response=await fetch(item.url);
      if (!response.ok) throw Error('Tabla');
      const rows=parseCSV(await response.text());
      if (current!==tableVersion || !$('tabla').open) return;
      tableHeader=rows.shift()||[]; tableRows=rows.map(values=>({values,key:norm(values.join(' '))}));
      $('fila').disabled=false;renderRows();
    } catch {if(current===tableVersion) $('conteo').textContent='No se ha podido leer la tabla.';}
  }
  $('busqueda').addEventListener('submit',e=>{e.preventDefault();navigate($('palabras').value,$('hallados').hidden?'':$('tipo').value);});
  for(const link of $('explorar').querySelectorAll('[data-grupo]')) link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
    e.preventDefault();navigate('',link.dataset.grupo);
  });
  $('tipo').addEventListener('change',()=>navigate($('palabras').value,$('tipo').value));
  $('con-imagen').addEventListener('change',()=>navigate($('palabras').value,$('tipo').value));
  $('limpiar').addEventListener('click',()=>{navigate('','',0,false);$('palabras').focus();});
  for(const [id,direction] of [['previo',-1],['siguiente',1]]) $(id).addEventListener('click',()=>{
    navigate($('palabras').value,$('tipo').value,page+direction);$('hallados').scrollIntoView({block:'start'});
  });
  $('cerrar').addEventListener('click',()=>$('tabla').close());
  $('fila').addEventListener('input',()=>{rowLimit=8;renderRows();});
  $('mas-filas').addEventListener('click',()=>{rowLimit+=8;renderRows();});
  addEventListener('popstate',search);search();
})();
