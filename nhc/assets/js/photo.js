// The photo tool: takes the view on screen (without the buttons and cards) at high resolution, shows it, and lets the
// visitor download or share it. The logos can be stamped on before saving.
export function setupPhoto(api, { sceneName, coarse }) {
  const $ = (s, el = document) => el.querySelector(s);
  const dlg = $('[data-photo-dialog]'), img = $('[data-photo-img]'), logos = $('[data-photo-logos]'), info = $('[data-photo-info]');
  const saveBtn = $('[data-photo-save]'), shareBtn = $('[data-photo-share]');
  const stamp = ['assets/Logo/NHC.png', 'assets/Logo/almond.png', 'assets/Logo/almond-lab.png'].map((src) => { const i = new Image(); i.src = src; return i; });
  let shot = null, file = null, url = '', busy = false, job = 0;

  async function compose() {
    const mine = ++job;
    const c = document.createElement('canvas'); c.width = shot.width; c.height = shot.height;
    const x = c.getContext('2d'); x.drawImage(shot, 0, 0);
    if (logos.checked) {
      await Promise.all(stamp.map((i) => i.decode().catch(() => {})));
      const u = Math.max(c.width, c.height) / 100;
      const shade = x.createLinearGradient(0, c.height - u * 12, 0, c.height);
      shade.addColorStop(0, 'rgba(3,18,12,0)'); shade.addColorStop(1, 'rgba(3,18,12,.72)');
      x.fillStyle = shade; x.fillRect(0, c.height - u * 12, c.width, u * 12);
      const draw = (im, h, left, white) => {
        if (!im.naturalWidth) return 0;
        const w = h * im.naturalWidth / im.naturalHeight, y = c.height - u * 1.6 - h;
        x.filter = white ? 'brightness(0) invert(1)' : 'none'; x.drawImage(im, left, y, w, h); x.filter = 'none';
        return w;
      };
      draw(stamp[0], u * 4.2, u * 2, true);                                   // the client on the left
      const right = (im, h, edge) => { const w = h * im.naturalWidth / (im.naturalHeight || 1); draw(im, h, edge - w, false); return edge - w; };
      const e = right(stamp[1], u * 3.8, c.width - u * 2);                    // us on the right
      right(stamp[2], u * 4.8, e - u * 1.2);
    }
    const blob = await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.94));
    if (mine !== job || !blob) return;
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(blob);
    const when = new Date(), two = (v) => String(v).padStart(2, '0');
    const name = `forsan-${sceneName()}-${when.getFullYear()}${two(when.getMonth() + 1)}${two(when.getDate())}-${two(when.getHours())}${two(when.getMinutes())}${two(when.getSeconds())}.jpg`;
    file = new File([blob], name, { type: 'image/jpeg' });
    img.src = url;
    info.textContent = `${c.width} × ${c.height} · ${(blob.size / 1048576).toFixed(1)} MB`;
    saveBtn.disabled = false;
    shareBtn.hidden = !(coarse && navigator.canShare?.({ files: [file] }));
  }

  async function take() {
    if (busy || dlg.open) return;
    busy = true;
    document.body.classList.add('is-flash');
    setTimeout(() => document.body.classList.remove('is-flash'), 350);
    try {
      shot = api.photo(coarse ? 2560 : 3840);
      saveBtn.disabled = true; img.removeAttribute('src'); info.textContent = '';
      dlg.showModal();
      await compose();
    } finally { busy = false; }
  }

  saveBtn.addEventListener('click', () => {
    if (!file) return;
    const a = document.createElement('a'); a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove();
  });
  shareBtn.addEventListener('click', () => file && navigator.share({ files: [file] }).catch(() => {}));
  logos.addEventListener('change', () => { saveBtn.disabled = true; compose(); });
  $('[data-photo-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  document.querySelectorAll('[data-photo]').forEach((b) => b.addEventListener('click', take));
  return { take, isOpen: () => dlg.open };
}
