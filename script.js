let reports = [];
let supabaseClient = null;
const $ = id => document.getElementById(id);
const icons = {"Electronics":"🎧","Books & Notes":"📚","Accessories":"⌚","Cards & IDs":"🪪","Clothing":"🧥","Other":"📦"};

function escapeHTML(value){
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function showMessage(message, isError=false){
  const el = $("formMessage");
  el.textContent = message;
  el.style.color = isError ? "#b54735" : "#087f78";
}
function render(){
  const query = $("searchInput").value.trim().toLowerCase();
  const type = $("typeFilter").value;
  const category = $("categoryFilter").value;
  const filtered = reports.filter(item => {
    const haystack = [item.name,item.description,item.location,item.category].join(" ").toLowerCase();
    return (!query || haystack.includes(query)) && (type === "all" || item.type === type) && (category === "all" || item.category === category);
  });
  $("itemsGrid").innerHTML = filtered.map(item => `
    <article class="item-card">
      <div class="item-top"><span class="tag ${item.type === "Found" ? "found" : ""}">${escapeHTML(item.type)}</span><span class="category">${escapeHTML(item.category)}</span></div>
      <div class="item-icon">${icons[item.category] || "📦"}</div>
      <h3>${escapeHTML(item.name)}</h3>
      <p class="item-desc">${escapeHTML(item.description)}</p>
      <div class="item-meta"><span>📍 ${escapeHTML(item.location)}</span><button class="view-link" data-view="${item.id}">View details →</button></div>
    </article>`).join("");
  $("emptyState").classList.toggle("hidden", filtered.length > 0);
  $("totalCount").textContent = reports.length;
  $("lostCount").textContent = reports.filter(x => x.type === "Lost").length;
  $("foundCount").textContent = reports.filter(x => x.type === "Found").length;
}
async function loadReports(){
  if (!supabaseClient) return;
  $("connectionStatus").textContent = "Connecting to Supabase…";
  const { data, error } = await supabaseClient.from("item_reports").select("*").order("created_at", {ascending:false});
  if (error){
    $("connectionStatus").textContent = "Database connection issue — check setup instructions.";
    console.error("Supabase load error:", error.message);
    showMessage("Could not load reports. Check Supabase setup and SQL policies.", true);
    return;
  }
  reports = data.map(row => ({id:row.id,type:row.type,category:row.category,name:row.name,description:row.description,location:row.location,date:row.item_date,reporter:row.reporter_name,contact:row.contact || "",created:row.created_at}));
  $("connectionStatus").textContent = "● Connected to Supabase";
  render();
}
function showDetails(id){
  const item = reports.find(x => String(x.id) === String(id));
  if (!item) return;
  $("modalContent").innerHTML = `<span class="tag ${item.type === "Found" ? "found" : ""}">${escapeHTML(item.type)} item</span><h3 id="modalTitle">${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p><div class="modal-details"><b>Category:</b> ${escapeHTML(item.category)}<br><b>Location:</b> ${escapeHTML(item.location)}<br><b>Date:</b> ${escapeHTML(item.date)}<br><b>Reported by:</b> ${escapeHTML(item.reporter)}${item.contact ? `<br><b>Contact:</b> ${escapeHTML(item.contact)}` : ""}</div><p>Please verify ownership before arranging collection. Meet in a safe, public campus location.</p>`;
  $("detailModal").classList.remove("hidden");
}

$("itemsGrid").addEventListener("click", e => { const btn=e.target.closest("[data-view]"); if(btn) showDetails(btn.dataset.view); });
["searchInput","typeFilter","categoryFilter"].forEach(id => $(id).addEventListener(id === "searchInput" ? "input" : "change", render));

$("itemForm").addEventListener("submit", async e => {
  e.preventDefault();
  if (!supabaseClient){ showMessage("Add your Supabase URL and publishable/anon key in supabase-config.js first.", true); return; }
  const payload = {
    type:$("itemType").value,
    category:$("itemCategory").value,
    name:$("itemName").value.trim(),
    description:$("itemDescription").value.trim(),
    location:$("itemLocation").value.trim(),
    item_date:$("itemDate").value,
    reporter_name:$("reporterName").value.trim(),
    contact:$("reporterContact").value.trim() || null
  };
  if (!payload.name || !payload.description || !payload.location || !payload.item_date || !payload.reporter_name) return;
  const submitButton = e.submitter;
  submitButton.disabled = true;
  submitButton.textContent = "Publishing…";
  const { error } = await supabaseClient.from("item_reports").insert([payload]);
  submitButton.disabled = false;
  submitButton.innerHTML = 'Publish report <span>↗</span>';
  if (error){ console.error("Supabase insert error:", error.message); showMessage("Could not publish report: " + error.message, true); return; }
  e.target.reset();
  $("itemDate").value = new Date().toISOString().slice(0,10);
  showMessage("Report published to Supabase successfully!");
  await loadReports();
  $("browse").scrollIntoView({behavior:"smooth"});
});

$("reportNav").addEventListener("click", () => $("report").scrollIntoView({behavior:"smooth"}));
$("emptyReport").addEventListener("click", () => $("report").scrollIntoView({behavior:"smooth"}));
$("modalClose").addEventListener("click", () => $("detailModal").classList.add("hidden"));
$("modalBackdrop").addEventListener("click", () => $("detailModal").classList.add("hidden"));
document.addEventListener("keydown", e => { if(e.key === "Escape") $("detailModal").classList.add("hidden"); });

async function init(){
  $("itemDate").value = new Date().toISOString().slice(0,10);
  const url = window.SUPABASE_URL;
  const key = window.SUPABASE_ANON_KEY;
  if (!url || !key || url.includes("YOUR_SUPABASE") || key.includes("YOUR_SUPABASE")){
    $("connectionStatus").textContent = "Supabase not configured — follow README.txt";
    $("itemsGrid").innerHTML = "";
    $("emptyState").classList.remove("hidden");
    showMessage("First connect your Supabase project using supabase-config.js and supabase-setup.sql.", true);
    render();
    return;
  }
  try{
    supabaseClient = window.supabase.createClient(url, key);
    await loadReports();
  }catch(err){
    console.error(err);
    $("connectionStatus").textContent = "Could not initialise Supabase. Check config values.";
  }
}
init();
