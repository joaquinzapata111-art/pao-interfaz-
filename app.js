const USERS_DB = {
  admin: {
    username: "admin",
    password: "Admin2026!",
    name: "Administrador Sistema",
    role: "admin",
    roleLabel: "Administrador",
    initials: "AD"
  },
  jefe_bodega: {
    username: "jefe_bodega",
    password: "Jefe2026!",
    name: "Jefe de Bodega",
    role: "jefe_bodega",
    roleLabel: "Jefe de Bodega",
    initials: "JB"
  },
  encargado_bodega: {
    username: "encargado_bodega",
    password: "Bodega2026!",
    name: "Encargado de Bodega",
    role: "encargado_bodega",
    roleLabel: "Encargado de Bodega",
    initials: "EB"
  }
};

const INITIAL_STATE = {
  productos: [
    { codigo: "PRD-001", descripcion: "Taladro Percutor Industrial 850W", categoria: "Ferretería", ubicacion: "PAS-A-01", detalleUbicacion: "Pasillo A, Estantería 1, Nivel 2", stock: 24 },
    { codigo: "PRD-002", descripcion: "Cable Eléctrico Libre Halógeno 2.5mm (100m)", categoria: "Eléctrico", ubicacion: "PAS-B-04", detalleUbicacion: "Pasillo B, Rack Pesado 4, Nivel 1", stock: 15 },
    { codigo: "PRD-003", descripcion: "Caja Cartón Corrugado Doble Onda 60x40x40", categoria: "Embalaje", ubicacion: "ZON-C-02", detalleUbicacion: "Zona C, Pallet 2, Sector Embalaje", stock: 120 },
    { codigo: "PRD-004", descripcion: "Guantes Seguridad Nitrilo (Pack 12)", categoria: "Insumos", ubicacion: "PAS-A-03", detalleUbicacion: "Pasillo A, Estantería 3, Nivel 3", stock: 8 }
  ],
  movimientos: [
    { fecha: "2026-12-10 09:15", label: "Ingreso a Bodega", code: "INGRESO", codigo: "PRD-001", producto: "Taladro Percutor Industrial 850W", cantidad: 10, documento: "GD-4410", destino: "Proveedor FerreMax SpA" },
    { fecha: "2026-12-10 14:30", label: "Despacho Sala de Ventas", code: "SALA", codigo: "PRD-003", producto: "Caja Cartón Corrugado Doble Onda 60x40x40", cantidad: 30, documento: "INT-102", destino: "Sala de Ventas Talca Centro" },
    { fecha: "2026-12-11 10:05", label: "Despacho a Domicilio", code: "DOMICILIO", codigo: "PRD-002", producto: "Cable Eléctrico Libre Halógeno 2.5mm (100m)", cantidad: 3, documento: "BOL-9981", destino: "Cliente Particular: Roberto Gómez" },
    { fecha: "2026-12-11 16:20", label: "Despacho a Empresas", code: "EMPRESA", codigo: "PRD-001", producto: "Taladro Percutor Industrial 850W", cantidad: 4, documento: "GD-4425", destino: "Sucursal Curicó — Constructora Maule" }
  ],
  incidencias: [
    { fecha: "2026-12-09 11:40", label: "Merma por Transporte", code: "MERMA_TRANS", codigo: "PRD-001", producto: "Taladro Percutor Industrial 850W", cantidad: 2, impacto: "-2 unid. (Devuelto a proveedor)", motivo: "Carcasa fracturada durante traslado" },
    { fecha: "2026-12-11 08:50", label: "Producto Dañado en Bodega", code: "MERMA_BOD", codigo: "PRD-004", producto: "Guantes Seguridad Nitrilo (Pack 12)", cantidad: 1, impacto: "-1 unid. (Baja por deterioro)", motivo: "Humedad detectada en empaque inferior" }
  ],
  transportes: [
    { rut: "76.450.120-8", nombre: "Transportes Ruta Sur Ltda.", patente: "LHKJ-44 / +56 9 7123 4567" },
    { rut: "77.890.310-2", nombre: "Logística Express Maule SpA", patente: "PRST-89 / +56 9 8234 5678" }
  ],
  proveedores: [
    { rut: "96.780.110-5", nombre: "FerreMax Industrial S.A.", rubro: "Herramientas • ventas@ferremax.cl" },
    { rut: "76.321.987-K", nombre: "ElectroConductores Chile Ltda.", rubro: "Material Eléctrico • contacto@electrocond.cl" }
  ],
  personalBodega: [
    { rut: "18.654.321-9", nombre: "Patricio Valenzuela Díaz", cargo: "Operador Recepción y Despacho — Turno AM" },
    { rut: "20.112.445-3", nombre: "Camila Herrera Fuentes", cargo: "Control de Inventario y Picking — Turno PM" }
  ],
  personalExterno: [
    { rut: "17.998.112-6", nombre: "Jorge Luis Contreras", cargo: "Chofer Autorizado — Sucursal Curicó" }
  ],
  lastBackup: "11/12/2026 23:00"
};

let appState = loadState();
let currentUser = null;

function loadState() {
  const saved = localStorage.getItem("sgbi_pao_2026_state_v5");
  return saved ? JSON.parse(saved) : structuredClone(INITIAL_STATE);
}

function saveState() {
  localStorage.setItem("sgbi_pao_2026_state_v5", JSON.stringify(appState));
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

function getNowFormatted() {
  const d = new Date();
  return d.toLocaleDateString("es-CL") + " " + d.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" });
}

document.querySelectorAll(".chip-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("login-username").value = btn.dataset.user;
    document.getElementById("login-password").value = btn.dataset.pass;
  });
});

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const userInput = document.getElementById("login-username").value.trim();
  const passInput = document.getElementById("login-password").value;
  const errorBox = document.getElementById("login-error");

  const foundUser = USERS_DB[userInput];
  if (!foundUser || foundUser.password !== passInput) {
    errorBox.textContent = "Credenciales inválidas. Verifique usuario y contraseña.";
    errorBox.classList.remove("hidden");
    return;
  }

  errorBox.classList.add("hidden");
  currentUser = foundUser;
  initAppForUser(foundUser);
});

document.getElementById("logout-btn").addEventListener("click", () => {
  currentUser = null;
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  document.getElementById("login-form").reset();
});

function initAppForUser(user) {
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");

  document.getElementById("user-display-name").textContent = user.name;
  document.getElementById("user-role-badge").textContent = user.roleLabel;
  document.getElementById("user-avatar").textContent = user.initials;

  document.querySelectorAll(".nav-item").forEach(item => {
    const allowed = item.dataset.roles.split(",");
    item.classList.toggle("hidden", !allowed.includes(user.role));
  });

  document.querySelectorAll("[data-restrict-roles]").forEach(el => {
    const allowed = el.dataset.restrictRoles.split(",");
    el.classList.toggle("hidden", !allowed.includes(user.role));
  });

  const isEncargado = user.role === "encargado_bodega";
  document.getElementById("card-stats-rf16").classList.toggle("hidden", isEncargado);
  document.getElementById("productos-layout").classList.toggle("single-col", isEncargado);
  document.getElementById("actores-tabs-bar").classList.toggle("hidden", isEncargado);

  if (isEncargado) {
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    document.getElementById("tab-transporte").classList.add("active");
  }

  switchView("view-dashboard");
  renderAll();
  showToast(`Bienvenido, ${user.name}`);
}

function switchView(viewId) {
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));

  const targetSec = document.getElementById(viewId);
  const targetNav = document.querySelector(`.nav-item[data-view="${viewId}"]`);
  if (targetSec) targetSec.classList.add("active");
  if (targetNav) targetNav.classList.add("active");
}

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

document.getElementById("sidebar-toggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("collapsed");
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-theme") === "dark";
  html.setAttribute("data-theme", isDark ? "light" : "dark");
  document.getElementById("theme-label").textContent = isDark ? "Modo Oscuro" : "Modo Claro";
});

document.getElementById("form-producto").addEventListener("submit", (e) => {
  e.preventDefault();
  const codigo = document.getElementById("prod-codigo").value.trim().toUpperCase();
  const descripcion = document.getElementById("prod-desc").value.trim();
  const categoria = document.getElementById("prod-categoria").value;
  const ubicacion = document.getElementById("prod-ubicacion").value.trim().toUpperCase();
  const detalleUbicacion = document.getElementById("prod-detalle-ubic").value.trim();
  const stock = parseInt(document.getElementById("prod-stock").value, 10);

  if (!codigo || !descripcion || !ubicacion || !detalleUbicacion || isNaN(stock) || stock < 0) {
    showToast("Complete todos los campos obligatorios.");
    return;
  }

  const idx = appState.productos.findIndex(p => p.codigo === codigo);
  if (idx >= 0) {
    appState.productos[idx] = { codigo, descripcion, categoria, ubicacion, detalleUbicacion, stock };
    showToast(`Producto ${codigo} actualizado.`);
  } else {
    appState.productos.push({ codigo, descripcion, categoria, ubicacion, detalleUbicacion, stock });
    showToast(`Producto ${codigo} registrado.`);
  }

  saveState();
  e.target.reset();
  renderAll();
});

document.getElementById("search-productos").addEventListener("input", renderProductos);

document.getElementById("form-movimiento").addEventListener("submit", (e) => {
  e.preventDefault();
  const [label, code] = document.getElementById("mov-tipo").value.split("|");
  const codigo = document.getElementById("mov-producto").value;
  const cantidad = parseInt(document.getElementById("mov-cantidad").value, 10);
  const documento = document.getElementById("mov-documento").value.trim();
  const destino = document.getElementById("mov-destino").value.trim();

  const prod = appState.productos.find(p => p.codigo === codigo);
  if (!prod || isNaN(cantidad) || cantidad <= 0 || !documento || !destino) {
    showToast("Verifique los datos ingresados.");
    return;
  }

  const esIngreso = code === "INGRESO";
  if (!esIngreso && prod.stock < cantidad) {
    showToast(`Stock insuficiente para ${prod.codigo}. Disponible: ${prod.stock} unid.`);
    return;
  }

  prod.stock += esIngreso ? cantidad : -cantidad;
  appState.movimientos.unshift({
    fecha: getNowFormatted(),
    label,
    code,
    codigo: prod.codigo,
    producto: prod.descripcion,
    cantidad,
    documento,
    destino
  });

  saveState();
  e.target.reset();
  renderAll();
  showToast(`${label} registrado.`);
});

document.getElementById("filter-mov-tipo").addEventListener("change", renderMovimientos);

document.getElementById("form-incidencia").addEventListener("submit", (e) => {
  e.preventDefault();
  const [label, code] = document.getElementById("inc-tipo").value.split("|");
  const codigo = document.getElementById("inc-producto").value;
  const cantidad = parseInt(document.getElementById("inc-cantidad").value, 10);
  const motivo = document.getElementById("inc-motivo").value.trim();

  const prod = appState.productos.find(p => p.codigo === codigo);
  if (!prod || isNaN(cantidad) || cantidad <= 0 || !motivo) {
    showToast("Complete todos los datos del registro.");
    return;
  }

  let impacto = "";
  if (code === "DEV_CLI") {
    prod.stock += cantidad;
    impacto = `+${cantidad} unid. (Reingreso cliente)`;
  } else if (code === "CAMBIO_CLI") {
    if (prod.stock < cantidad) {
      showToast(`Stock insuficiente para cambio. Disponible: ${prod.stock}`);
      return;
    }
    prod.stock -= cantidad;
    impacto = `-${cantidad} unid. (Sustitución cliente)`;
  } else {
    if (prod.stock < cantidad) {
      showToast(`Stock insuficiente para registrar baja. Disponible: ${prod.stock}`);
      return;
    }
    prod.stock -= cantidad;
    impacto = `-${cantidad} unid. (Baja / Devolución)`;
  }

  appState.incidencias.unshift({
    fecha: getNowFormatted(),
    label,
    code,
    codigo: prod.codigo,
    producto: prod.descripcion,
    cantidad,
    impacto,
    motivo
  });

  saveState();
  e.target.reset();
  renderAll();
  showToast(`${label} registrado.`);
});

function bindActorForm(formId, listKey, fields, labelSuccess) {
  document.getElementById(formId).addEventListener("submit", (e) => {
    e.preventDefault();
    const record = {};
    for (const [prop, inputId] of Object.entries(fields)) {
      const val = document.getElementById(inputId).value.trim();
      if (!val) {
        showToast("Todos los campos son obligatorios.");
        return;
      }
      record[prop] = val;
    }
    appState[listKey].push(record);
    saveState();
    e.target.reset();
    renderAll();
    showToast(labelSuccess);
  });
}

bindActorForm("form-transporte", "transportes", { rut: "trans-rut", nombre: "trans-nombre", patente: "trans-patente" }, "Empresa de transporte registrada.");
bindActorForm("form-proveedor", "proveedores", { rut: "prov-rut", nombre: "prov-nombre", rubro: "prov-rubro" }, "Proveedor registrado.");
bindActorForm("form-personal-bodega", "personalBodega", { rut: "pb-rut", nombre: "pb-nombre", cargo: "pb-cargo" }, "Personal de bodega registrado.");
bindActorForm("form-personal-externo", "personalExterno", { rut: "pe-rut", nombre: "pe-nombre", cargo: "pe-empresa" }, "Personal externo autorizado.");

document.getElementById("btn-backup-auto").addEventListener("click", () => {
  appState.lastBackup = getNowFormatted();
  saveState();
  document.getElementById("last-backup-label").textContent = "Último: " + appState.lastBackup;
  showToast("Respaldo automático ejecutado.");
});

document.getElementById("btn-backup-external").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `respaldo_bodega_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Respaldo exportado (.JSON).");
});

document.getElementById("btn-reset-demo").addEventListener("click", () => {
  appState = structuredClone(INITIAL_STATE);
  saveState();
  renderAll();
  showToast("Datos iniciales restaurados.");
});

function renderAll() {
  renderDashboard();
  renderProductos();
  renderProductSelectors();
  renderMovimientos();
  renderIncidencias();
  renderActores();
  const backupEl = document.getElementById("last-backup-label");
  if (backupEl) backupEl.textContent = "Último: " + appState.lastBackup;
}

function renderDashboard() {
  const totalStock = appState.productos.reduce((acc, p) => acc + p.stock, 0);
  const totalIngresos = appState.movimientos.filter(m => m.code === "INGRESO").reduce((acc, m) => acc + m.cantidad, 0);
  const totalSalidas = appState.movimientos.filter(m => m.code !== "INGRESO").reduce((acc, m) => acc + m.cantidad, 0);
  const totalMermas = appState.incidencias.filter(i => i.code === "MERMA_TRANS" || i.code === "MERMA_BOD").reduce((acc, i) => acc + i.cantidad, 0);

  document.getElementById("kpi-total-stock").textContent = totalStock;
  document.getElementById("kpi-total-ingresos").textContent = totalIngresos;
  document.getElementById("kpi-total-salidas").textContent = totalSalidas;
  document.getElementById("kpi-total-mermas").textContent = totalMermas;

  document.getElementById("dashboard-stock-tbody").innerHTML = appState.productos.map(p => `
    <tr>
      <td class="mono"><strong>${p.codigo}</strong></td>
      <td>${p.descripcion}</td>
      <td class="mono">${p.ubicacion}</td>
      <td>${p.detalleUbicacion}</td>
      <td><span class="badge ${p.stock <= 10 ? "badge-warning" : "badge-success"}">${p.stock} unid.</span></td>
    </tr>
  `).join("");

  const maxVal = Math.max(totalStock, totalIngresos, totalSalidas, totalMermas, 1);
  const bars = [
    { label: "Stock Actual Disponible", val: totalStock, color: "#1e293b" },
    { label: "Ingresos de Productos", val: totalIngresos, color: "#15803d" },
    { label: "Salidas y Despachos", val: totalSalidas, color: "#ea580c" },
    { label: "Mermas Transporte y Bodega", val: totalMermas, color: "#b91c1c" }
  ];

  document.getElementById("stats-chart-container").innerHTML = bars.map(b => `
    <div class="bar-row">
      <label><span>${b.label}</span><strong>${b.val} unid.</strong></label>
      <div class="bar-track">
        <div class="bar-fill" style="width: ${Math.round((b.val / maxVal) * 100)}%; background: ${b.color};"></div>
      </div>
    </div>
  `).join("");
}

function renderProductos() {
  const q = document.getElementById("search-productos").value.toLowerCase();
  const filtered = appState.productos.filter(p =>
    p.codigo.toLowerCase().includes(q) ||
    p.descripcion.toLowerCase().includes(q) ||
    p.ubicacion.toLowerCase().includes(q) ||
    p.detalleUbicacion.toLowerCase().includes(q)
  );

  document.getElementById("productos-tbody").innerHTML = filtered.map(p => `
    <tr>
      <td class="mono"><strong>${p.codigo}</strong></td>
      <td>${p.descripcion}</td>
      <td><span class="badge badge-neutral">${p.categoria}</span></td>
      <td class="mono"><strong>${p.ubicacion}</strong></td>
      <td>${p.detalleUbicacion}</td>
      <td><span class="badge ${p.stock <= 10 ? "badge-warning" : "badge-success"}">${p.stock} unid.</span></td>
    </tr>
  `).join("");
}

function renderProductSelectors() {
  const options = appState.productos.map(p =>
    `<option value="${p.codigo}">${p.codigo} — ${p.descripcion} (Disp: ${p.stock})</option>`
  ).join("");
  document.getElementById("mov-producto").innerHTML = options;
  document.getElementById("inc-producto").innerHTML = options;
}

function renderMovimientos() {
  const filter = document.getElementById("filter-mov-tipo").value;
  const list = filter === "ALL" ? appState.movimientos : appState.movimientos.filter(m => m.code === filter);

  document.getElementById("movimientos-tbody").innerHTML = list.map(m => `
    <tr>
      <td class="mono">${m.fecha}</td>
      <td><span class="badge ${m.code === "INGRESO" ? "badge-success" : "badge-info"}">${m.label}</span></td>
      <td><span class="mono"><strong>${m.codigo}</strong></span> — ${m.producto}</td>
      <td><strong>${m.cantidad}</strong></td>
      <td class="mono">${m.documento}</td>
      <td>${m.destino}</td>
    </tr>
  `).join("");
}

function renderIncidencias() {
  document.getElementById("incidencias-tbody").innerHTML = appState.incidencias.map(i => `
    <tr>
      <td class="mono">${i.fecha}</td>
      <td><span class="badge badge-warning">${i.label}</span></td>
      <td><span class="mono"><strong>${i.codigo}</strong></span> — ${i.producto}</td>
      <td>${i.cantidad}</td>
      <td>${i.impacto}</td>
      <td>${i.motivo}</td>
    </tr>
  `).join("");
}

function renderActores() {
  const renderRows = (arr, col3) => arr.map(item => `
    <tr><td class="mono"><strong>${item.rut}</strong></td><td>${item.nombre}</td><td>${item[col3]}</td></tr>
  `).join("");

  document.getElementById("transporte-tbody").innerHTML = renderRows(appState.transportes, "patente");
  document.getElementById("proveedores-tbody").innerHTML = renderRows(appState.proveedores, "rubro");
  document.getElementById("personal-bodega-tbody").innerHTML = renderRows(appState.personalBodega, "cargo");
  document.getElementById("personal-externo-tbody").innerHTML = renderRows(appState.personalExterno, "cargo");
}
