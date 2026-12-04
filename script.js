const items=[
[1,"Lavender Calm Bath Soak","Bath & body",349,"BATH TIME","https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"],
[2,"Cloud Nine Body Butter","Bath & body",429,"SOFT SKIN","https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85"],
[3,"Rose Petal Shower Steamer","Bath & body",199,"SHOWER RITUAL","https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"],
[4,"Silky Shea Hand Cream","Bath & body",229,"EVERYDAY PICK","https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"],
[5,"Daily Dew Hydrating Serum","Skincare",599,"GLOW FAVOURITE","https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=700&q=85"],
[6,"Gentle Cleanse Face Wash","Skincare",349,"GENTLE CARE","https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=85"],
[7,"Overnight Repair Cream","Skincare",549,"NIGHT ROUTINE","https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"],
[8,"SPF Everyday Face Lotion","Skincare",399,"DAYTIME ESSENTIAL","https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=85"],
[9,"Slow Evening Scented Candle","Relaxation",399,"BESTSELLER","https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"],
[10,"Aroma Roll-On Oil","Relaxation",249,"POCKET CALM","https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85"],
[11,"Mini Mindful Moment Diffuser","Relaxation",499,"WIND DOWN","https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=700&q=85"],
[12,"Cozy Comfort Eye Pillow","Relaxation",299,"SOFT MOMENT","https://images.unsplash.com/photo-1511295742362-92c96b8f6e5a?auto=format&fit=crop&w=700&q=85"],
[13,"Cloud Soft Sleep Mask","Sleep",249,"SLEEP FAVOURITE","https://images.unsplash.com/photo-1511295742362-92c96b8f6e5a?auto=format&fit=crop&w=700&q=85"],
[14,"Pillow Mist — Lavender","Sleep",329,"BEDTIME RITUAL","https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=85"],
[15,"Rest Easy Herbal Eye Pillow","Sleep",279,"REST & RESET","https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85"],
[16,"Nighttime Wind-Down Kit","Sleep",649,"CURATED SET","https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"],
[17,"Notes to Self Journal","Mindfulness",299,"JOURNAL PICK","https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=85"],
[18,"Gratitude Prompt Cards","Mindfulness",249,"DAILY PAUSE","https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=700&q=85"],
[19,"Five-Minute Reset Journal","Mindfulness",349,"MINDFUL MOMENT","https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=700&q=85"],
[20,"Breathing Exercise Cards","Mindfulness",199,"TAKE A BREATH","https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=85"],
[21,"Daily Hydration Bottle","Wellness",449,"DAILY HABIT","https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=85"],
[22,"Gentle Stretch Band Set","Wellness",299,"MOVE A LITTLE","https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85"],
[23,"Wellness Habit Tracker","Wellness",229,"SMALL STEPS","https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=700&q=85"],
[24,"Self-Care Sunday Gift Set","Wellness",799,"GIFTABLE","https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85"]
];
let category="All",cart=[];
const money=n=>"₹"+n.toLocaleString("en-IN"),grid=document.querySelector("#products");
function render(){
 let q=document.querySelector("#search").value.toLowerCase().trim();
 let list=items.filter(p=>(category==="All"||p[2]===category)&&(p[1].toLowerCase().includes(q)||p[2].toLowerCase().includes(q)));
 const s=document.querySelector("#sort").value;if(s==="low")list.sort((a,b)=>a[3]-b[3]);if(s==="high")list.sort((a,b)=>b[3]-a[3]);
 grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p[5]}" alt="${p[1]}" loading="lazy"><span class="tag">${p[4]}</span><button class="add" data-add="${p[0]}" aria-label="Add ${p[1]}">+</button></div><div class="product-info"><div class="category">${p[2]}</div><h3>${p[1]}</h3><div class="product-bottom"><strong>${money(p[3])}</strong><span class="stars">★★★★★</span></div></div></article>`).join("");
 document.querySelector("#empty").hidden=list.length>0;
 document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>add(+b.dataset.add));
}
function add(id){let p=items.find(x=>x[0]===id),old=cart.find(x=>x[0]===id);old?old[6]++:cart.push([...p,1]);renderCart();toast(p[1]+" added to your bag");}
function renderCart(){let n=cart.reduce((a,p)=>a+p[6],0);document.querySelector("#bagCount").textContent=n;document.querySelector("#countText").textContent="("+n+")";document.querySelector("#total").textContent=money(cart.reduce((a,p)=>a+p[3]*p[6],0));document.querySelector("#cartItems").innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><img src="${p[5]}" alt=""><div><h4>${p[1]}</h4><small>${money(p[3])} × ${p[6]}</small></div><button data-remove="${p[0]}">Remove</button></div>`).join(""):`<p style="padding:35px 0;text-align:center;color:#888;font-size:11px">Your bag is empty. Add a little care.</p>`;document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(p=>p[0]!==+b.dataset.remove);renderCart();});}
function show(id){document.querySelectorAll(".overlay").forEach(x=>x.classList.remove("show"));document.getElementById(id).classList.add("show");}
function toast(msg){let t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),2200);}
document.querySelectorAll("[data-filter]").forEach(b=>b.onclick=()=>{category=b.dataset.filter;document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x===b));render();});
document.querySelector("#search").oninput=render;document.querySelector("#sort").onchange=render;
document.querySelector("#bagOpen").onclick=()=>show("cartOverlay");document.querySelector("#buildOpen").onclick=()=>show("buildModal");document.querySelector("#signIn").onclick=()=>show("loginModal");
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest(".overlay").classList.remove("show"));
document.querySelectorAll(".overlay").forEach(o=>o.onclick=e=>{if(e.target===o)o.classList.remove("show")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".overlay").forEach(o=>o.classList.remove("show"));});
document.querySelector("#apply").onclick=()=>{let chosen=[...document.querySelectorAll(".interest input:checked")].map(x=>x.value);if(!chosen.length){toast("Choose at least one ritual to continue.");return;}category="All";document.querySelectorAll("[data-filter]").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));render();document.querySelector("#buildModal").classList.remove("show");toast("Your self-care interests are selected!");document.querySelector("#shop").scrollIntoView({behavior:"smooth"});};
let yearly=false;document.querySelector("#billing").onclick=()=>{yearly=!yearly;document.querySelector("#billing").classList.toggle("yearly",yearly);[1,2,3].forEach(i=>{let e=document.querySelector("#p"+i);e.textContent="₹"+e.dataset[yearly?"year":"month"];document.querySelector("#t"+i).textContent=yearly?"/ year":"/ month";});};
document.querySelectorAll(".choose").forEach(b=>b.onclick=()=>toast(b.dataset.plan+" selected — demo subscription only."));
document.querySelector("#checkout").onclick=()=>toast(cart.length?"Demo checkout — connect a payment provider to accept orders.":"Your bag is empty.");
document.querySelector("#newsletter").onsubmit=e=>{e.preventDefault();document.querySelector("#newsMsg").textContent="You're on the list (demo)!";e.target.reset();};
document.querySelector("#login").onsubmit=e=>{e.preventDefault();toast("Demo sign-in is not connected to accounts.");e.target.reset();};
document.querySelector("#menu").onclick=()=>document.querySelector("#nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>document.querySelector("#nav").classList.remove("open"));
document.querySelector("#searchJump").onclick=()=>{document.querySelector("#search").focus();document.querySelector("#shop").scrollIntoView({behavior:"smooth"});};
document.querySelector("#year").textContent=new Date().getFullYear();render();renderCart();
