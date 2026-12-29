import { toPng } from 'html-to-image';

const snap = (node) => toPng(node, { pixelRatio: 2, cacheBust: true, filter: (n) => !n.dataset || n.dataset.noexport === undefined });
const save = (href, name) => { const a = document.createElement('a'); a.href = href; a.download = name; a.click(); };

export async function downloadImage(node) { save(await snap(node), 'everafter-letter.png'); }
export async function downloadPdf(node) {
  const url = await snap(node);
  const { jsPDF } = await import('jspdf');
  const w = node.offsetWidth, h = node.offsetHeight;
  const pdf = new jsPDF({ unit: 'px', format: [w, h], orientation: w > h ? 'l' : 'p' });
  pdf.addImage(url, 'PNG', 0, 0, w, h);
  pdf.save('everafter-letter.pdf');
}
