
/* =========================================
   TYPEWRITER HERO — JUDUL LALU DESKRIPSI
   ========================================= */
(() => {
  const title = document.querySelector(".hero-title");
  const description = document.querySelector(".hero-desc");
  if (!title) return;

  const before = title.querySelector(".typing-before");
  const highlight = title.querySelector(".typing-highlight");
  const after = title.querySelector(".typing-after");
  const cursor = title.querySelector(".typing-cursor");
  if (!before || !highlight || !after) return;

  const titleParts = [
    { node: before, text: "Renyah di luar," },
    { node: highlight, text: " lumer" },
    { node: after, text: " di dalam." }
  ];

  const fullDescription = description
    ? description.textContent.replace(/\s+/g, " ").trim()
    : "";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Tampilkan seluruh teks langsung jika pengguna membatasi animasi.
  if (reduceMotion.matches) {
    titleParts.forEach(part => { part.node.textContent = part.text; });
    if (description) description.textContent = fullDescription;
    return;
  }

  titleParts.forEach(part => { part.node.textContent = ""; });
  if (description) description.textContent = "";

  const typeInto = (node, text, speed, done) => {
    let position = 0;
    const writeNext = () => {
      node.textContent = text.slice(0, position);
      position += 1;
      if (position <= text.length) {
        window.setTimeout(writeNext, speed);
      } else if (typeof done === "function") {
        done();
      }
    };
    writeNext();
  };

  const typeTitlePart = (index) => {
    if (index >= titleParts.length) {
      window.setTimeout(() => {
        if (description && fullDescription) {
          typeInto(description, fullDescription, 22);
        }
      }, 320);
      return;
    }

    const part = titleParts[index];
    typeInto(part.node, part.text, 58, () => {
      typeTitlePart(index + 1);
    });
  };

  // Jalankan setelah halaman siap agar elemen tidak berkedip atau kosong lama.
  window.setTimeout(() => typeTitlePart(0), 250);
})();


const nomorWA = "6285894731982";

const products = [
  {
    name: "Risol Mayo Original",
    price: 3.500,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
  },
  {
    name: "Risol coklat",
    price: 3.500,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
  },
  {
    name: "Risol Matcha",
    price: 3.500,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
  },
  {
    name: "cireng pedas",
    price: 3.500,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950"
  }
];

let cart = [];

const rupiah = n =>
  new Intl.NumberFormat("id-ID").format(n);


// =====================================
// MENAMPILKAN PRODUK
// =====================================

function showProducts() {
  const productList = document.getElementById("productList");
  if (!productList) return;

  productList.innerHTML =
    products.map((p, i) => `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">

        <div class="card-content">
          <h3>${p.name}</h3>

          <div class="price">
            Rp ${rupiah(p.price)} / pcs
          </div>

          <button onclick="addCart(${i})">
            + Tambah Pesanan
          </button>
        </div>
      </div>
    `).join("");
}


// =====================================
// TAMBAH KERANJANG
// =====================================

function addCart(index) {
  const product = products[index];

  if (!product) return;

  const item = cart.find(
    p => p.name === product.name
  );

  if (item) {
    item.qty++;
  } else {
    cart.push({
      ...product,
      qty: 1
    });
  }

  showCart();
}


// =====================================
// MENAMPILKAN KERANJANG
// =====================================

function showCart() {
  const container = document.getElementById("cartItems");
  const totalElement = document.getElementById("total");

  if (!container || !totalElement) return;

  if (cart.length === 0) {
    container.innerHTML = "Keranjang masih kosong.";
  } else {
    container.innerHTML = cart.map((item, i) => `
      <div class="cart-item">

        <div>
          <b>${item.name}</b><br>
          ${item.qty} pcs x Rp ${rupiah(item.price)}
        </div>

        <div>
          Rp ${rupiah(item.price * item.qty)}

          <br>

          <button onclick="removeItem(${i})">
            Hapus
          </button>
        </div>

      </div>
    `).join("");
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  totalElement.textContent = rupiah(total);
}


// =====================================
// HAPUS PRODUK
// =====================================

function removeItem(index) {
  cart.splice(index, 1);
  showCart();
}


// =====================================
// CHECKOUT WHATSAPP
// =====================================

function checkout() {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  let pesan =
    "Halo KEDAI LEZATTO, saya ingin memesan risol mayo:\n\n";

  cart.forEach(item => {
    pesan += `- ${item.name}: ${item.qty} pcs = Rp ${rupiah(item.price * item.qty)}\n`;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  pesan += `\nTotal Pesanan: Rp ${rupiah(total)}`;
  pesan += "\n\nMohon konfirmasi pesanan saya. Terima kasih!";

  const url =
    `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;

  window.open(url, "_blank");
}


// =====================================
// JALANKAN FITUR PRODUK
// =====================================

// Halaman tetap berjalan jika tidak memiliki
// elemen productList.

if (document.getElementById("productList")) {
  showProducts();
}


/* =====================================================
   BACKGROUND ASAP EMAS — REVISI VISIBILITAS & PERFORMA
   Desktop: medium | Mobile: light
   ===================================================== */
(() => {
  const canvas = document.getElementById("gold-smoke-bg");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileQuery = window.matchMedia("(max-width: 680px)");

  let width = 0, height = 0, dpr = 1;
  let raf = 0, lastFrame = 0;
  let smoke = [], sparks = [];

  const rand = (min, max) => Math.random() * (max - min) + min;

  function makeScene() {
    const mobile = mobileQuery.matches;
    const count = mobile ? 5 : 10;
    const sparkCount = mobile ? 14 : 34;

    smoke = Array.from({ length: count }, (_, i) => ({
      x: rand(-width * .05, width * 1.05),
      y: rand(height * .08, height * .95),
      rx: rand(mobile ? 100 : 150, mobile ? 180 : 270),
      ry: rand(mobile ? 150 : 210, mobile ? 250 : 370),
      driftX: rand(-.22, .22),
      driftY: rand(-.16, .16),
      phase: rand(0, Math.PI * 2),
      alpha: rand(.20, .34),
      hue: i % 3
    }));

    sparks = Array.from({ length: sparkCount }, () => ({
      x: rand(0, width),
      y: rand(0, height),
      r: rand(1, mobile ? 1.6 : 2.1),
      vy: rand(.12, mobile ? .3 : .48),
      vx: rand(-.16, .16),
      phase: rand(0, Math.PI * 2),
      alpha: rand(.28, .72)
    }));
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, mobileQuery.matches ? 1.25 : 1.6);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeScene();
    draw(0, true);
  }

  function draw(time, still = false) {
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.globalCompositeOperation = "screen";

    // Lapisan asap: beberapa elips lembut bergerak saling menyatu.
    smoke.forEach((p) => {
      const sway = still ? 0 : Math.sin(time * .00022 + p.phase);
      const x = p.x + sway * 42;
      const y = p.y + (still ? 0 : Math.cos(time * .00018 + p.phase) * 28);
      const pulse = still ? 1 : .88 + Math.sin(time * .0003 + p.phase) * .12;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(p.phase + time * .00008) * .24);
      ctx.scale(1, .72);

      const radius = p.rx * pulse;
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      const gold = p.hue === 0 ? "255,190,105" : p.hue === 1 ? "222,157,76" : "255,215,150";
      gradient.addColorStop(0, "rgba(" + gold + "," + p.alpha + ")");
      gradient.addColorStop(.28, "rgba(210,145,66," + (p.alpha * .72) + ")");
      gradient.addColorStop(.62, "rgba(176,116,49," + (p.alpha * .24) + ")");
      gradient.addColorStop(1, "rgba(160,105,45,0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, radius, p.ry * pulse, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (!still) {
        p.x += p.driftX;
        p.y += p.driftY;
        if (p.x < -p.rx) p.x = width + p.rx;
        if (p.x > width + p.rx) p.x = -p.rx;
        if (p.y < -p.ry) p.y = height + p.ry;
        if (p.y > height + p.ry) p.y = -p.ry;
      }
    });

    // Titik-titik cahaya emas yang bergerak perlahan.
    sparks.forEach((p) => {
      const flicker = .55 + (Math.sin(time * .0015 + p.phase) + 1) * .22;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,211,145," + (p.alpha * flicker) + ")";
      ctx.shadowBlur = mobileQuery.matches ? 5 : 9;
      ctx.shadowColor = "rgba(255,181,85,.8)";
      ctx.fill();
      ctx.shadowBlur = 0;

      if (!still) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -5) { p.y = height + 5; p.x = rand(0, width); }
        if (p.x < -5) p.x = width + 5;
        if (p.x > width + 5) p.x = -5;
      }
    });

    ctx.restore();
  }

  function animate(timestamp) {
    if (document.hidden || reduceMotion.matches) {
      raf = 0;
      return;
    }
    if (timestamp - lastFrame > 32) {
      draw(timestamp);
      lastFrame = timestamp;
    }
    raf = requestAnimationFrame(animate);
  }

  function start() {
    if (!raf && !document.hidden && !reduceMotion.matches) {
      raf = requestAnimationFrame(animate);
    }
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function refreshMotion() {
    stop();
    if (reduceMotion.matches) draw(0, true);
    else start();
  }

  resize();
  refreshMotion();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  window.addEventListener("resize", () => {
    resize();
    start();
  }, { passive: true });

  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", refreshMotion);
  }
  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", () => {
      resize();
      refreshMotion();
    });
  }
})();
