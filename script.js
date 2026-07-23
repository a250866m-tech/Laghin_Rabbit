console.log('laughin_rabbit site');

const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

if (nextBtn && prevBtn && slides.length > 0) {
 let current = 0;

 function showSlide(index){

    slides.forEach(slide =>
        slide.classList.remove('active')
    );

    dots.forEach(dot =>
        dot.classList.remove('active')
    );

    slides[index].classList.add('active');
    dots[index].classList.add('active');
 }

 nextBtn.addEventListener('click', ()=>{

    current++;

    if(current >= slides.length){
        current = 0;
    }

    showSlide(current);
 });

 prevBtn.addEventListener('click', ()=>{

    current--;

    if(current < 0){
        current = slides.length - 1;
    }

    showSlide(current);
 });
}

// ===== BANNER SLIDER =====
(function () {
  const slider   = document.getElementById('bannerSlider');
  if (!slider) return;
  const track    = document.getElementById('bannerTrack');
  const dotsWrap = document.getElementById('bannerDots');
  const prevBtn  = document.getElementById('bannerPrev');
  const nextBtn  = document.getElementById('bannerNext');
  const slides   = track.querySelectorAll('.banner-slide');
  const total    = slides.length;
  let current    = 0;
  let timer      = null;
  const INTERVAL = 5000; // 自動スライド間隔（ms）

  // ドット生成
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'banner-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('.banner-dot').forEach((d, i) =>
      d.classList.toggle('active', i === current)
    );
  }

  function startAuto() {
    timer = setInterval(() => goTo(current + 1), INTERVAL);
  }
  function stopAuto() {
    clearInterval(timer);
  }

  prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });

  // スワイプ対応
  let sx = 0;
  slider.addEventListener('touchstart', e => { sx = e.changedTouches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) { stopAuto(); goTo(dx < 0 ? current + 1 : current - 1); startAuto(); }
  });

  // ホバーで一時停止
  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);

  goTo(0);
  startAuto();
})();

window.addEventListener("load",()=>{

setTimeout(()=>{
  const loading = document.getElementById("loading");
    loading.style.transition = "opacity 0.5s";
    loading.style.opacity = "0";
    setTimeout(() => loading.style.display = "none", 500);
  }, 1500);

});
