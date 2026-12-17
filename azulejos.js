// Cada peça encosta na vizinha sempre no terço do meio, então qualquer giro continua o desenho.
const forma={
 a:'<path d="M33.3 0A33.3 33.3 0 0 1 0 33.3V66.7A66.7 66.7 0 0 0 66.7 0Z"/>',
 d:'<path d="M33.3 0A33.3 33.3 0 0 1 0 33.3V66.7A66.7 66.7 0 0 0 66.7 0Z"/><path d="M66.7 100A33.3 33.3 0 0 1 100 66.7V33.3A66.7 66.7 0 0 0 33.3 100Z"/>',
 q:'<path d="M0 0H66.7A66.7 66.7 0 0 1 0 66.7Z"/>',
 b:'<path d="M33.3 0H66.7V100H33.3Z"/>'}
const COR={n:['#fff','#0b4da2'],i:['#0b4da2','#fff'],c:['#d9e6f4','#0b4da2'],y:['#fff','#f6b800'],k:['#0b4da2','#f6b800']}
const peca=(f,g,c)=>`<svg viewBox="0 0 100 100" shape-rendering="geometricPrecision" style="transform:rotate(${g*90}deg)" data-g="${g}"><path fill="${COR[c][0]}" d="M-.5-.5H100.5V100.5H-.5Z"/><g fill="${COR[c][1]}" stroke="${COR[c][1]}" stroke-width=".4">${forma[f]}</g></svg>`
const monta=(alvo,linhas)=>alvo.innerHTML=linhas.join(' ').split(/\s+/).map(p=>peca(p[0],+p[1],p[2]||'n')).join('')
monta(document.querySelector('.parede'),[
 'd0n a2i d1n q3n d0i',
 'a1n d1n a0k d0n a2n',
 'd1i q0n d0n a3i d1n',
 'd0n a3n d1c d0n q1i',
 'a2n d0i a1n d1y d0n',
 'd1n a0n q2i d0n a3n',
 'a1n d0n a1n d1n q0n',
 'd0n a2i d1n a0k d0n'])
monta(document.querySelector('.faixa'),['d0i a1i d1k a2i','a3i d1i a0i d0i','d1i d0i q2i a1i'])
document.querySelectorAll('.projeto').forEach(p=>monta(p.querySelector('.mosaico'),[p.dataset.m]))
document.querySelector('.parede').addEventListener('click',e=>{const s=e.target.closest('svg');if(s)s.style.transform=`rotate(${(s.dataset.g=+s.dataset.g+1)*90}deg)`})
