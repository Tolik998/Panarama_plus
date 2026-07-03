(function(){
  const fine=matchMedia("(pointer: fine)").matches;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header=document.querySelector("[data-header]");
  const onScroll=()=>header?.classList.toggle("scrolled",scrollY>24);
  onScroll();addEventListener("scroll",onScroll,{passive:true});

  const gate=document.querySelector("[data-age-gate]");
  const accept=document.querySelector("[data-age-accept]");
  if(gate&&localStorage.getItem("panarama-age-ok")!=="1"){document.body.classList.add("is-locked")}else{gate?.classList.add("hidden")}
  accept?.addEventListener("click",()=>{localStorage.setItem("panarama-age-ok","1");gate?.classList.add("hidden");document.body.classList.remove("is-locked")});

  const reveals=document.querySelectorAll(".reveal");
  if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.18});reveals.forEach(el=>io.observe(el))}else{reveals.forEach(el=>el.classList.add("visible"))}

  function minutes(){const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Almaty",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date());return Number(p.find(x=>x.type==="hour")?.value||0)*60+Number(p.find(x=>x.type==="minute")?.value||0)}
  function status(){const el=document.querySelector("[data-open-status]");if(!el)return;const m=minutes(),open=660,close=1560,c=m<open?m+1440:m;el.textContent=c>=open&&c<close?"Открыто до 02:00":"Откроется в 11:00"}
  status();setInterval(status,60000);

  const floors={coffee:{image:"./assets/images/dining.webp",kicker:"1 этаж · кофе и завтраки",title:"Кофейня JOY",text:"Утренний сценарий Panarama: кофе, завтраки, десерты и спокойные встречи до основной ресторанной динамики.",list:["Завтраки","Кофе","Десерты"]},restaurant:{image:"./assets/images/interior.webp",kicker:"2 этаж · национальный ресторан",title:"Европейская и национальная кухня",text:"Основной зал для семейного ужина, банкетов и кухни с восточными, европейскими и steak-house направлениями из 2GIS.",list:["Банкеты","Стейк-хаус","Восточная кухня"]},lounge:{image:"./assets/images/karaoke.webp",kicker:"3 этаж · lounge и VIP",title:"Lounge-бар и караоке",text:"Вечерний формат с винной картой, живой музыкой, танцполом и VIP-залом для компании.",list:["Винная карта","Живая музыка","VIP-зал"]},terrace:{image:"./assets/images/hero.webp",kicker:"4 этаж · терраса",title:"Панорамный вид",text:"Верхний этаж для открытого воздуха, закатов, летней веранды и настроения, ради которого остаются дольше.",list:["Терраса","Панорамный вид","Летний вечер"]}};
  const img=document.querySelector("[data-floor-image]"),k=document.querySelector("[data-floor-kicker]"),t=document.querySelector("[data-floor-title]"),txt=document.querySelector("[data-floor-text]"),list=document.querySelector("[data-floor-list]");
  document.querySelectorAll("[data-floor]").forEach(btn=>btn.addEventListener("click",()=>{const d=floors[btn.dataset.floor];if(!d)return;document.querySelectorAll("[data-floor]").forEach(x=>x.classList.toggle("active",x===btn));if(img){img.style.opacity=0;setTimeout(()=>{img.src=d.image;img.style.opacity=1},160)}k.textContent=d.kicker;t.textContent=d.title;txt.textContent=d.text;list.innerHTML=d.list.map(x=>`<li>${x}</li>`).join("")}));

  const preview=document.querySelector("[data-menu-preview]");
  document.querySelectorAll("[data-preview]").forEach(row=>row.addEventListener("mouseenter",()=>{if(!fine||!preview)return;const src=row.dataset.preview;if(src&&preview.getAttribute("src")!==src){preview.style.opacity=0;setTimeout(()=>{preview.src=src;preview.style.opacity=1},140)}}));

  document.querySelector("[data-booking-form]")?.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=["Здравствуйте! Хочу забронировать в Panarama.",`Имя: ${d.get("name")||""}`,`Телефон: ${d.get("phone")||""}`,`Дата: ${d.get("date")||"уточнить"}`,`Время: ${d.get("time")||"уточнить"}`,`Зона: ${d.get("zone")||"уточнить"}`,`Комментарий: ${d.get("comment")||"нет"}`].join("\n");open(`https://wa.me/77087043292?text=${encodeURIComponent(msg)}`,"_blank","noopener,noreferrer")});

  if(fine&&!reduced){const cur=document.querySelector(".cursor");let tx=innerWidth/2,ty=innerHeight/2,cx=tx,cy=ty;addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;if(cur)cur.style.opacity=1},{passive:true});(function loop(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;if(cur)cur.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%)`;requestAnimationFrame(loop)})();document.querySelectorAll("a,button,.menu-list article").forEach(el=>{el.addEventListener("mouseenter",()=>cur?.classList.add("active"));el.addEventListener("mouseleave",()=>cur?.classList.remove("active"))});document.querySelectorAll(".magnetic").forEach(el=>{el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.18}px)`});el.addEventListener("mouseleave",()=>el.style.transform="")})}
})();
