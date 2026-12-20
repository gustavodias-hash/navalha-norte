// Troca o número de WhatsApp em todos os lugares do site, de uma vez.
// Uso (dentro de tools/):  npm run phone -- 5564999990000
//   formato: 55 + DDD (2 dígitos) + número (8 ou 9 dígitos); espaços, +, () e - são ignorados.
// Atualiza: links wa.me do index.html e do 404.html, texto visível do rodapé "(DD) 00000-0000",
// "telephone" do JSON-LD e a constante WHATSAPP do main.js. Depois roda o stamp (o JS muda de hash).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const tools = dirname(fileURLToPath(import.meta.url));
const pub = join(tools, '..', 'public');
const files = {
  js: join(pub, 'js', 'main.js'),
  index: join(pub, 'index.html'),
  notFound: join(pub, '404.html'),
};

const fail = (msg) => {
  console.error(`Erro: ${msg}`);
  process.exit(1);
};

const novo = (process.argv[2] ?? '').replace(/[\s+()\-.]/g, '');
if (!/^55\d{10,11}$/.test(novo)) {
  fail('informe 55 + DDD + número, por exemplo: npm run phone -- 5564999990000');
}

const js = readFileSync(files.js, 'utf8');
const atual = js.match(/const WHATSAPP = '(\d+)';/)?.[1];
if (!atual) fail('constante WHATSAPP não encontrada em public/js/main.js');
if (atual === novo) {
  console.log(`Nada a fazer: o número já é ${novo}.`);
  process.exit(0);
}

// (DD) 00000-0000 para celular (9 dígitos) ou (DD) 0000-0000 para fixo (8 dígitos)
const formatar = (n) => {
  const ddd = n.slice(2, 4);
  const resto = n.slice(4);
  const corte = resto.length - 4;
  return `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`;
};

// Cada troca precisa acontecer pelo menos uma vez; se algo faltar, nenhum arquivo é gravado.
const trocar = (texto, de, para, onde) => {
  const partes = texto.split(de);
  if (partes.length < 2) fail(`"${de}" não encontrado em ${onde}`);
  return { texto: partes.join(para), vezes: partes.length - 1 };
};

const relatorio = [];
const saida = {};

{
  const r = trocar(js, `const WHATSAPP = '${atual}';`, `const WHATSAPP = '${novo}';`, 'main.js');
  saida.js = r.texto;
  relatorio.push(`main.js: constante WHATSAPP`);
}

{
  let html = readFileSync(files.index, 'utf8');
  let r = trocar(html, `https://wa.me/${atual}?`, `https://wa.me/${novo}?`, 'index.html');
  html = r.texto;
  relatorio.push(`index.html: ${r.vezes} links wa.me`);
  r = trocar(html, `"telephone": "+${atual}"`, `"telephone": "+${novo}"`, 'index.html (JSON-LD)');
  html = r.texto;
  relatorio.push('index.html: telephone do JSON-LD');
  r = trocar(html, `WhatsApp ${formatar(atual)}<`, `WhatsApp ${formatar(novo)}<`, 'index.html (rodapé)');
  html = r.texto;
  relatorio.push(`index.html: rodapé "WhatsApp ${formatar(novo)}"`);
  saida.index = html;
}

{
  const r = trocar(readFileSync(files.notFound, 'utf8'), `https://wa.me/${atual}?`, `https://wa.me/${novo}?`, '404.html');
  saida.notFound = r.texto;
  relatorio.push(`404.html: ${r.vezes} link wa.me`);
}

for (const [chave, texto] of Object.entries(saida)) writeFileSync(files[chave], texto);

console.log(`WhatsApp: ${atual} -> ${novo}`);
for (const linha of relatorio) console.log(`  - ${linha}`);

// O main.js mudou: atualiza o ?v=<hash> para o cache longo não servir o número antigo.
execFileSync(process.execPath, ['stamp.mjs'], { cwd: tools, stdio: 'inherit' });
console.log('Pronto. Publique com: npm run deploy (na raiz do projeto).');
