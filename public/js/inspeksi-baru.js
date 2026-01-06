const supabase = supabase.createClient(
  'SUPABASE_URL',
  'SUPABASE_ANON_KEY'
);

let inspectionId = null;
let findingIndex = 0;

document.getElementById('btnAddFinding').addEventListener('click', addFinding);
document.getElementById('btnSubmit').addEventListener('click', submitInspection);

addFinding(); // auto 1 temuan

function addFinding() {
  findingIndex++;

  const container = document.getElementById('findingsContainer');
  const div = document.createElement('div');

  div.className = 'bg-white p-4 rounded shadow mb-4';
  div.innerHTML = `
    <h3 class="font-semibold mb-2">Temuan #${findingIndex}</h3>

    <textarea class="w-full p-2 border rounded mb-2" placeholder="APA yang ditemukan (WHAT)" data-field="what"></textarea>
    <input class="w-full p-2 border rounded mb-2" placeholder="WHERE (Lokasi spesifik)" data-field="where_location"/>
    <input class="w-full p-2 border rounded mb-2" placeholder="WHEN (Kondisi/waktu)" data-field="when_condition"/>
    <input class="w-full p-2 border rounded mb-2" placeholder="WHO (Pihak/alat terkait)" data-field="who_related"/>
    <textarea class="w-full p-2 border rounded mb-2" placeholder="WHY (Penyebab)" data-field="why_cause"></textarea>
    <textarea class="w-full p-2 border rounded mb-2" placeholder="HOW (Kronologi)" data-field="how_chronology"></textarea>

    <select class="w-full p-2 border rounded mb-2" data-field="tingkat_risiko">
      <option value="">Pilih Tingkat Risiko</option>
      <option>Rendah</option>
      <option>Sedang</option>
      <option>Tinggi</option>
    </select>

    <textarea class="w-full p-2 border rounded mb-2" placeholder="Rekomendasi Perbaikan" data-field="rekomendasi"></textarea>
    <input type="date" class="w-full p-2 border rounded mb-2" data-field="target_selesai"/>
    <input class="w-full p-2 border rounded mb-2" placeholder="Pelaksana" data-field="pelaksana"/>
  `;

  container.appendChild(div);
}

async function submitInspection() {
  const tanggal = document.getElementById('tanggal').value;
  const lokasi = document.getElementById('lokasi').value;
  const area = document.getElementById('area').value;

  const user = (await supabase.auth.getUser()).data.user;

  const { data: inspection, error } = await supabase
    .from('inspections')
    .insert({
      tanggal_inspeksi: tanggal,
      lokasi_tambang: lokasi,
      area_kerja: area,
      inspector_id: user.id,
      status: 'draft'
    })
    .select()
    .single();

  if (error) {
    alert(error.message);
    return;
  }

  inspectionId = inspection.id;

  const findingCards = document.querySelectorAll('#findingsContainer > div');

  for (const card of findingCards) {
    const data = { inspection_id: inspectionId };

    card.querySelectorAll('[data-field]').forEach(el => {
      data[el.dataset.field] = el.value;
    });

    const { error: fe } = await supabase
      .from('inspection_findings')
      .insert(data);

    if (fe) {
      alert(fe.message);
      return;
    }
  }

  alert('Inspeksi berhasil disimpan');
  window.location.href = 'dashboard.html';
}
