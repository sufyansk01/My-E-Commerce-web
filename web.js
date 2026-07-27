let img=document.querySelector(".mouse");
let dot=document.querySelectorAll(".dot");
let img2=document.querySelector(".hero3p");
let f=document.querySelector(".fp");
let h=document.querySelector(".hero3h");
let price=document.querySelector(".pri");
let cross=document.querySelector(".cross");
let icon=document.querySelector(".menu");
const nav = document.querySelector(".navpart2");
const images=[
    "dramatic-keyboard-shadows-stockcake.jpg",
    "g230-virtual-71-surround-sound-gaming-headset-8442768.webp",
    "images.jpg",
  "motherboard.jpg",
  "W72_Ultra_2.webp",
];
const images2=[
    "dramatic-keyboard-shadows-stockcake.jpg",
    "g230-virtual-71-surround-sound-gaming-headset-8442768.webp",
    "W72_Ultra_2.webp",
];
const head=[
    "dramatic-keyboard-shadows-stockcake.",
   "g230-virtual-71-surround-sound-gaming-headset",
    "Razer DeathAdder V3 Pro Wireless Mouse",
];
const feature=[
   "Mechanical GX switches deliver ultra-fast response and precise keystrokes for competitive gaming. It features customizable RGB backlighting, durable premium construction, detachable USB cable, compact tournament-ready design, anti-ghosting technology, and comfortable key switches for smooth typing and extended gaming sessions.",
    "Level up your gaming experience with this premium gaming headset. Featuring immersive 7.1 surround sound, a noise-canceling microphone, RGB lighting, and ultra-comfortable memory foam ear cushions, it's designed to keep you focused and comfortable during every gaming session. Compatible with all major gaming platforms for seamless performance.",
    "Built with an advanced optical sensor for extreme precision and accurate tracking. It offers a lightweight ergonomic design, low-latency wireless technology, customizable DPI controls, programmable buttons, smooth movement, durable switches, and long-lasting battery performance for professional-level gaming.",
]
const prices=[
    "$129",
    "$150",
    "$110",
]
const crosses=[
    "$150",
    "$180",
    "$130",
]
let index = 0;
function changeImage() {
    img.style.opacity = 0;

    setTimeout(() => {
        index++;
        if (index >= images.length) {
            index = 0;
        }

        img.src = images[index];

        dot.forEach(d => d.classList.remove("active"));
        dot[index].classList.add("active");

        img.style.opacity = 1;
    }, 300);  
}

setInterval(changeImage, 2000);
let i=0
let next =document.querySelector(".nbtn");
next.addEventListener("click", () => {
    i = (i+ 1) % images2.length;
    img2.src = images2[i];
    h.innerText=head[i]
     f.innerText=feature[i]
      price.innerText=prices[i]
     cross.innerText=crosses[i]
});
let pre =document.querySelector(".pbtn");
pre.addEventListener("click", () => {
    i = (i - 1 + images2.length) % images2.length;
    img2.src = images2[i];
    h.innerText=head[i]
     f.innerText=feature[i]
      price.innerText=prices[i]
     cross.innerText=crosses[i]
});
icon.addEventListener("click",(i)=>{
     console.log(nav.className);
    nav.classList.toggle("show");
     console.log(nav.className);
})