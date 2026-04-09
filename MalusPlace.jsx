import { useState, useEffect, useRef } from "react";

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const T = {
  en: {
    tagline: "Look and Feel Your Best",
    heroEyebrow: "✦ Premium Hair Care Products",
    heroTitle1: "Your beauty,",
    heroTitle2: "your confidence.",
    heroSub: "Curated professional products available in-studio. Ask about any item at your next appointment.",
    heroCta: "Book an Appointment →",
    shopTab: "Shop", bookTab: "Book", inventoryTab: "Inventory", appointmentsTab: "Appointments",
    adminView: "Admin View", clientView: "Client View", admin: "Admin",
    ourCollection: "Our", collectionItalic: "Collection",
    all: "All", featured: "★ Featured", inStock: "In Stock", left: "left", outOfStock: "Out of Stock",
    bookTitle: "Book an", bookItalic: "Appointment", calendarTab: "Calendar",
    selectDate: "Select a date to view available times",
    availableTimes: "Available Times", selectedSlot: "Slot selected:",
    slotAvailable: "✓ Available", slotBooked: "⚠️ This slot is booked",
    yourName: "Your Name", fullName: "Full name", service: "Service",
    notes: "Notes (optional)", notesPlaceholder: "Any notes or requests…",
    requestAppt: "Request Appointment", requestSent: "Request Sent!",
    requestDesc: "Your appointment request has been submitted. We'll confirm your booking shortly.",
    manageInventory: "Manage", inventoryItalic: "Inventory", addProduct: "+ Add Product",
    edit: "✏️ Edit", remove: "🗑 Remove",
    manageAppts: "Manage", apptsItalic: "Appointments",
    pending: "pending", confirmed: "confirmed", noUpcoming: "No upcoming appointments",
    confirm: "✓ Confirm", cancel: "✕ Remove",
    totalBookings: "Total Bookings", pendingLabel: "Pending", products: "Products", revenue: "Confirmed Revenue",
    addNew: "Add New Product", editProduct: "Edit Product",
    productName: "Product Name", price: "Price", stock: "Stock Quantity",
    emoji: "Emoji (fallback icon)", description: "Description", category: "Category",
    markFeatured: "Mark as Featured", cancelBtn: "Cancel", saveProduct: "Save Product",
    footerSub: "Professional Hair Care · Book your next appointment online",
    uploadPhoto: "Product Photo",
    uploadHint: "Click or drag a photo here",
    uploadChange: "Change Photo",
    uploadRemove: "Remove",
    savingImg: "Saving image…",
    services: [
      { name: "Haircut & Style", duration: 60, price: 65 },
      { name: "Full Color", duration: 120, price: 120 },
      { name: "Highlights / Balayage", duration: 150, price: 160 },
      { name: "Blowout", duration: 45, price: 45 },
      { name: "Deep Conditioning Treatment", duration: 30, price: 35 },
      { name: "Keratin Treatment", duration: 180, price: 250 },
    ],
    categories: ["All","Treatment","Oil & Serum","Shampoo","Mask","Tools","Conditioner"],
    months: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    days: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
    toastAdded: "✓ Product added", toastUpdated: "✓ Product updated",
    toastRemoved: "Product removed", toastConfirmed: "✓ Appointment confirmed", toastApptRemoved: "Appointment removed",
  },
  es: {
    tagline: "Lúcete y Siéntete lo Mejor",
    heroEyebrow: "✦ Productos Profesionales de Cabello",
    heroTitle1: "Tu belleza,", heroTitle2: "tu confianza.",
    heroSub: "Productos profesionales disponibles en el estudio. Pregunta por cualquier artículo en tu próxima cita.",
    heroCta: "Reservar una Cita →",
    shopTab: "Tienda", bookTab: "Reservar", inventoryTab: "Inventario", appointmentsTab: "Citas",
    adminView: "Vista Admin", clientView: "Vista Cliente", admin: "Admin",
    ourCollection: "Nuestra", collectionItalic: "Colección",
    all: "Todo", featured: "★ Destacado", inStock: "En Stock", left: "quedan", outOfStock: "Agotado",
    bookTitle: "Reservar una", bookItalic: "Cita", calendarTab: "Calendario",
    selectDate: "Selecciona una fecha para ver los horarios disponibles",
    availableTimes: "Horarios Disponibles", selectedSlot: "Horario seleccionado:",
    slotAvailable: "✓ Disponible", slotBooked: "⚠️ Este horario está reservado",
    yourName: "Tu Nombre", fullName: "Nombre completo", service: "Servicio",
    notes: "Notas (opcional)", notesPlaceholder: "Alguna nota o solicitud…",
    requestAppt: "Solicitar Cita", requestSent: "¡Solicitud Enviada!",
    requestDesc: "Tu solicitud de cita ha sido enviada. Confirmaremos tu reserva en breve.",
    manageInventory: "Gestionar", inventoryItalic: "Inventario", addProduct: "+ Agregar Producto",
    edit: "✏️ Editar", remove: "🗑 Eliminar",
    manageAppts: "Gestionar", apptsItalic: "Citas",
    pending: "pendiente", confirmed: "confirmada", noUpcoming: "No hay citas próximas",
    confirm: "✓ Confirmar", cancel: "✕ Eliminar",
    totalBookings: "Total de Citas", pendingLabel: "Pendientes", products: "Productos", revenue: "Ingresos Confirmados",
    addNew: "Agregar Nuevo Producto", editProduct: "Editar Producto",
    productName: "Nombre del Producto", price: "Precio", stock: "Cantidad en Stock",
    emoji: "Emoji (ícono alternativo)", description: "Descripción", category: "Categoría",
    markFeatured: "Marcar como Destacado", cancelBtn: "Cancelar", saveProduct: "Guardar Producto",
    footerSub: "Cuidado Profesional del Cabello · Reserva tu próxima cita en línea",
    uploadPhoto: "Foto del Producto",
    uploadHint: "Haz clic o arrastra una foto aquí",
    uploadChange: "Cambiar Foto",
    uploadRemove: "Quitar",
    savingImg: "Guardando imagen…",
    services: [
      { name: "Corte y Peinado", duration: 60, price: 65 },
      { name: "Color Completo", duration: 120, price: 120 },
      { name: "Mechas / Balayage", duration: 150, price: 160 },
      { name: "Brushing", duration: 45, price: 45 },
      { name: "Tratamiento Hidratante", duration: 30, price: 35 },
      { name: "Tratamiento de Keratina", duration: 180, price: 250 },
    ],
    categories: ["Todo","Tratamiento","Aceite y Sérum","Champú","Mascarilla","Herramientas","Acondicionador"],
    months: ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],
    days: ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"],
    toastAdded: "✓ Producto agregado", toastUpdated: "✓ Producto actualizado",
    toastRemoved: "Producto eliminado", toastConfirmed: "✓ Cita confirmada", toastApptRemoved: "Cita eliminada",
  }
};

// ─── SEED DATA ────────────────────────────────────────────────────────────────
const INITIAL_INVENTORY = [
  { id:1,  name:"Olaplex No.3 Hair Perfector",      category:"Treatment",   price:28,  stock:12, image:"🧴", description:"Bond-building treatment for at-home use. Reduces breakage and strengthens hair.", featured:true },
  { id:2,  name:"Kerastase Elixir Ultime Oil",       category:"Oil & Serum", price:52,  stock:8,  image:"✨", description:"Sublimating hair oil for luminous, silky results on all hair types.", featured:true },
  { id:3,  name:"Redken All Soft Shampoo",           category:"Shampoo",     price:24,  stock:20, image:"🫧", description:"Softening shampoo for dry, brittle hair. Infused with argan oil.", featured:false },
  { id:4,  name:"Moroccanoil Hydrating Mask",        category:"Mask",        price:38,  stock:6,  image:"💆", description:"Intensive hydrating hair mask with antioxidant-rich argan oil.", featured:true },
  { id:5,  name:"GHD Platinum+ Styler",              category:"Tools",       price:249, stock:3,  image:"🔌", description:"Predictive technology straightener that adapts to your hair type.", featured:false },
  { id:6,  name:"Bumble & Bumble Hairdresser Oil",   category:"Oil & Serum", price:42,  stock:15, image:"🌿", description:"Multi-benefit oil that protects, polishes, and primes all hair types.", featured:false },
  { id:7,  name:"OUAI Scalp Serum",                  category:"Treatment",   price:36,  stock:9,  image:"💧", description:"Clarifying scalp serum with probiotics and niacinamide.", featured:false },
  { id:8,  name:"Dyson Supersonic Hair Dryer",       category:"Tools",       price:429, stock:2,  image:"💨", description:"Fast drying with intelligent heat control to protect your hair's shine.", featured:true },
  { id:9,  name:"Color Wow Dream Coat",              category:"Treatment",   price:28,  stock:18, image:"🌈", description:"Supernatural spray that seals the hair cuticle for frizz-free shine.", featured:false },
  { id:10, name:"Redken Acidic Bonding Conditioner", category:"Conditioner", price:32,  stock:14, image:"🫙", description:"Lightweight conditioner for all chemically treated hair types.", featured:false },
];

const HOURS = { start:9, end:18 };
function getDaysInMonth(y,m){ return new Date(y,m+1,0).getDate(); }
function getFirstDay(y,m){ return new Date(y,m,1).getDay(); }
function getSlots(){
  const s=[];
  for(let h=HOURS.start;h<HOURS.end;h++){
    s.push(`${h%12===0?12:h%12}:00 ${h<12?"AM":"PM"}`);
    s.push(`${h%12===0?12:h%12}:30 ${h<12?"AM":"PM"}`);
  }
  return s;
}
function seedAppointments(){
  const t=new Date(); const y=t.getFullYear(),m=t.getMonth();
  const p=n=>String(n).padStart(2,"0");
  return [
    {id:1,client:"Sophia Reynolds",service:"Full Color",           date:`${y}-${p(m+1)}-05`,time:"10:00 AM",status:"confirmed",notes:"Prefiere tonos cálidos"},
    {id:2,client:"Maya Chen",       service:"Haircut & Style",      date:`${y}-${p(m+1)}-07`,time:"2:00 PM", status:"confirmed",notes:""},
    {id:3,client:"Alyssa Park",     service:"Highlights / Balayage",date:`${y}-${p(m+1)}-12`,time:"11:00 AM",status:"pending",  notes:"Primera visita"},
    {id:4,client:"Jordan Ellis",    service:"Blowout",              date:`${y}-${p(m+1)}-14`,time:"3:30 PM", status:"confirmed",notes:""},
    {id:5,client:"Nina Torres",     service:"Keratin Treatment",    date:`${y}-${p(m+1)}-19`,time:"9:00 AM", status:"pending",  notes:"Cuero cabelludo sensible"},
  ];
}

// ─── STORAGE ──────────────────────────────────────────────────────────────────
const INV_KEY = "malus:inventory";
const IMG_KEY = id => `malus:img:${id}`;

async function sSave(key, val){
  try{ await window.storage.set(key, JSON.stringify(val)); }catch(e){ console.warn("save err",e); }
}
async function sLoad(key){
  try{ const r=await window.storage.get(key); return r?JSON.parse(r.value):null; }catch{ return null; }
}
async function sDel(key){
  try{ await window.storage.delete(key); }catch(e){ console.warn("del err",e); }
}

function compressImage(file){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=e=>{
      const img=new Image();
      img.onload=()=>{
        const MAX=500; let w=img.width,h=img.height;
        if(w>MAX){h=Math.round(h*MAX/w);w=MAX;}
        const canvas=document.createElement("canvas");
        canvas.width=w; canvas.height=h;
        canvas.getContext("2d").drawImage(img,0,0,w,h);
        resolve(canvas.toDataURL("image/jpeg",0.78));
      };
      img.onerror=reject;
      img.src=e.target.result;
    };
    reader.onerror=reject;
    reader.readAsDataURL(file);
  });
}

// ─── LOGO ─────────────────────────────────────────────────────────────────────
const LogoSVG=({size=48})=>(
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="50" y1="88" x2="44" y2="58" stroke="#b08090" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="50" y1="88" x2="50" y2="56" stroke="#b08090" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="50" y1="88" x2="56" y2="58" stroke="#b08090" strokeWidth="1.5" strokeLinecap="round"/>
    <line x1="50" y1="88" x2="40" y2="62" stroke="#b08090" strokeWidth="1.2" strokeLinecap="round"/>
    <line x1="50" y1="88" x2="60" y2="62" stroke="#b08090" strokeWidth="1.2" strokeLinecap="round"/>
    <line x1="50" y1="88" x2="36" y2="67" stroke="#b08090" strokeWidth="1" strokeLinecap="round"/>
    <line x1="50" y1="88" x2="64" y2="67" stroke="#b08090" strokeWidth="1" strokeLinecap="round"/>
    <ellipse cx="50" cy="38" rx="7" ry="10" fill="#e8b4b8" opacity="0.85"/>
    <ellipse cx="44" cy="40" rx="6" ry="9" fill="#f0c4c4" opacity="0.7"/>
    <ellipse cx="56" cy="40" rx="6" ry="9" fill="#f0c4c4" opacity="0.7"/>
    <circle cx="34" cy="44" r="5" fill="#f5d0d0" opacity="0.8"/>
    <circle cx="28" cy="42" r="4" fill="#f0c4c4" opacity="0.7"/>
    <circle cx="32" cy="36" r="4" fill="#f0c4c4" opacity="0.75"/>
    <circle cx="34" cy="44" r="2.5" fill="#d4899a"/>
    <circle cx="66" cy="44" r="5" fill="#f5d0d0" opacity="0.8"/>
    <circle cx="72" cy="42" r="4" fill="#f0c4c4" opacity="0.7"/>
    <circle cx="68" cy="36" r="4" fill="#f0c4c4" opacity="0.75"/>
    <circle cx="66" cy="44" r="2.5" fill="#d4899a"/>
    <circle cx="42" cy="28" r="4" fill="#f5d0d0" opacity="0.9"/>
    <circle cx="42" cy="28" r="2" fill="#d4899a"/>
    <circle cx="58" cy="28" r="4" fill="#f5d0d0" opacity="0.9"/>
    <circle cx="58" cy="28" r="2" fill="#d4899a"/>
    <ellipse cx="27" cy="55" rx="5" ry="3" fill="#c8a8b0" opacity="0.5" transform="rotate(-30 27 55)"/>
    <ellipse cx="73" cy="55" rx="5" ry="3" fill="#c8a8b0" opacity="0.5" transform="rotate(30 73 55)"/>
  </svg>
);

// ─── CSS ──────────────────────────────────────────────────────────────────────
const css=`
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#f7f2ee;--warm:#fdf8f5;--blush:#f0c4c4;--rose:#d4899a;--deep:#b07080;
  --mauve:#9a6878;--brown:#7a5060;--dark:#3d2830;--mid:#8a6870;--light:#c8a8b4;
  --gold:#c9a06e;--gold-lt:#eedec8;--success:#6b9e7a;
  --font-d:'Cormorant Garamond',serif;--font-b:'Jost',sans-serif;
  --sh:0 4px 24px rgba(61,40,48,0.07);--sh-md:0 8px 40px rgba(61,40,48,0.12);
  --r:16px;--r-sm:8px;--tr:0.25s cubic-bezier(0.4,0,0.2,1);
}
body{font-family:var(--font-b);background:var(--bg);color:var(--dark);}
.app{min-height:100vh;display:flex;flex-direction:column;}

/* NAV */
.nav{background:var(--warm);border-bottom:1px solid #edddd5;padding:0 clamp(14px,4vw,48px);display:flex;align-items:center;justify-content:space-between;height:70px;position:sticky;top:0;z-index:100;box-shadow:0 2px 16px rgba(61,40,48,0.06);}
.nav-logo{display:flex;align-items:center;gap:10px;}
.nav-logo-name{font-family:var(--font-d);font-size:1.35rem;font-weight:500;letter-spacing:0.18em;color:var(--brown);text-transform:uppercase;line-height:1;}
.nav-logo-tagline{font-family:var(--font-b);font-size:0.62rem;font-weight:400;letter-spacing:0.22em;color:var(--light);text-transform:uppercase;margin-top:3px;}
.nav-right{display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;}
.nav-tabs{display:flex;gap:3px;}
.nav-tab{padding:6px 14px;border-radius:100px;border:none;background:transparent;color:var(--mid);font-family:var(--font-b);font-size:0.78rem;font-weight:500;letter-spacing:0.08em;text-transform:uppercase;cursor:pointer;transition:all var(--tr);}
.nav-tab.active,.nav-tab:hover{background:var(--blush);color:var(--brown);}
.lang-toggle{display:flex;align-items:center;background:#f0e6e0;border-radius:100px;padding:3px;gap:2px;}
.lang-btn{padding:5px 11px;border-radius:100px;border:none;background:transparent;color:var(--mid);font-family:var(--font-b);font-size:0.72rem;font-weight:600;cursor:pointer;transition:all var(--tr);}
.lang-btn.active{background:white;color:var(--brown);box-shadow:0 1px 4px rgba(0,0,0,0.1);}
.admin-toggle{padding:6px 14px;background:linear-gradient(135deg,var(--rose),var(--mauve));color:white;border:none;border-radius:100px;font-family:var(--font-b);font-size:0.72rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;cursor:pointer;transition:all var(--tr);}
.admin-toggle:hover{opacity:0.85;transform:translateY(-1px);}

/* HERO */
.hero{background:linear-gradient(160deg,#fdf6f0 0%,#f7eae4 50%,#f0ddd8 100%);padding:clamp(48px,8vw,100px) clamp(16px,5vw,48px);text-align:center;position:relative;overflow:hidden;}
.hero::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse 70% 50% at 50% 110%,rgba(212,137,154,0.18) 0%,transparent 70%);pointer-events:none;}
.hero-logo{margin:0 auto 20px;display:flex;justify-content:center;}
.hero-eyebrow{font-family:var(--font-b);font-size:0.72rem;font-weight:500;letter-spacing:0.28em;text-transform:uppercase;color:var(--rose);margin-bottom:16px;}
.hero-title{font-family:var(--font-d);font-size:clamp(2.8rem,7vw,5.5rem);font-weight:300;color:var(--dark);line-height:1.1;margin-bottom:20px;}
.hero-title em{color:var(--rose);font-style:italic;}
.hero-sub{font-size:0.95rem;color:var(--mid);font-weight:300;max-width:460px;margin:0 auto 36px;line-height:1.75;}
.hero-cta{display:inline-flex;align-items:center;gap:8px;padding:14px 34px;background:linear-gradient(135deg,var(--rose),var(--deep));color:white;border:none;border-radius:100px;font-family:var(--font-b);font-size:0.875rem;font-weight:500;letter-spacing:0.05em;cursor:pointer;transition:all var(--tr);box-shadow:0 8px 28px rgba(176,112,128,0.38);}
.hero-cta:hover{transform:translateY(-2px);box-shadow:0 14px 36px rgba(176,112,128,0.45);}

/* MAIN */
.main{flex:1;padding:clamp(24px,4vw,48px) clamp(14px,4vw,48px);max-width:1280px;margin:0 auto;width:100%;}
.section-header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px;}
.section-title{font-family:var(--font-d);font-size:clamp(1.8rem,4vw,2.6rem);font-weight:400;color:var(--dark);}
.section-title em{color:var(--rose);font-style:italic;}
.filter-row{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:28px;}
.filter-pill{padding:6px 16px;border-radius:100px;border:1.5px solid #e8d0d4;background:transparent;color:var(--mid);font-family:var(--font-b);font-size:0.78rem;font-weight:500;cursor:pointer;transition:all var(--tr);}
.filter-pill.active,.filter-pill:hover{background:var(--rose);border-color:var(--rose);color:white;}

/* PRODUCT CARDS */
.product-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:20px;}
.product-card{background:white;border-radius:var(--r);box-shadow:var(--sh);transition:all var(--tr);position:relative;overflow:hidden;}
.product-card:hover{transform:translateY(-4px);box-shadow:var(--sh-md);}
.product-card-img{background:linear-gradient(135deg,#fdf5f0,#f5e4e8);height:190px;display:flex;align-items:center;justify-content:center;font-size:3.8rem;position:relative;overflow:hidden;}
.product-card-img img{width:100%;height:100%;object-fit:cover;display:block;}
.featured-badge{position:absolute;top:12px;right:12px;background:linear-gradient(135deg,var(--rose),var(--deep));color:white;font-size:0.62rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;padding:3px 10px;border-radius:100px;}
.product-card-body{padding:15px 18px 18px;}
.product-category{font-size:0.68rem;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:var(--rose);margin-bottom:5px;}
.product-name{font-family:var(--font-d);font-size:1.05rem;font-weight:500;color:var(--dark);margin-bottom:7px;line-height:1.3;}
.product-desc{font-size:0.78rem;color:var(--mid);line-height:1.6;margin-bottom:13px;}
.product-footer{display:flex;align-items:center;justify-content:space-between;}
.product-price{font-family:var(--font-d);font-size:1.3rem;font-weight:500;color:var(--dark);}
.stock-indicator{font-size:0.7rem;font-weight:500;padding:3px 10px;border-radius:100px;}
.in-stock{background:#e8f5ec;color:var(--success);}
.low-stock{background:#fef3e2;color:var(--gold);}
.out-stock{background:#fde8e8;color:#c0504d;}
.admin-actions{display:flex;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid #f5eeee;}
.btn-sm{flex:1;padding:7px 10px;border-radius:var(--r-sm);border:none;font-family:var(--font-b);font-size:0.73rem;font-weight:600;cursor:pointer;transition:all var(--tr);}
.btn-edit{background:var(--bg);color:var(--dark);}
.btn-edit:hover{background:var(--gold-lt);}
.btn-delete{background:#fde8e8;color:#c0504d;}
.btn-delete:hover{background:#f8c9c9;}

/* IMAGE UPLOAD */
.upload-zone{border:2px dashed #e8d0d4;border-radius:var(--r-sm);cursor:pointer;transition:all var(--tr);overflow:hidden;position:relative;background:#fdf8f8;min-height:160px;display:flex;align-items:center;justify-content:center;}
.upload-zone:hover,.upload-zone.drag-over{border-color:var(--rose);background:#fdf0f2;}
.upload-zone-inner{text-align:center;padding:20px;}
.upload-zone-icon{font-size:2.4rem;margin-bottom:8px;}
.upload-zone-label{font-size:0.82rem;color:var(--mid);font-weight:500;}
.upload-zone-hint{font-size:0.7rem;color:var(--light);margin-top:5px;}
.upload-preview{width:100%;height:160px;object-fit:cover;display:block;}
.upload-overlay{position:absolute;inset:0;background:rgba(61,40,48,0.52);display:flex;align-items:center;justify-content:center;gap:10px;opacity:0;transition:opacity var(--tr);}
.upload-zone:hover .upload-overlay{opacity:1;}
.upload-overlay-btn{padding:7px 14px;border-radius:100px;border:none;font-family:var(--font-b);font-size:0.73rem;font-weight:600;cursor:pointer;transition:all var(--tr);}
.upload-overlay-btn.change{background:white;color:var(--brown);}
.upload-overlay-btn.remove-img{background:#fde8e8;color:#c0504d;}
.upload-overlay-btn:hover{transform:scale(1.04);}
.upload-saving{font-size:0.75rem;color:var(--rose);margin-top:6px;text-align:center;animation:pulse 1s infinite;}
@keyframes pulse{0%,100%{opacity:1;}50%{opacity:0.5;}}

/* CALENDAR */
.calendar-layout{display:grid;grid-template-columns:1fr 320px;gap:24px;align-items:start;}
@media(max-width:768px){.calendar-layout{grid-template-columns:1fr;}}
.cal-card{background:white;border-radius:var(--r);box-shadow:var(--sh);overflow:hidden;}
.cal-header{background:linear-gradient(135deg,#f5e0e4,#edd0d8);padding:18px 22px;display:flex;align-items:center;justify-content:space-between;}
.cal-nav-btn{width:32px;height:32px;border-radius:50%;border:1.5px solid rgba(122,80,96,0.25);background:white;color:var(--brown);font-size:1rem;cursor:pointer;transition:all var(--tr);display:flex;align-items:center;justify-content:center;}
.cal-nav-btn:hover{background:var(--rose);color:white;border-color:var(--rose);}
.cal-month-label{font-family:var(--font-d);font-size:1.3rem;font-weight:500;color:var(--brown);}
.cal-grid{padding:18px;}
.cal-weekdays{display:grid;grid-template-columns:repeat(7,1fr);margin-bottom:6px;}
.cal-weekday{text-align:center;font-size:0.68rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:var(--light);padding:8px 0;}
.cal-days{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;}
.cal-day{aspect-ratio:1;display:flex;align-items:center;justify-content:center;border-radius:50%;font-size:0.83rem;cursor:pointer;transition:all var(--tr);position:relative;border:none;background:transparent;color:var(--dark);font-family:var(--font-b);}
.cal-day:hover:not(.empty):not(.past){background:#fae8ec;}
.cal-day.empty{cursor:default;}
.cal-day.past{color:var(--light);cursor:default;}
.cal-day.today{background:#fae8ec;font-weight:600;color:var(--rose);}
.cal-day.selected{background:var(--rose) !important;color:white !important;font-weight:600;}
.cal-day.has-appt::after{content:'';position:absolute;bottom:3px;left:50%;transform:translateX(-50%);width:4px;height:4px;border-radius:50%;background:var(--gold);}
.cal-day.selected.has-appt::after{background:white;}
.slots-panel{background:white;border-radius:var(--r);box-shadow:var(--sh);padding:22px;}
.slots-title{font-family:var(--font-d);font-size:1.2rem;font-weight:500;color:var(--dark);margin-bottom:4px;}
.slots-date{font-size:0.78rem;color:var(--mid);margin-bottom:18px;}
.slot-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:18px;}
.slot-btn{padding:10px 6px;border-radius:var(--r-sm);border:1.5px solid #f0dde0;background:white;color:var(--dark);font-family:var(--font-b);font-size:0.76rem;font-weight:500;cursor:pointer;transition:all var(--tr);text-align:center;}
.slot-btn:hover:not(.booked){border-color:var(--rose);color:var(--rose);background:#fdf5f6;}
.slot-btn.selected{background:var(--rose);border-color:var(--rose);color:white;}
.slot-btn.booked{background:var(--bg);border-color:var(--bg);color:var(--light);cursor:not-allowed;}

/* FORM */
.booking-form{margin-top:14px;}
.form-field{margin-bottom:12px;}
.form-label{display:block;font-size:0.72rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:var(--mid);margin-bottom:5px;}
.form-input,.form-select,.form-textarea{width:100%;padding:10px 13px;border:1.5px solid #eddde0;border-radius:var(--r-sm);font-family:var(--font-b);font-size:0.875rem;color:var(--dark);background:white;transition:border-color var(--tr);outline:none;}
.form-input:focus,.form-select:focus,.form-textarea:focus{border-color:var(--rose);}
.form-textarea{resize:vertical;min-height:68px;}
.btn-primary{width:100%;padding:13px;background:linear-gradient(135deg,var(--rose),var(--deep));color:white;border:none;border-radius:var(--r-sm);font-family:var(--font-b);font-size:0.875rem;font-weight:600;letter-spacing:0.04em;cursor:pointer;transition:all var(--tr);box-shadow:0 4px 16px rgba(176,112,128,0.3);}
.btn-primary:hover{transform:translateY(-1px);box-shadow:0 8px 24px rgba(176,112,128,0.4);}
.btn-primary:disabled{opacity:0.5;cursor:not-allowed;transform:none;}

/* APPOINTMENTS */
.appt-list{display:flex;flex-direction:column;gap:12px;}
.appt-card{background:white;border-radius:var(--r);box-shadow:var(--sh);padding:16px 18px;display:flex;align-items:center;gap:14px;transition:all var(--tr);}
.appt-card:hover{box-shadow:var(--sh-md);}
.appt-date-block{min-width:54px;text-align:center;background:linear-gradient(135deg,var(--rose),var(--deep));border-radius:12px;padding:10px 6px;color:white;flex-shrink:0;}
.appt-day{font-size:1.5rem;font-weight:700;line-height:1;}
.appt-mon{font-size:0.62rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;opacity:0.85;}
.appt-info{flex:1;min-width:0;}
.appt-client{font-weight:600;font-size:0.93rem;color:var(--dark);}
.appt-service{font-size:0.78rem;color:var(--mid);margin-top:2px;}
.appt-time{font-size:0.75rem;color:var(--rose);font-weight:500;margin-top:3px;}
.appt-notes{font-size:0.72rem;color:var(--light);font-style:italic;margin-top:3px;}
.appt-status{font-size:0.67rem;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;padding:4px 10px;border-radius:100px;white-space:nowrap;}
.status-confirmed{background:#e8f5ec;color:var(--success);}
.status-pending{background:#fef3e2;color:var(--gold);}
.appt-actions{display:flex;flex-direction:column;gap:5px;flex-shrink:0;}
.btn-confirm{padding:5px 10px;border-radius:6px;border:none;background:#e8f5ec;color:var(--success);font-family:var(--font-b);font-size:0.7rem;font-weight:600;cursor:pointer;transition:all var(--tr);}
.btn-confirm:hover{background:#d0edda;}
.btn-cancel{padding:5px 10px;border-radius:6px;border:none;background:#fde8e8;color:#c0504d;font-family:var(--font-b);font-size:0.7rem;font-weight:600;cursor:pointer;transition:all var(--tr);}
.btn-cancel:hover{background:#f8c9c9;}

/* STATS */
.stats-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:14px;margin-bottom:30px;}
.stat-card{background:white;border-radius:var(--r);padding:18px;box-shadow:var(--sh);text-align:center;}
.stat-value{font-family:var(--font-d);font-size:2.2rem;font-weight:500;color:var(--dark);line-height:1;margin-bottom:5px;}
.stat-label{font-size:0.72rem;color:var(--mid);font-weight:500;letter-spacing:0.06em;text-transform:uppercase;}

/* MODAL */
.modal-overlay{position:fixed;inset:0;background:rgba(61,40,48,0.45);backdrop-filter:blur(4px);z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;}
.modal{background:white;border-radius:var(--r);padding:28px;max-width:480px;width:100%;box-shadow:0 24px 80px rgba(61,40,48,0.2);max-height:90vh;overflow-y:auto;}
.modal-title{font-family:var(--font-d);font-size:1.55rem;font-weight:500;color:var(--dark);margin-bottom:18px;}
.modal-footer{display:flex;gap:10px;margin-top:18px;}
.btn-ghost{flex:1;padding:11px;background:var(--bg);color:var(--mid);border:none;border-radius:var(--r-sm);font-family:var(--font-b);font-size:0.875rem;font-weight:500;cursor:pointer;transition:all var(--tr);}
.btn-ghost:hover{background:#f0e4e8;}
.btn-primary-modal{flex:2;padding:11px;background:linear-gradient(135deg,var(--rose),var(--deep));color:white;border:none;border-radius:var(--r-sm);font-family:var(--font-b);font-size:0.875rem;font-weight:600;cursor:pointer;transition:all var(--tr);}
.btn-primary-modal:hover{opacity:0.9;}

/* TOAST */
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--dark);color:white;padding:13px 24px;border-radius:100px;font-size:0.85rem;font-weight:500;z-index:300;box-shadow:0 8px 32px rgba(0,0,0,0.2);display:flex;align-items:center;gap:10px;animation:slideUp 0.3s ease;white-space:nowrap;}
@keyframes slideUp{from{opacity:0;transform:translateX(-50%) translateY(14px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}

/* MISC */
.empty-state{text-align:center;padding:48px 24px;color:var(--mid);}
.empty-state-icon{font-size:3rem;margin-bottom:14px;}
.booking-success{text-align:center;padding:28px 12px;}
.success-icon{font-size:3.5rem;margin-bottom:14px;}
.success-title{font-family:var(--font-d);font-size:1.55rem;color:var(--dark);margin-bottom:8px;}
.success-text{font-size:0.85rem;color:var(--mid);line-height:1.65;}
.add-btn{display:flex;align-items:center;gap:7px;padding:9px 20px;background:linear-gradient(135deg,var(--rose),var(--deep));color:white;border:none;border-radius:100px;font-family:var(--font-b);font-size:0.78rem;font-weight:600;cursor:pointer;transition:all var(--tr);box-shadow:0 4px 16px rgba(176,112,128,0.3);}
.add-btn:hover{transform:translateY(-1px);box-shadow:0 8px 24px rgba(176,112,128,0.4);}
.footer{background:#f0e4e8;border-top:1px solid #e8d0d8;text-align:center;padding:28px 16px;margin-top:48px;}
.footer-logo{display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:10px;}
.footer-name{font-family:var(--font-d);font-size:1.2rem;font-weight:500;letter-spacing:0.15em;color:var(--brown);text-transform:uppercase;}
.footer-sub{font-size:0.78rem;color:var(--mid);letter-spacing:0.05em;}
.mobile-nav{display:flex;gap:8px;justify-content:center;margin-top:36px;flex-wrap:wrap;}
@media(max-width:600px){.nav-tabs{display:none}.hero-title{font-size:2.5rem}.stats-grid{grid-template-columns:repeat(2,1fr)}.appt-card{flex-wrap:wrap}}
`;

// ─── IMAGE UPLOAD COMPONENT ───────────────────────────────────────────────────
function ImageUpload({ currentImage, onImageChange, t }) {
  const inputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [saving, setSaving] = useState(false);
  const isPhoto = currentImage && currentImage.startsWith("data:");

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setSaving(true);
    try {
      const compressed = await compressImage(file);
      onImageChange(compressed);
    } catch(e) { console.error(e); }
    finally { setSaving(false); }
  };

  return (
    <div className="form-field">
      <label className="form-label">{t.uploadPhoto}</label>
      <div
        className={`upload-zone ${isDragOver?"drag-over":""}`}
        onClick={() => { if(!isPhoto) inputRef.current?.click(); }}
        onDragOver={e=>{ e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={()=>setIsDragOver(false)}
        onDrop={e=>{ e.preventDefault(); setIsDragOver(false); handleFile(e.dataTransfer.files[0]); }}
      >
        {isPhoto ? (
          <>
            <img src={currentImage} className="upload-preview" alt="product preview" />
            <div className="upload-overlay">
              <button className="upload-overlay-btn change" onClick={e=>{ e.stopPropagation(); inputRef.current?.click(); }}>{t.uploadChange}</button>
              <button className="upload-overlay-btn remove-img" onClick={e=>{ e.stopPropagation(); onImageChange(null); }}>{t.uploadRemove}</button>
            </div>
          </>
        ) : (
          <div className="upload-zone-inner">
            <div className="upload-zone-icon">📷</div>
            <div className="upload-zone-label">{t.uploadHint}</div>
            <div className="upload-zone-hint">JPG · PNG · WEBP</div>
          </div>
        )}
      </div>
      {saving && <div className="upload-saving">⏳ {t.savingImg}</div>}
      <input ref={inputRef} type="file" accept="image/*" style={{display:"none"}}
        onChange={e=>handleFile(e.target.files[0])} />
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function MalusPlace() {
  const [lang, setLang] = useState("es");
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState("shop");
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [productImages, setProductImages] = useState({});
  const [appointments, setAppointments] = useState(seedAppointments());
  const [catFilter, setCatFilter] = useState(0);
  const [toast, setToast] = useState(null);
  const [modal, setModal] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [editImageData, setEditImageData] = useState(null);
  const [loaded, setLoaded] = useState(false);

  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingForm, setBookingForm] = useState({name:"",service:0,notes:""});
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const t = T[lang];

  useEffect(()=>{
    let el=document.getElementById("malus-styles");
    if(!el){el=document.createElement("style");el.id="malus-styles";document.head.appendChild(el);}
    el.textContent=css;
  },[]);

  // Load persisted data on mount
  useEffect(()=>{
    (async()=>{
      const saved = await sLoad(INV_KEY);
      if(saved) setInventory(saved);
      const ids=(saved||INITIAL_INVENTORY).map(i=>i.id);
      const imgs={};
      await Promise.all(ids.map(async id=>{
        const r=await sLoad(IMG_KEY(id));
        if(r) imgs[id]=r;
      }));
      setProductImages(imgs);
      setLoaded(true);
    })();
  },[]);

  useEffect(()=>{ if(loaded) sSave(INV_KEY, inventory); },[inventory,loaded]);
  useEffect(()=>{ setCatFilter(0); },[lang]);

  const showToast=msg=>{setToast(msg);setTimeout(()=>setToast(null),3000);};
  const fmtDate=(y,m,d)=>`${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
  const bookedSlots=dateStr=>appointments.filter(a=>a.date===dateStr).map(a=>a.time);
  const apptDates=new Set(appointments.map(a=>{const d=new Date(a.date+"T00:00");return `${d.getDate()}-${d.getMonth()}-${d.getFullYear()}`;}));
  const catKey=idx=>["All","Treatment","Oil & Serum","Shampoo","Mask","Tools","Conditioner"][idx];
  const filteredInventory=catFilter===0?inventory:inventory.filter(i=>i.category===catKey(catFilter));
  const pendingCount=appointments.filter(a=>a.status==="pending").length;
  const totalRevenue=appointments.filter(a=>a.status==="confirmed").reduce((acc,a)=>{
    const svc=t.services.find(s=>s.name===a.service)||T.en.services.find(s=>s.name===a.service);
    return acc+(svc?svc.price:0);
  },0);
  const upcomingAppts=[...appointments].sort((a,b)=>new Date(a.date)-new Date(b.date)).filter(a=>new Date(a.date+"T00:00")>=new Date(today.getFullYear(),today.getMonth(),today.getDate()));
  const daysInMonth=getDaysInMonth(calYear,calMonth);
  const firstDay=getFirstDay(calYear,calMonth);
  const slots=getSlots();
  const stockLabel=item=>{
    if(item.stock===0) return{label:t.outOfStock,cls:"out-stock"};
    if(item.stock<=5) return{label:`${item.stock} ${t.left}`,cls:"low-stock"};
    return{label:t.inStock,cls:"in-stock"};
  };
  const switchTab=tab=>{setActiveTab(tab);setSelectedDate(null);setSelectedSlot(null);setBookingSuccess(false);};

  const handleBook=()=>{
    if(!selectedDate||!selectedSlot||!bookingForm.name) return;
    const dateStr=fmtDate(calYear,calMonth,selectedDate);
    setAppointments(prev=>[...prev,{id:Date.now(),client:bookingForm.name,service:t.services[bookingForm.service].name,date:dateStr,time:selectedSlot,status:"pending",notes:bookingForm.notes}]);
    setBookingSuccess(true);
    setTimeout(()=>{setBookingSuccess(false);setSelectedSlot(null);setBookingForm({name:"",service:0,notes:""}); },3500);
  };

  const confirmAppt=id=>{setAppointments(p=>p.map(a=>a.id===id?{...a,status:"confirmed"}:a));showToast(t.toastConfirmed);};
  const cancelAppt=id=>{setAppointments(p=>p.filter(a=>a.id!==id));showToast(t.toastApptRemoved);};

  const openAddProduct=()=>{
    setEditForm({name:"",category:"Treatment",price:"",stock:"",description:"",image:"🌸",featured:false});
    setEditImageData(null);
    setModal({type:"add"});
  };
  const openEditProduct=item=>{
    setEditForm({...item});
    setEditImageData(productImages[item.id]||null);
    setModal({type:"edit",id:item.id});
  };

  const saveProduct=async()=>{
    const id=modal.type==="add"?Date.now():modal.id;
    const newItem={...editForm,id,price:Number(editForm.price),stock:Number(editForm.stock)};

    if(editImageData){
      await sSave(IMG_KEY(id),editImageData);
      setProductImages(p=>({...p,[id]:editImageData}));
    } else if(modal.type==="edit" && !editImageData && productImages[id]){
      await sDel(IMG_KEY(id));
      setProductImages(p=>{const n={...p};delete n[id];return n;});
    }

    if(modal.type==="add"){ setInventory(p=>[...p,newItem]); showToast(t.toastAdded); }
    else { setInventory(p=>p.map(i=>i.id===modal.id?newItem:i)); showToast(t.toastUpdated); }
    setModal(null);
  };

  const deleteProduct=async id=>{
    await sDel(IMG_KEY(id));
    setProductImages(p=>{const n={...p};delete n[id];return n;});
    setInventory(p=>p.filter(i=>i.id!==id));
    showToast(t.toastRemoved);
  };

  const ProductImg=({item})=>{
    const photo=productImages[item.id];
    return(
      <div className="product-card-img">
        {photo?<img src={photo} alt={item.name}/>:<span>{item.image}</span>}
        {item.featured&&<span className="featured-badge">{t.featured}</span>}
      </div>
    );
  };

  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">
          <LogoSVG size={44}/>
          <div>
            <div className="nav-logo-name">Malu's Place</div>
            <div className="nav-logo-tagline">{t.tagline}</div>
          </div>
        </div>
        <div className="nav-right">
          <div className="lang-toggle">
            <button className={`lang-btn ${lang==="en"?"active":""}`} onClick={()=>setLang("en")}>EN</button>
            <button className={`lang-btn ${lang==="es"?"active":""}`} onClick={()=>setLang("es")}>ES</button>
          </div>
          <div className="nav-tabs">
            <button className={`nav-tab ${activeTab==="shop"?"active":""}`} onClick={()=>switchTab("shop")}>{t.shopTab}</button>
            <button className={`nav-tab ${activeTab==="book"?"active":""}`} onClick={()=>switchTab("book")}>{t.bookTab}</button>
            {isAdmin&&<>
              <button className={`nav-tab ${activeTab==="inventory"?"active":""}`} onClick={()=>switchTab("inventory")}>{t.inventoryTab}</button>
              <button className={`nav-tab ${activeTab==="appointments"?"active":""}`} onClick={()=>switchTab("appointments")}>{t.appointmentsTab}</button>
            </>}
          </div>
          <button className="admin-toggle" onClick={()=>{setIsAdmin(p=>!p);switchTab("shop");}}>
            {isAdmin?t.clientView:t.adminView}
          </button>
        </div>
      </nav>

      {/* HERO */}
      {activeTab==="shop"&&(
        <div className="hero">
          <div className="hero-logo"><LogoSVG size={90}/></div>
          <div className="hero-eyebrow">{t.heroEyebrow}</div>
          <h1 className="hero-title">{t.heroTitle1}<br/><em>{t.heroTitle2}</em></h1>
          <p className="hero-sub">{t.heroSub}</p>
          <button className="hero-cta" onClick={()=>switchTab("book")}>{t.heroCta}</button>
        </div>
      )}

      <main className="main">
        {/* STATS */}
        {isAdmin&&(
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-value">{appointments.length}</div><div className="stat-label">{t.totalBookings}</div></div>
            <div className="stat-card"><div className="stat-value" style={{color:"var(--gold)"}}>{pendingCount}</div><div className="stat-label">{t.pendingLabel}</div></div>
            <div className="stat-card"><div className="stat-value">{inventory.length}</div><div className="stat-label">{t.products}</div></div>
            <div className="stat-card"><div className="stat-value" style={{color:"var(--success)"}}>${totalRevenue}</div><div className="stat-label">{t.revenue}</div></div>
          </div>
        )}

        {/* SHOP */}
        {activeTab==="shop"&&(
          <>
            <div className="section-header"><h2 className="section-title">{t.ourCollection} <em>{t.collectionItalic}</em></h2></div>
            <div className="filter-row">{t.categories.map((c,i)=><button key={i} className={`filter-pill ${catFilter===i?"active":""}`} onClick={()=>setCatFilter(i)}>{c}</button>)}</div>
            <div className="product-grid">
              {filteredInventory.map(item=>{
                const s=stockLabel(item);
                return(
                  <div key={item.id} className="product-card">
                    <ProductImg item={item}/>
                    <div className="product-card-body">
                      <div className="product-category">{item.category}</div>
                      <div className="product-name">{item.name}</div>
                      <div className="product-desc">{item.description}</div>
                      <div className="product-footer">
                        <div className="product-price">${item.price}</div>
                        <span className={`stock-indicator ${s.cls}`}>{s.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ADMIN INVENTORY */}
        {isAdmin&&activeTab==="inventory"&&(
          <>
            <div className="section-header">
              <h2 className="section-title">{t.manageInventory} <em>{t.inventoryItalic}</em></h2>
              <button className="add-btn" onClick={openAddProduct}>{t.addProduct}</button>
            </div>
            <div className="filter-row">{t.categories.map((c,i)=><button key={i} className={`filter-pill ${catFilter===i?"active":""}`} onClick={()=>setCatFilter(i)}>{c}</button>)}</div>
            <div className="product-grid">
              {filteredInventory.map(item=>{
                const s=stockLabel(item);
                return(
                  <div key={item.id} className="product-card">
                    <ProductImg item={item}/>
                    <div className="product-card-body">
                      <div className="product-category">{item.category}</div>
                      <div className="product-name">{item.name}</div>
                      <div className="product-footer">
                        <div className="product-price">${item.price}</div>
                        <span className={`stock-indicator ${s.cls}`}>{s.label}</span>
                      </div>
                      <div className="admin-actions">
                        <button className="btn-sm btn-edit" onClick={()=>openEditProduct(item)}>{t.edit}</button>
                        <button className="btn-sm btn-delete" onClick={()=>deleteProduct(item.id)}>{t.remove}</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* BOOK */}
        {activeTab==="book"&&(
          <>
            <div className="section-header">
              <h2 className="section-title">{isAdmin?t.calendarTab:<>{t.bookTitle} <em>{t.bookItalic}</em></>}</h2>
            </div>
            <div className="calendar-layout">
              <div className="cal-card">
                <div className="cal-header">
                  <button className="cal-nav-btn" onClick={()=>{if(calMonth===0){setCalMonth(11);setCalYear(y=>y-1);}else setCalMonth(m=>m-1);}}>‹</button>
                  <div className="cal-month-label">{t.months[calMonth]} {calYear}</div>
                  <button className="cal-nav-btn" onClick={()=>{if(calMonth===11){setCalMonth(0);setCalYear(y=>y+1);}else setCalMonth(m=>m+1);}}>›</button>
                </div>
                <div className="cal-grid">
                  <div className="cal-weekdays">{t.days.map(d=><div key={d} className="cal-weekday">{d}</div>)}</div>
                  <div className="cal-days">
                    {Array.from({length:firstDay}).map((_,i)=><button key={`e${i}`} className="cal-day empty"/>)}
                    {Array.from({length:daysInMonth}).map((_,i)=>{
                      const day=i+1;
                      const isPast=new Date(calYear,calMonth,day)<new Date(today.getFullYear(),today.getMonth(),today.getDate());
                      const isToday=day===today.getDate()&&calMonth===today.getMonth()&&calYear===today.getFullYear();
                      const isSel=selectedDate===day;
                      const hasAppt=apptDates.has(`${day}-${calMonth}-${calYear}`);
                      return <button key={day} className={`cal-day ${isPast?"past":""} ${isToday?"today":""} ${isSel?"selected":""} ${hasAppt?"has-appt":""}`} onClick={()=>{if(!isPast){setSelectedDate(day);setSelectedSlot(null);setBookingSuccess(false);}}}>{day}</button>;
                    })}
                  </div>
                </div>
              </div>
              <div className="slots-panel">
                {!selectedDate?(
                  <div className="empty-state"><div className="empty-state-icon">🌸</div><p>{t.selectDate}</p></div>
                ):bookingSuccess?(
                  <div className="booking-success"><div className="success-icon">🌸</div><div className="success-title">{t.requestSent}</div><p className="success-text">{t.requestDesc}</p></div>
                ):(
                  <>
                    <div className="slots-title">{t.availableTimes}</div>
                    <div className="slots-date">{t.months[calMonth]} {selectedDate}, {calYear}</div>
                    <div className="slot-grid">
                      {slots.map(slot=>{
                        const dateStr=fmtDate(calYear,calMonth,selectedDate);
                        const isBooked=bookedSlots(dateStr).includes(slot);
                        return <button key={slot} className={`slot-btn ${isBooked?"booked":""} ${selectedSlot===slot?"selected":""}`} onClick={()=>{if(!isBooked)setSelectedSlot(slot);}}>{slot}</button>;
                      })}
                    </div>
                    {selectedSlot&&!isAdmin&&(
                      <div className="booking-form">
                        <div className="form-field"><label className="form-label">{t.yourName}</label><input className="form-input" placeholder={t.fullName} value={bookingForm.name} onChange={e=>setBookingForm(p=>({...p,name:e.target.value}))}/></div>
                        <div className="form-field"><label className="form-label">{t.service}</label>
                          <select className="form-select" value={bookingForm.service} onChange={e=>setBookingForm(p=>({...p,service:Number(e.target.value)}))}>
                            {t.services.map((s,i)=><option key={i} value={i}>{s.name} — ${s.price} ({s.duration}min)</option>)}
                          </select>
                        </div>
                        <div className="form-field"><label className="form-label">{t.notes}</label><textarea className="form-textarea" placeholder={t.notesPlaceholder} value={bookingForm.notes} onChange={e=>setBookingForm(p=>({...p,notes:e.target.value}))}/></div>
                        <button className="btn-primary" onClick={handleBook} disabled={!bookingForm.name}>{t.requestAppt}</button>
                      </div>
                    )}
                    {isAdmin&&selectedSlot&&(
                      <div style={{marginTop:14,padding:13,background:"var(--bg)",borderRadius:10,fontSize:"0.83rem",color:"var(--mid)"}}>
                        <strong style={{color:"var(--dark)"}}>{t.selectedSlot}</strong><br/>{selectedSlot} — {t.months[calMonth]} {selectedDate}
                        <br/><span style={{fontSize:"0.73rem",marginTop:4,display:"block"}}>{bookedSlots(fmtDate(calYear,calMonth,selectedDate)).includes(selectedSlot)?t.slotBooked:t.slotAvailable}</span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </>
        )}

        {/* APPOINTMENTS */}
        {isAdmin&&activeTab==="appointments"&&(
          <>
            <div className="section-header">
              <h2 className="section-title">{t.manageAppts} <em>{t.apptsItalic}</em></h2>
              <span style={{fontSize:"0.78rem",color:"var(--mid)"}}>{pendingCount} {t.pending} · {appointments.length-pendingCount} {t.confirmed}</span>
            </div>
            {upcomingAppts.length===0?(
              <div className="empty-state"><div className="empty-state-icon">🌿</div><p>{t.noUpcoming}</p></div>
            ):(
              <div className="appt-list">
                {upcomingAppts.map(appt=>{
                  const d=new Date(appt.date+"T00:00");
                  return(
                    <div key={appt.id} className="appt-card">
                      <div className="appt-date-block"><div className="appt-day">{d.getDate()}</div><div className="appt-mon">{t.months[d.getMonth()].slice(0,3)}</div></div>
                      <div className="appt-info">
                        <div className="appt-client">{appt.client}</div>
                        <div className="appt-service">{appt.service}</div>
                        <div className="appt-time">⏰ {appt.time}</div>
                        {appt.notes&&<div className="appt-notes">"{appt.notes}"</div>}
                      </div>
                      <span className={`appt-status ${appt.status==="confirmed"?"status-confirmed":"status-pending"}`}>{appt.status==="confirmed"?t.confirmed:t.pending}</span>
                      <div className="appt-actions">
                        {appt.status==="pending"&&<button className="btn-confirm" onClick={()=>confirmAppt(appt.id)}>{t.confirm}</button>}
                        <button className="btn-cancel" onClick={()=>cancelAppt(appt.id)}>{t.cancel}</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* MOBILE NAV */}
        <div className="mobile-nav">
          {[["shop",t.shopTab],["book",t.bookTab],...(isAdmin?[["inventory",t.inventoryTab],["appointments",t.appointmentsTab]]:[])].map(([k,l])=>(
            <button key={k} className={`filter-pill ${activeTab===k?"active":""}`} style={{padding:"9px 22px",fontSize:"0.83rem"}} onClick={()=>switchTab(k)}>{l}</button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <div className="footer-logo"><LogoSVG size={36}/><div className="footer-name">Malu's Place</div></div>
        <div className="footer-sub">{t.footerSub}</div>
      </footer>

      {/* MODAL */}
      {modal&&(
        <div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)setModal(null);}}>
          <div className="modal">
            <div className="modal-title">{modal.type==="add"?t.addNew:t.editProduct}</div>

            {/* IMAGE UPLOAD — first thing in the form */}
            <ImageUpload currentImage={editImageData} onImageChange={setEditImageData} t={t}/>

            <div className="form-field">
              <label className="form-label">{t.emoji}</label>
              <input className="form-input" type="text" value={editForm.image||""} onChange={e=>setEditForm(p=>({...p,image:e.target.value}))} placeholder="🌸"/>
            </div>
            {[[t.productName,"name","text"],[t.price,"price","number"],[t.stock,"stock","number"],[t.description,"description","text"]].map(([label,key,type])=>(
              <div key={key} className="form-field">
                <label className="form-label">{label}</label>
                <input className="form-input" type={type} value={editForm[key]||""} onChange={e=>setEditForm(p=>({...p,[key]:e.target.value}))}/>
              </div>
            ))}
            <div className="form-field">
              <label className="form-label">{t.category}</label>
              <select className="form-select" value={editForm.category||"Treatment"} onChange={e=>setEditForm(p=>({...p,category:e.target.value}))}>
                {["Treatment","Oil & Serum","Shampoo","Mask","Tools","Conditioner"].map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-field" style={{display:"flex",alignItems:"center",gap:10}}>
              <input type="checkbox" id="feat" checked={editForm.featured||false} onChange={e=>setEditForm(p=>({...p,featured:e.target.checked}))} style={{width:16,height:16,accentColor:"var(--rose)"}}/>
              <label htmlFor="feat" className="form-label" style={{margin:0}}>{t.markFeatured}</label>
            </div>
            <div className="modal-footer">
              <button className="btn-ghost" onClick={()=>setModal(null)}>{t.cancelBtn}</button>
              <button className="btn-primary-modal" onClick={saveProduct}>{t.saveProduct}</button>
            </div>
          </div>
        </div>
      )}

      {toast&&<div className="toast"><span style={{color:"var(--rose)"}}>🌸</span>{toast}</div>}
    </div>
  );
}
