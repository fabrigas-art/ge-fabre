async function fetchClients(){
  const res = await fetch('/api/clients');
  if(!res.ok) return [];
  return await res.json();
}

function createRow(client){
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${client.ID ?? ''}</td>
    <td>${escapeHtml(client.Names ?? '')}</td>
    <td>${escapeHtml(client.Sex ?? '')}</td>
    <td>${escapeHtml(client.Address ?? '')}</td>
    <td>${escapeHtml(client.Phone ?? '')}</td>
    <td>${escapeHtml(client.Email ?? '')}</td>
    <td>
      <button class="action-btn edit" data-id="${client.ID}">Edit</button>
      <button class="action-btn del" data-id="${client.ID}">Delete</button>
    </td>
  `;
  return tr;
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

async function loadTable(){
  const tbody = document.querySelector('#clientsTable tbody');
  tbody.innerHTML = '<tr><td colspan="7" style="opacity:0.8">Loading…</td></tr>';
  const clients = await fetchClients();
  if(!clients || clients.length===0){
    tbody.innerHTML = '<tr><td colspan="7" style="opacity:0.8">No clients yet</td></tr>';
    return;
  }
  tbody.innerHTML = '';
  clients.forEach(c => tbody.appendChild(createRow(c)));
}

async function postClient(data){
  const res = await fetch('/api/clients', {
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)
  });
  return res;
}

function bindForm(){
  const form = document.getElementById('clientForm');
  form.addEventListener('submit', async (e) =>{
    e.preventDefault();
    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());
    const res = await postClient(payload);
    if(res.ok){
      form.reset();
      await loadTable();
    } else {
      let text = 'Failed to save client';
      try{ text = await res.text(); }catch(e){}
      alert(text);
      console.error('POST /api/clients failed', res.status, text);
    }
  });

  document.getElementById('refreshBtn').addEventListener('click', loadTable);

  document.querySelector('#clientsTable tbody').addEventListener('click', async (e)=>{
    const btn = e.target.closest('button');
    if(!btn) return;
    const id = btn.dataset.id;
    if(btn.classList.contains('del')){
      if(!confirm('Delete this client?')) return;
      const res = await fetch(`/api/clients/${id}`, { method: 'DELETE' });
      if(res.ok) loadTable(); else alert('Delete failed');
    }
    // Edit could be implemented to fill form; left simple for now
  });
}

window.addEventListener('DOMContentLoaded', async () =>{
  bindForm();
  await loadTable();
});
