const items=[...document.querySelectorAll('.gallery-item')];
const lightbox=document.querySelector('.lightbox');
const lightboxImg=document.querySelector('.lightbox img');
let current=0;
function show(i){current=(i+items.length)%items.length;lightboxImg.src=items[current].dataset.full;lightboxImg.alt=items[current].dataset.alt||'FILPET LOOK prijevoz';lightbox.classList.add('open');document.body.style.overflow='hidden'}
function closeBox(){lightbox.classList.remove('open');document.body.style.overflow=''}
items.forEach((item,i)=>item.addEventListener('click',()=>show(i)));
document.querySelector('.lightbox-close')?.addEventListener('click',closeBox);
document.querySelector('.lightbox-prev')?.addEventListener('click',()=>show(current-1));
document.querySelector('.lightbox-next')?.addEventListener('click',()=>show(current+1));
lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeBox()});
document.addEventListener('keydown',e=>{if(!lightbox?.classList.contains('open'))return;if(e.key==='Escape')closeBox();if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});
