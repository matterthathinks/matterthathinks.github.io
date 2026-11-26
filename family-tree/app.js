const STORAGE_DRAFT_KEY = "nayak_family_atlas_draft_v3";
const STORAGE_THEME_KEY = "nayak_family_atlas_theme_v3";
const STORAGE_GH_KEY = "nayak_family_atlas_gh_v3";
const STORAGE_ADMIN_HASH_KEY = "nayak_family_atlas_admin_hash_v3";
const STORAGE_ADMIN_SESSION_KEY = "nayak_family_atlas_admin_unlocked_v3";

const state = {
  data: { places: {}, people: [] },
  perspectiveId: "ashutosh",
  activeView: "tree",
  locMode: "both",
  mapMode: "both",
  isAdmin: false,
  zoom: 1,
  pan: { x: 40, y: 30 },
  mainMap: null,
  mainMapLayer: null,
  pickerMap: null,
  pickerMarker: null,
  editingPersonId: null
};

function formatPlace(placeId) {
  const p = state.data.places?.[placeId];
  if (!p) return "Unspecified Location";
  return `${p.village}, ${p.block}, ${p.district}, ${p.state}`;
}

function slugifyId(text) {
  const base = (text || "item")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "");
  return `${base}_${Math.random().toString(36).slice(2, 6)}`;
}

function getPerson(id) {
  return state.data.people.find((p) => p.id === id) || null;
}

function genderedLabel(gender, maleTerm, femaleTerm, neutralTerm) {
  if (gender === "male") return maleTerm;
  if (gender === "female") return femaleTerm;
  return neutralTerm;
}

function computeRelationLabel(fromId, toId) {
  if (!fromId || !toId) return "";
  if (fromId === toId) return "Self";

  const fromPerson = getPerson(fromId);
  const toPerson = getPerson(toId);
  if (!fromPerson || !toPerson) return "";

  const g = toPerson.gender;

  if ((fromPerson.partners || []).includes(toId)) {
    return genderedLabel(g, "Husband", "Wife", "Spouse");
  }
  if ((fromPerson.parents || []).includes(toId)) {
    return genderedLabel(g, "Father", "Mother", "Parent");
  }
  if ((toPerson.parents || []).includes(fromId)) {
    return genderedLabel(g, "Son", "Daughter", "Child");
  }

  const sharedParents = (fromPerson.parents || []).filter((pid) =>
    (toPerson.parents || []).includes(pid)
  );
  if (sharedParents.length > 0) {
    return genderedLabel(g, "Brother", "Sister", "Sibling");
  }

  // BFS up to 4 hops for blood relatives
  const queue = [{ id: fromId, path: [] }];
  const visited = new Set([fromId]);

  while (queue.length > 0) {
    const curr = queue.shift();
    if (curr.path.length >= 4) continue;
    const person = getPerson(curr.id);
    if (!person) continue;

    for (const parId of person.parents || []) {
      if (!visited.has(parId)) {
        visited.add(parId);
        const nextPath = [...curr.path, "P"];
        if (parId === toId) return describeBloodPath(nextPath, g);
        queue.push({ id: parId, path: nextPath });
      }
    }

    for (const other of state.data.people) {
      if ((other.parents || []).includes(curr.id) && !visited.has(other.id)) {
        visited.add(other.id);
        const nextPath = [...curr.path, "C"];
        if (other.id === toId) return describeBloodPath(nextPath, g);
        queue.push({ id: other.id, path: nextPath });
      }
    }
  }

  // In-laws via target's spouse
  for (const partnerId of toPerson.partners || []) {
    const baseRel = computeRelationLabel(fromId, partnerId);
    if (baseRel === "Brother" || baseRel === "Sister" || baseRel === "Sibling") {
      return genderedLabel(g, "Brother-in-Law", "Sister-in-Law", "Sibling-in-Law");
    }
    if (baseRel === "Son" || baseRel === "Daughter" || baseRel === "Child") {
      return genderedLabel(g, "Son-in-Law", "Daughter-in-Law", "Child-in-Law");
    }
    if (baseRel === "Uncle" || baseRel === "Aunt") {
      return genderedLabel(g, "Uncle", "Aunt", "Aunt / Uncle");
    }
    if (baseRel && baseRel !== "Self" && !baseRel.includes("Relative")) {
      return `${baseRel}'s ${genderedLabel(g, "Husband", "Wife", "Spouse")}`;
    }
  }

  // In-laws via user's own spouse
  for (const myPartnerId of fromPerson.partners || []) {
    const spouseRel = computeRelationLabel(myPartnerId, toId);
    if (spouseRel === "Father" || spouseRel === "Mother" || spouseRel === "Parent") {
      return genderedLabel(g, "Father-in-Law", "Mother-in-Law", "Parent-in-Law");
    }
    if (spouseRel === "Brother" || spouseRel === "Sister" || spouseRel === "Sibling") {
      return genderedLabel(g, "Brother-in-Law", "Sister-in-Law", "Sibling-in-Law");
    }
    if (spouseRel && spouseRel !== "Self" && !spouseRel.includes("Relative")) {
      return `Spouse's ${spouseRel}`;
    }
  }

  return "Extended Relative";
}

function describeBloodPath(path, gender) {
  const key = path.join("-");
  if (key === "P-P") return genderedLabel(gender, "Grandfather", "Grandmother", "Grandparent");
  if (key === "C-C") return genderedLabel(gender, "Grandson", "Granddaughter", "Grandchild");
  if (key === "P-P-P") {
    return genderedLabel(gender, "Great-Grandfather", "Great-Grandmother", "Great-Grandparent");
  }
  if (key === "C-C-C") {
    return genderedLabel(gender, "Great-Grandson", "Great-Granddaughter", "Great-Grandchild");
  }
  if (key === "P-P-C") return genderedLabel(gender, "Uncle", "Aunt", "Aunt / Uncle");
  if (key === "P-C-C") return genderedLabel(gender, "Nephew", "Niece", "Niece / Nephew");
  if (key === "P-P-C-C") return "Cousin";
  return "Extended Relative";
}

/* ---------------- ADMIN AUTH ---------------- */
async function hashPassword(text) {
  const enc = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function initAdminState() {
  const unlocked = sessionStorage.getItem(STORAGE_ADMIN_SESSION_KEY) === "true";
  setAdminMode(unlocked);
}

function setAdminMode(enabled) {
  state.isAdmin = enabled;
  document.body.classList.toggle("is-admin", enabled);
  const btn = document.getElementById("adminToggleBtn");
  if (enabled) {
    btn.textContent = "Admin Active (Lock)";
    btn.classList.add("admin-active-pill");
  } else {
    btn.textContent = "Admin Lock";
    btn.classList.remove("admin-active-pill");
  }
}

/* ---------------- INITIALIZATION ---------------- */
async function initApp() {
  initTheme();
  initAdminState();
  bindEvents();

  const savedDraft = localStorage.getItem(STORAGE_DRAFT_KEY);
  if (savedDraft) {
    try {
      state.data = JSON.parse(savedDraft);
    } catch {
      await loadDefaultData();
    }
  } else {
    await loadDefaultData();
  }

  if (!getPerson(state.perspectiveId) && state.data.people.length > 0) {
    state.perspectiveId = state.data.people[0].id;
  }

  renderAll();
}

async function loadDefaultData() {
  try {
    const res = await fetch("data.json", { cache: "no-store" });
    state.data = await res.json();
  } catch {
    state.data = { places: {}, people: [] };
  }
}

function persistDraft() {
  localStorage.setItem(STORAGE_DRAFT_KEY, JSON.stringify(state.data));
}

function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeButton(savedTheme);
}

function updateThemeButton(theme) {
  const icon = document.getElementById("themeIcon");
  if (icon) icon.textContent = theme === "dark" ? "Light" : "Dark";
}

function renderAll() {
  populatePerspectiveSelect();
  updateSummaryHeader();
  renderTree();
  renderDirectoryTable();
  renderClusters();
  renderMapSidebar();
  if (state.activeView === "map") {
    ensureMainMap();
    renderMapMarkers();
  }
}

function populatePerspectiveSelect() {
  const sel = document.getElementById("perspectiveSelect");
  sel.innerHTML = "";
  state.data.people.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.name;
    if (p.id === state.perspectiveId) opt.selected = true;
    sel.appendChild(opt);
  });
}

function updateSummaryHeader() {
  const peopleCount = state.data.people.length;
  const placeCount = Object.keys(state.data.places || {}).length;
  document.getElementById("datasetSummary").textContent =
    `${peopleCount} family members across ${placeCount} standardized villages`;
}

/* ---------------- LINEAGE TREE (WITH UNION MIDPOINT ROUTING) ---------------- */
function renderTree() {
  const stage = document.getElementById("treeStage");
  const nodesLayer = document.getElementById("treeNodes");
  const edgesSvg = document.getElementById("treeEdges");

  nodesLayer.innerHTML = "";
  edgesSvg.innerHTML = "";

  const people = state.data.people;
  if (!people.length) return;

  const gens = [...new Set(people.map((p) => Number(p.generation ?? 0)))].sort(
    (a, b) => a - b
  );

  const cardW = 215;
  const cardH = 98;
  const gapX = 36;
  const gapY = 148;
  const positions = new Map();

  let maxRowWidth = 640;

  gens.forEach((gen, rowIdx) => {
    const rowPeople = people.filter((p) => Number(p.generation ?? 0) === gen);
    const rowWidth = rowPeople.length * cardW + Math.max(0, rowPeople.length - 1) * gapX;
    if (rowWidth > maxRowWidth) maxRowWidth = rowWidth;

    const startX = 60;
    const y = 50 + rowIdx * gapY;

    rowPeople.forEach((person, colIdx) => {
      const x = startX + colIdx * (cardW + gapX);
      positions.set(person.id, {
        x,
        y,
        cx: x + cardW / 2,
        cy: y + cardH / 2,
        topY: y,
        bottomY: y + cardH
      });

      const el = document.createElement("div");
      el.className = "person-node";
      if (person.id === state.perspectiveId) el.classList.add("is-perspective");
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;

      const rel = computeRelationLabel(state.perspectiveId, person.id);
      const originLabel = formatPlace(person.originPlaceId);
      const currentLabel = formatPlace(person.currentPlaceId);
      const gTag =
        person.gender === "male"
          ? `<span class="gender-pill gender-male">M</span>`
          : person.gender === "female"
          ? `<span class="gender-pill gender-female">F</span>`
          : "";

      el.innerHTML = `
        <div class="person-node-header">
          <p class="person-name">${escapeHtml(person.name)}</p>
          ${gTag}
        </div>
        <div class="person-kin">${escapeHtml(rel)}</div>
        <div class="person-places">
          <span title="Origin: ${escapeHtml(originLabel)}">Origin: ${escapeHtml(originLabel)}</span>
          <span title="Current: ${escapeHtml(currentLabel)}">Base: ${escapeHtml(currentLabel)}</span>
        </div>
      `;
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        openPersonDrawer(person.id);
      });
      nodesLayer.appendChild(el);
    });
  });

  const totalW = maxRowWidth + 140;
  const totalH = gens.length * gapY + 140;
  stage.style.width = `${totalW}px`;
  stage.style.height = `${totalH}px`;
  edgesSvg.setAttribute("viewBox", `0 0 ${totalW} ${totalH}`);

  // 1. Draw Marriage Union Lines & Record Union Midpoints
  const unionAnchors = new Map();
  const drawnPairs = new Set();

  people.forEach((person) => {
    (person.partners || []).forEach((partnerId) => {
      const pairKey = [person.id, partnerId].sort().join("::");
      if (drawnPairs.has(pairKey)) return;
      drawnPairs.add(pairKey);

      const a = positions.get(person.id);
      const b = positions.get(partnerId);
      if (!a || !b) return;

      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", a.cx);
      line.setAttribute("y1", a.cy);
      line.setAttribute("x2", b.cx);
      line.setAttribute("y2", b.cy);
      line.setAttribute("stroke", "var(--union-line)");
      line.setAttribute("stroke-width", "3");
      line.setAttribute("stroke-dasharray", "6,4");
      edgesSvg.appendChild(line);

      // Union midpoint anchor + small hub dot
      const midX = (a.cx + b.cx) / 2;
      const midY = (a.cy + b.cy) / 2;
      unionAnchors.set(pairKey, { x: midX, y: midY });

      const hub = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      hub.setAttribute("cx", midX);
      hub.setAttribute("cy", midY);
      hub.setAttribute("r", "4");
      hub.setAttribute("fill", "var(--union-line)");
      edgesSvg.appendChild(hub);
    });
  });

  // 2. Group Children by Parent Set so Siblings Share One Clean Union Stem
  const familyGroups = new Map();
  people.forEach((child) => {
    const validParents = (child.parents || []).filter((pid) => positions.has(pid)).sort();
    if (!validParents.length) return;
    const groupKey = validParents.join("::");
    if (!familyGroups.has(groupKey)) {
      familyGroups.set(groupKey, { parentIds: validParents, children: [] });
    }
    familyGroups.get(groupKey).children.push(child);
  });

  familyGroups.forEach(({ parentIds, children }, groupKey) => {
    let originX = 0;
    let originY = 0;

    if (parentIds.length >= 2 && unionAnchors.has(groupKey)) {
      const anchor = unionAnchors.get(groupKey);
      originX = anchor.x;
      originY = anchor.y;
    } else if (parentIds.length >= 2) {
      const p1 = positions.get(parentIds[0]);
      const p2 = positions.get(parentIds[1]);
      originX = (p1.cx + p2.cx) / 2;
      originY = Math.max(p1.bottomY, p2.bottomY);
    } else {
      const p1 = positions.get(parentIds[0]);
      originX = p1.cx;
      originY = p1.bottomY;
    }

    const childCenters = children.map((c) => positions.get(c.id));
    const minChildTop = Math.min(...childCenters.map((c) => c.topY));
    const busY = originY + (minChildTop - originY) * 0.52;

    // Vertical stem down from marriage midpoint to sibling bus bar
    drawSvgPath(edgesSvg, `M ${originX} ${originY} L ${originX} ${busY}`);

    // Horizontal sibling bus bar
    const minX = Math.min(originX, ...childCenters.map((c) => c.cx));
    const maxX = Math.max(originX, ...childCenters.map((c) => c.cx));
    if (maxX > minX) {
      drawSvgPath(edgesSvg, `M ${minX} ${busY} L ${maxX} ${busY}`);
    }

    // Short vertical drop from bus bar to each child card
    childCenters.forEach((cPos) => {
      drawSvgPath(edgesSvg, `M ${cPos.cx} ${busY} L ${cPos.cx} ${cPos.topY}`);
    });
  });

  applyTreeTransform();
}

function drawSvgPath(svg, d) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "var(--parent-line)");
  path.setAttribute("stroke-width", "1.8");
  svg.appendChild(path);
}

function applyTreeTransform() {
  const stage = document.getElementById("treeStage");
  stage.style.transform = `translate(${state.pan.x}px, ${state.pan.y}px) scale(${state.zoom})`;
  document.getElementById("zoomReadout").textContent = `${Math.round(state.zoom * 100)}%`;
}

/* ---------------- DIRECTORY TABLE ---------------- */
function renderDirectoryTable() {
  const tbody = document.getElementById("directoryTableBody");
  const filterSel = document.getElementById("dirVillageFilter");
  const searchQuery = (document.getElementById("dirSearchInput").value || "").toLowerCase().trim();

  const currentFilter = filterSel.value || "all";
  filterSel.innerHTML = `<option value="all">All Villages</option>`;
  Object.entries(state.data.places || {}).forEach(([id, p]) => {
    const opt = new Option(`${p.village}, ${p.block}`, id);
    if (id === currentFilter) opt.selected = true;
    filterSel.appendChild(opt);
  });

  const activeVillage = filterSel.value;
  tbody.innerHTML = "";

  const filtered = state.data.people.filter((p) => {
    const matchesVillage =
      activeVillage === "all" ||
      p.originPlaceId === activeVillage ||
      p.currentPlaceId === activeVillage;
    if (!matchesVillage) return false;

    if (!searchQuery) return true;
    const rel = computeRelationLabel(state.perspectiveId, p.id).toLowerCase();
    const orig = formatPlace(p.originPlaceId).toLowerCase();
    const curr = formatPlace(p.currentPlaceId).toLowerCase();
    return (
      p.name.toLowerCase().includes(searchQuery) ||
      rel.includes(searchQuery) ||
      orig.includes(searchQuery) ||
      curr.includes(searchQuery)
    );
  });

  document.getElementById("dirCountLabel").textContent =
    `Showing ${filtered.length} of ${state.data.people.length} members`;

  filtered.forEach((p) => {
    const tr = document.createElement("tr");
    const rel = computeRelationLabel(state.perspectiveId, p.id);
    const genderLabel = p.gender === "male" ? "Male" : p.gender === "female" ? "Female" : "—";
    const spouseNames = (p.partners || [])
      .map((id) => getPerson(id)?.name)
      .filter(Boolean)
      .join(", ");
    const parentNames = (p.parents || [])
      .map((id) => getPerson(id)?.name)
      .filter(Boolean)
      .join(" & ");
    const linksSummary = [
      spouseNames ? `Spouse: ${spouseNames}` : "",
      parentNames ? `Parents: ${parentNames}` : ""
    ]
      .filter(Boolean)
      .join(" | ");

    tr.innerHTML = `
      <td><strong>${escapeHtml(p.name)}</strong></td>
      <td>${genderLabel}</td>
      <td><span class="tag">${escapeHtml(rel)}</span></td>
      <td>Gen ${p.generation}</td>
      <td>${escapeHtml(formatPlace(p.originPlaceId))}</td>
      <td>${escapeHtml(formatPlace(p.currentPlaceId))}</td>
      <td>${escapeHtml(linksSummary || "—")}</td>
    `;
    tr.addEventListener("click", () => openPersonDrawer(p.id));
    tbody.appendChild(tr);
  });
}

/* ---------------- VILLAGE CLUSTERS ---------------- */
function getPeopleForPlace(placeId, mode) {
  const matches = [];
  state.data.people.forEach((p) => {
    const isOrigin = p.originPlaceId === placeId;
    const isCurrent = p.currentPlaceId === placeId;

    if (mode === "origin" && isOrigin) {
      matches.push({ person: p, roleTag: "Origin" });
    } else if (mode === "current" && isCurrent) {
      matches.push({ person: p, roleTag: "Current" });
    } else if (mode === "both" && (isOrigin || isCurrent)) {
      const roleTag =
        isOrigin && isCurrent ? "Origin & Current" : isCurrent ? "Current Base" : "Origin Root";
      matches.push({ person: p, roleTag });
    }
  });
  return matches;
}

function renderClusters() {
  const grid = document.getElementById("clustersGrid");
  grid.innerHTML = "";

  const entries = Object.entries(state.data.places || {});
  entries.forEach(([placeId, place]) => {
    const members = getPeopleForPlace(placeId, state.locMode);
    const card = document.createElement("article");
    card.className = "cluster-card";

    const listHtml = members.length
      ? members
          .map(({ person, roleTag }) => {
            const rel = computeRelationLabel(state.perspectiveId, person.id);
            return `
              <div class="cluster-member" data-open-person="${person.id}">
                <div>
                  <strong>${escapeHtml(person.name)}</strong>
                  <div class="village-item-sub">${escapeHtml(rel)}</div>
                </div>
                <span class="tag">${escapeHtml(roleTag)}</span>
              </div>
            `;
          })
          .join("")
      : `<p class="hint-text">No members matched for this filter.</p>`;

    card.innerHTML = `
      <h3 class="cluster-title">${escapeHtml(place.village)}</h3>
      <p class="cluster-meta">${escapeHtml(`${place.block}, ${place.district}, ${place.state}`)} &middot; ${members.length} linked</p>
      ${listHtml}
    `;

    card.querySelectorAll("[data-open-person]").forEach((row) => {
      row.addEventListener("click", () => openPersonDrawer(row.dataset.openPerson));
    });

    grid.appendChild(card);
  });
}

/* ---------------- LEAFLET MAP & VILLAGE PICKER ---------------- */
function ensureMainMap() {
  if (state.mainMap) {
    state.mainMap.invalidateSize();
    return;
  }
  state.mainMap = L.map("familyMap").setView([21.62, 84.34], 10);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }).addTo(state.mainMap);
  state.mainMapLayer = L.layerGroup().addTo(state.mainMap);
}

function renderMapMarkers() {
  if (!state.mainMapLayer) return;
  state.mainMapLayer.clearLayers();

  const bounds = [];
  Object.entries(state.data.places || {}).forEach(([placeId, place]) => {
    if (typeof place.lat !== "number" || typeof place.lng !== "number") return;
    const members = getPeopleForPlace(placeId, state.mapMode);
    bounds.push([place.lat, place.lng]);

    const names = members.map((m) => `${m.person.name} (${m.roleTag})`).join("<br/>") || "No members";
    const marker = L.circleMarker([place.lat, place.lng], {
      radius: 9,
      color: "#ffffff",
      weight: 2,
      fillColor: "#38bdf8",
      fillOpacity: 0.9
    }).bindPopup(
      `<strong>${escapeHtml(formatPlace(placeId))}</strong><br/><br/>${names}`
    );
    marker.addTo(state.mainMapLayer);
  });

  if (bounds.length > 0) {
    state.mainMap.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
  }
}

function renderMapSidebar() {
  const list = document.getElementById("villageList");
  const badge = document.getElementById("villageCountBadge");
  const entries = Object.entries(state.data.places || {});
  badge.textContent = String(entries.length);
  list.innerHTML = "";

  entries.forEach(([placeId, place]) => {
    const count = getPeopleForPlace(placeId, state.mapMode).length;
    const item = document.createElement("div");
    item.className = "village-item";
    item.innerHTML = `
      <div class="village-item-name">${escapeHtml(place.village)} (${count})</div>
      <div class="village-item-sub">${escapeHtml(`${place.block}, ${place.district}, ${place.state}`)}</div>
    `;
    item.addEventListener("click", () => {
      ensureMainMap();
      renderMapMarkers();
      if (typeof place.lat === "number" && typeof place.lng === "number") {
        state.mainMap.setView([place.lat, place.lng], 13);
      }
    });
    list.appendChild(item);
  });
}

function initPickerMap() {
  if (state.pickerMap) {
    setTimeout(() => state.pickerMap.invalidateSize(), 80);
    return;
  }
  state.pickerMap = L.map("pickerMap").setView([21.65, 84.35], 10);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 19
  }).addTo(state.pickerMap);

  state.pickerMap.on("click", (e) => {
    setPickerCoords(e.latlng.lat.toFixed(5), e.latlng.lng.toFixed(5));
  });
}

function setPickerCoords(lat, lng) {
  document.getElementById("placeLat").value = lat;
  document.getElementById("placeLng").value = lng;
  const numLat = Number(lat);
  const numLng = Number(lng);
  if (!Number.isNaN(numLat) && !Number.isNaN(numLng) && state.pickerMap) {
    if (state.pickerMarker) {
      state.pickerMarker.setLatLng([numLat, numLng]);
    } else {
      state.pickerMarker = L.marker([numLat, numLng]).addTo(state.pickerMap);
    }
    state.pickerMap.setView([numLat, numLng], 13);
  }
}

function parseGoogleMapsCoords(raw) {
  // 1. !3dLAT!4dLNG format inside Google Maps place URLs
  const dMatch = raw.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  if (dMatch) return [dMatch[1], dMatch[2]];

  // 2. @LAT,LNG viewport format
  const atMatch = raw.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (atMatch) return [atMatch[1], atMatch[2]];

  // 3. ?q=LAT,LNG or &ll=LAT,LNG
  const qMatch = raw.match(/[?&](?:q|ll|query)=(-?\d+\.\d+)(?:%2C|,)(-?\d+\.\d+)/i);
  if (qMatch) return [qMatch[1], qMatch[2]];

  // 4. Plain "21.741, 84.362"
  const pairMatch = raw.match(/^\s*(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)\s*$/);
  if (pairMatch) return [pairMatch[1], pairMatch[2]];

  return null;
}

/* ---------------- DRAWER & MODALS ---------------- */
function openPersonDrawer(personId) {
  const person = getPerson(personId);
  if (!person) return;

  const drawer = document.getElementById("personDrawer");
  const content = document.getElementById("personDrawerContent");

  const parents = (person.parents || []).map(getPerson).filter(Boolean);
  const partners = (person.partners || []).map(getPerson).filter(Boolean);
  const children = state.data.people.filter((p) => (p.parents || []).includes(personId));

  const renderChips = (arr, emptyText) =>
    arr.length
      ? arr
          .map(
            (m) =>
              `<button type="button" class="link-chip" data-drawer-person="${m.id}">${escapeHtml(m.name)}</button>`
          )
          .join("")
      : `<span class="hint-text">${emptyText}</span>`;

  const editButtonHtml = state.isAdmin
    ? `<button type="button" class="btn btn-secondary" id="editPersonTriggerBtn">Edit Member Details</button>`
    : "";

  const genderLabel =
    person.gender === "male" ? "Male" : person.gender === "female" ? "Female" : "Unspecified";

  content.innerHTML = `
    <div class="drawer-top">
      <div>
        <h2 class="drawer-title">${escapeHtml(person.name)}</h2>
        <div class="person-kin">${escapeHtml(computeRelationLabel(state.perspectiveId, person.id))} &middot; ${genderLabel} &middot; Gen ${person.generation}</div>
      </div>
      <button type="button" class="btn btn-ghost" id="closeDrawerBtn">&times;</button>
    </div>

    <div class="drawer-section">
      <h3>Locations</h3>
      <div><strong>Origin:</strong> ${escapeHtml(formatPlace(person.originPlaceId))}</div>
      <div><strong>Current Base:</strong> ${escapeHtml(formatPlace(person.currentPlaceId))}</div>
    </div>

    <div class="drawer-section">
      <h3>Spouse / Partner</h3>
      ${renderChips(partners, "None recorded")}
    </div>

    <div class="drawer-section">
      <h3>Parents</h3>
      ${renderChips(parents, "None recorded")}
    </div>

    <div class="drawer-section">
      <h3>Children</h3>
      ${renderChips(children, "None recorded")}
    </div>

    ${editButtonHtml}
  `;

  content.querySelectorAll("[data-drawer-person]").forEach((btn) => {
    btn.addEventListener("click", () => openPersonDrawer(btn.dataset.drawerPerson));
  });
  document.getElementById("closeDrawerBtn").addEventListener("click", closePersonDrawer);

  const editBtn = document.getElementById("editPersonTriggerBtn");
  if (editBtn) {
    editBtn.addEventListener("click", () => {
      closePersonDrawer();
      openPersonModal(person);
    });
  }

  drawer.classList.add("open");
}

function closePersonDrawer() {
  document.getElementById("personDrawer").classList.remove("open");
}

function openPersonModal(existingPerson = null) {
  if (!state.isAdmin) return;
  state.editingPersonId = existingPerson ? existingPerson.id : null;
  document.getElementById("personModalTitle").textContent = existingPerson
    ? "Edit Family Member"
    : "Add Family Member";
  document.getElementById("editPersonId").value = existingPerson ? existingPerson.id : "";
  document.getElementById("personName").value = existingPerson ? existingPerson.name : "";
  document.getElementById("personGender").value = existingPerson?.gender || "male";
  document.getElementById("personGen").value = existingPerson ? String(existingPerson.generation ?? 0) : "0";
  document.getElementById("deletePersonBtn").style.display = existingPerson ? "inline-flex" : "none";

  const placeEntries = Object.entries(state.data.places || {});
  const originSel = document.getElementById("personOriginPlace");
  const currentSel = document.getElementById("personCurrentPlace");
  originSel.innerHTML = "";
  currentSel.innerHTML = "";

  placeEntries.forEach(([id, p]) => {
    const label = `${p.village}, ${p.block}, ${p.district}, ${p.state}`;
    const o1 = new Option(label, id);
    const o2 = new Option(label, id);
    if (existingPerson?.originPlaceId === id) o1.selected = true;
    if (existingPerson?.currentPlaceId === id) o2.selected = true;
    originSel.appendChild(o1);
    currentSel.appendChild(o2);
  });

  const parentSel = document.getElementById("personParents");
  const partnerSel = document.getElementById("personPartners");
  parentSel.innerHTML = "";
  partnerSel.innerHTML = "";

  state.data.people.forEach((p) => {
    if (existingPerson && p.id === existingPerson.id) return;
    const pOpt = new Option(p.name, p.id);
    const spOpt = new Option(p.name, p.id);
    if (existingPerson?.parents?.includes(p.id)) pOpt.selected = true;
    if (existingPerson?.partners?.includes(p.id)) spOpt.selected = true;
    parentSel.appendChild(pOpt);
    partnerSel.appendChild(spOpt);
  });

  openModal("personModal");
}

function openModal(id) {
  document.getElementById(id).classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

/* ---------------- INK-SAVER PRINT REPORT ---------------- */
function buildPrintReport() {
  const container = document.getElementById("printReport");
  const incDir = document.getElementById("optPrintDirectory").checked;
  const incGen = document.getElementById("optPrintGenerations").checked;
  const incVil = document.getElementById("optPrintVillages").checked;

  let html = `<h1>Family Lineage &amp; Village Directory</h1>`;

  if (incDir) {
    const rows = state.data.people
      .map(
        (p) => `
        <tr>
          <td>${escapeHtml(p.name)}</td>
          <td>${p.gender === "male" ? "Male" : p.gender === "female" ? "Female" : "—"}</td>
          <td>Gen ${p.generation}</td>
          <td>${escapeHtml(formatPlace(p.originPlaceId))}</td>
          <td>${escapeHtml(formatPlace(p.currentPlaceId))}</td>
        </tr>`
      )
      .join("");
    html += `
      <div class="print-block">
        <h2>Full Family Directory</h2>
        <table class="print-table">
          <thead><tr><th>Name</th><th>Gender</th><th>Tier</th><th>Origin Village</th><th>Current Village</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  if (incGen) {
    const gens = [...new Set(state.data.people.map((p) => Number(p.generation ?? 0)))].sort(
      (a, b) => a - b
    );
    const genRows = gens
      .map((g) => {
        const names = state.data.people
          .filter((p) => Number(p.generation ?? 0) === g)
          .map((p) => p.name)
          .join(", ");
        return `<tr><td>Generation ${g}</td><td>${escapeHtml(names)}</td></tr>`;
      })
      .join("");
    html += `
      <div class="print-block">
        <h2>Generation-Wise Roster</h2>
        <table class="print-table">
          <thead><tr><th>Generation</th><th>Members</th></tr></thead>
          <tbody>${genRows}</tbody>
        </table>
      </div>`;
  }

  if (incVil) {
    const vilRows = Object.entries(state.data.places || {})
      .map(([placeId]) => {
        const members = getPeopleForPlace(placeId, "both")
          .map((m) => `${m.person.name} [${m.roleTag}]`)
          .join(", ");
        return `<tr><td>${escapeHtml(formatPlace(placeId))}</td><td>${escapeHtml(members || "None")}</td></tr>`;
      })
      .join("");
    html += `
      <div class="print-block">
        <h2>Village-Wise Roster (Origin &amp; Current)</h2>
        <table class="print-table">
          <thead><tr><th>Standardized Village</th><th>Linked Family Members</th></tr></thead>
          <tbody>${vilRows}</tbody>
        </table>
      </div>`;
  }

  container.innerHTML = html;
}

/* ---------------- GITHUB DIRECT SYNC ---------------- */
function loadGithubConfig() {
  try {
    const cfg = JSON.parse(localStorage.getItem(STORAGE_GH_KEY) || "{}");
    if (cfg.owner) document.getElementById("ghOwner").value = cfg.owner;
    if (cfg.repo) document.getElementById("ghRepo").value = cfg.repo;
    if (cfg.branch) document.getElementById("ghBranch").value = cfg.branch;
    if (cfg.path) document.getElementById("ghPath").value = cfg.path;
    if (cfg.token) document.getElementById("ghToken").value = cfg.token;
  } catch {
    // ignore
  }
}

async function pushDataToGithub() {
  if (!state.isAdmin) return;
  const statusEl = document.getElementById("ghStatus");
  const owner = document.getElementById("ghOwner").value.trim();
  const repo = document.getElementById("ghRepo").value.trim();
  const branch = document.getElementById("ghBranch").value.trim() || "main";
  const path = document.getElementById("ghPath").value.trim() || "family-tree/data.json";
  const token = document.getElementById("ghToken").value.trim();

  if (!owner || !repo || !token) {
    statusEl.textContent = "Please fill owner, repository, and token.";
    return;
  }

  localStorage.setItem(
    STORAGE_GH_KEY,
    JSON.stringify({ owner, repo, branch, path, token })
  );

  statusEl.textContent = "Checking current file SHA on GitHub...";
  const apiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${encodeURIComponent(branch)}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json"
  };

  try {
    let sha = undefined;
    const getRes = await fetch(apiUrl, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    }

    const prettyJson = JSON.stringify(state.data, null, 2) + "\n";
    const base64Content = btoa(unescape(encodeURIComponent(prettyJson)));

    statusEl.textContent = "Committing updated data.json...";
    const putRes = await fetch(
      `https://api.github.com/repos/${owner}/${repo}/contents/${path}`,
      {
        method: "PUT",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({
          message: "Update family lineage and village records via Family Atlas",
          content: base64Content,
          branch,
          ...(sha ? { sha } : {})
        })
      }
    );

    if (!putRes.ok) {
      const errData = await putRes.json().catch(() => ({}));
      throw new Error(errData.message || `GitHub API error ${putRes.status}`);
    }

    statusEl.textContent = "Committed directly to GitHub! GitHub Pages will reflect shortly.";
  } catch (err) {
    statusEl.textContent = `Sync failed: ${err.message}`;
  }
}

function downloadJsonFile() {
  const blob = new Blob([JSON.stringify(state.data, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data.json";
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------------- EVENT BINDINGS ---------------- */
function bindEvents() {
  document.getElementById("perspectiveSelect").addEventListener("change", (e) => {
    state.perspectiveId = e.target.value;
    renderTree();
    renderDirectoryTable();
    renderClusters();
  });

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeView = btn.dataset.view;

      document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
      document.getElementById(`view-${state.activeView}`).classList.add("active");

      if (state.activeView === "map") {
        ensureMainMap();
        renderMapMarkers();
      }
    });
  });

  document.getElementById("dirSearchInput").addEventListener("input", renderDirectoryTable);
  document.getElementById("dirVillageFilter").addEventListener("change", renderDirectoryTable);

  document.querySelectorAll("[data-loc-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-loc-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.locMode = btn.dataset.locMode;
      renderClusters();
    });
  });

  document.querySelectorAll("[data-map-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-map-mode]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.mapMode = btn.dataset.mapMode;
      renderMapSidebar();
      renderMapMarkers();
    });
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    const curr = document.documentElement.getAttribute("data-theme");
    const next = curr === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_THEME_KEY, next);
    updateThemeButton(next);
  });

  // Admin Lock / Unlock
  document.getElementById("adminToggleBtn").addEventListener("click", () => {
    if (state.isAdmin) {
      sessionStorage.removeItem(STORAGE_ADMIN_SESSION_KEY);
      setAdminMode(false);
      closePersonDrawer();
      return;
    }
    const existingHash = localStorage.getItem(STORAGE_ADMIN_HASH_KEY);
    document.getElementById("adminStatusMsg").textContent = "";
    document.getElementById("adminPasswordInput").value = "";
    if (!existingHash) {
      document.getElementById("adminModalDesc").textContent =
        "Set your Admin Password on this browser to lock editing features from public visitors.";
      document.getElementById("adminPassLabel").textContent = "Create Admin Password";
      document.getElementById("adminSubmitBtn").textContent = "Set & Unlock";
    } else {
      document.getElementById("adminModalDesc").textContent =
        "Enter your Admin Password to unlock member/village editing and GitHub sync.";
      document.getElementById("adminPassLabel").textContent = "Admin Password";
      document.getElementById("adminSubmitBtn").textContent = "Unlock";
    }
    openModal("adminModal");
  });

  document.getElementById("adminLoginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const pwd = document.getElementById("adminPasswordInput").value;
    if (!pwd) return;
    const hashed = await hashPassword(pwd);
    const savedHash = localStorage.getItem(STORAGE_ADMIN_HASH_KEY);

    if (!savedHash) {
      localStorage.setItem(STORAGE_ADMIN_HASH_KEY, hashed);
      sessionStorage.setItem(STORAGE_ADMIN_SESSION_KEY, "true");
      setAdminMode(true);
      closeModal("adminModal");
      return;
    }

    if (hashed === savedHash) {
      sessionStorage.setItem(STORAGE_ADMIN_SESSION_KEY, "true");
      setAdminMode(true);
      closeModal("adminModal");
    } else {
      document.getElementById("adminStatusMsg").textContent = "Incorrect password.";
    }
  });

  // Tree Pan & Zoom
  const viewport = document.getElementById("treeViewport");
  let dragging = false;
  let startX = 0;
  let startY = 0;

  viewport.addEventListener("mousedown", (e) => {
    if (e.target.closest(".person-node")) return;
    dragging = true;
    startX = e.clientX - state.pan.x;
    startY = e.clientY - state.pan.y;
  });

  window.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    state.pan.x = e.clientX - startX;
    state.pan.y = e.clientY - startY;
    applyTreeTransform();
  });

  window.addEventListener("mouseup", () => {
    dragging = false;
  });

  document.getElementById("zoomInBtn").addEventListener("click", () => {
    state.zoom = Math.min(2, Number((state.zoom + 0.15).toFixed(2)));
    applyTreeTransform();
  });
  document.getElementById("zoomOutBtn").addEventListener("click", () => {
    state.zoom = Math.max(0.45, Number((state.zoom - 0.15).toFixed(2)));
    applyTreeTransform();
  });
  document.getElementById("zoomResetBtn").addEventListener("click", () => {
    state.zoom = 1;
    state.pan = { x: 40, y: 30 };
    applyTreeTransform();
  });

  // Person Modal
  document.getElementById("addPersonBtn").addEventListener("click", () => openPersonModal(null));
  document.getElementById("personForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.isAdmin) return;
    const name = document.getElementById("personName").value.trim();
    if (!name) return;

    const gender = document.getElementById("personGender").value;
    const generation = Number(document.getElementById("personGen").value);
    const originPlaceId = document.getElementById("personOriginPlace").value;
    const currentPlaceId = document.getElementById("personCurrentPlace").value;
    const parents = [...document.getElementById("personParents").selectedOptions].map((o) => o.value);
    const partners = [...document.getElementById("personPartners").selectedOptions].map((o) => o.value);

    if (state.editingPersonId) {
      const target = getPerson(state.editingPersonId);
      if (target) {
        target.name = name;
        target.gender = gender;
        target.generation = generation;
        target.originPlaceId = originPlaceId;
        target.currentPlaceId = currentPlaceId;
        target.parents = parents;
        target.partners = partners;
      }
    } else {
      state.data.people.push({
        id: slugifyId(name),
        name,
        gender,
        generation,
        originPlaceId,
        currentPlaceId,
        parents,
        partners
      });
    }

    persistDraft();
    renderAll();
    closeModal("personModal");
  });

  document.getElementById("deletePersonBtn").addEventListener("click", () => {
    if (!state.isAdmin || !state.editingPersonId) return;
    state.data.people = state.data.people.filter((p) => p.id !== state.editingPersonId);
    state.data.people.forEach((p) => {
      p.parents = (p.parents || []).filter((id) => id !== state.editingPersonId);
      p.partners = (p.partners || []).filter((id) => id !== state.editingPersonId);
    });
    persistDraft();
    renderAll();
    closeModal("personModal");
  });

  // Place Modal + Fixed Search + Google Maps Parser
  document.getElementById("addPlaceBtn").addEventListener("click", () => {
    if (!state.isAdmin) return;
    openModal("placeModal");
    initPickerMap();
  });

  document.getElementById("placeSearchBtn").addEventListener("click", async () => {
    const q = document.getElementById("placeSearchInput").value.trim();
    const resBox = document.getElementById("placeSearchResults");
    if (!q) return;
    resBox.innerHTML = `<span class="hint-text">Searching OpenStreetMap...</span>`;
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&countrycodes=in&limit=5&q=${encodeURIComponent(q)}`;
      const resp = await fetch(url, {
        headers: { "Accept-Language": "en" }
      });
      if (!resp.ok) throw new Error("Search HTTP error");
      const hits = await resp.json();
      resBox.innerHTML = "";
      if (!hits.length) {
        resBox.innerHTML = `<span class="hint-text">No exact match on OpenStreetMap (many small Indian villages aren't indexed by name). Click the map below or paste Google Maps coordinates instead.</span>`;
        return;
      }
      hits.forEach((h) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-hit";
        btn.textContent = h.display_name;
        btn.addEventListener("click", () => {
          const addr = h.address || {};
          document.getElementById("placeVillage").value =
            addr.village || addr.hamlet || addr.town || addr.suburb || h.display_name.split(",")[0].trim();
          document.getElementById("placeBlock").value =
            addr.county || addr.subdistrict || "";
          document.getElementById("placeDistrict").value =
            (addr.state_district || addr.city || "").replace(/\s+District$/i, "");
          document.getElementById("placeState").value = addr.state || "Odisha";
          setPickerCoords(Number(h.lat).toFixed(5), Number(h.lon).toFixed(5));
        });
        resBox.appendChild(btn);
      });
    } catch {
      resBox.innerHTML = `<span class="hint-text">Internet search blocked or offline. Click directly on the map below or paste Lat, Lng from Google Maps.</span>`;
    }
  });

  document.getElementById("parseCoordsBtn").addEventListener("click", () => {
    const raw = document.getElementById("gmapsUrlInput").value.trim();
    const hintEl = document.getElementById("coordParseHint");
    if (raw.includes("goo.gl") || raw.includes("maps.app")) {
      hintEl.textContent =
        "Short Google Maps links hide coordinates until expanded. Open that link in a browser tab first, then copy the full URL from the address bar.";
      return;
    }
    const coords = parseGoogleMapsCoords(raw);
    if (coords) {
      setPickerCoords(coords[0], coords[1]);
      hintEl.textContent = `Extracted coordinates: ${coords[0]}, ${coords[1]}`;
    } else {
      hintEl.textContent =
        "Could not find coordinates in that text. Try pasting a full Google Maps URL or plain '21.741, 84.362'.";
    }
  });

  document.getElementById("placeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!state.isAdmin) return;
    const village = document.getElementById("placeVillage").value.trim();
    const block = document.getElementById("placeBlock").value.trim();
    const district = document.getElementById("placeDistrict").value.trim();
    const placeState = document.getElementById("placeState").value.trim();
    const lat = Number(document.getElementById("placeLat").value);
    const lng = Number(document.getElementById("placeLng").value);

    if (!village || !block || !district || !placeState || Number.isNaN(lat) || Number.isNaN(lng)) {
      return;
    }

    const key = slugifyId(`${village}_${block}`);
    state.data.places[key] = { village, block, district, state: placeState, lat, lng };
    persistDraft();
    renderAll();
    closeModal("placeModal");
  });

  // Print Modal
  document.getElementById("printModalBtn").addEventListener("click", () => openModal("printModal"));
  document.getElementById("executePrintBtn").addEventListener("click", () => {
    buildPrintReport();
    closeModal("printModal");
    window.print();
  });

  // GitHub Modal
  document.getElementById("githubModalBtn").addEventListener("click", () => {
    if (!state.isAdmin) return;
    loadGithubConfig();
    openModal("githubModal");
  });
  document.getElementById("pushGithubBtn").addEventListener("click", pushDataToGithub);
  document.getElementById("downloadJsonBtn").addEventListener("click", downloadJsonFile);

  // Close Modals
  document.querySelectorAll(".close-modal").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", initApp);
