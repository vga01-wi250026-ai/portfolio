function updateTime() {
    const now = new Date();

    const realHours = now.getHours(); // 実際の時間(0～23)
    const minutes = String(now.getMinutes()).padStart(2, "0");

    // 表示用（0～5時を24～29時にする）
    let displayHours = realHours;
    if (displayHours < 6) {
        displayHours += 24;
    }

    document.getElementById("current-time").textContent =
        `${String(displayHours).padStart(2, "0")} : ${minutes}`;

    // OPEN / CLOSE の切り替え
    const status = document.getElementById("shop-status");

    if (realHours >= 21 || realHours < 2) {
        status.textContent = "OPEN";
        status.classList.remove("close");
        status.classList.add("open");
    } else {
        status.textContent = "CLOSE";
        status.classList.remove("open");
        status.classList.add("close");
    }
}

// 最初に表示
updateTime();

// 1秒ごとに更新
setInterval(updateTime, 1000);

const menus = document.querySelectorAll(".menu-image");

menus.forEach(menu => {

    // 50%の確率で売り切れ
    if(Math.random() < 0.2){
        menu.classList.add("sold");
    }else{
        menu.classList.add("available");
    }

});


// 星空生成
const sky = document.querySelector(".sky");

for(let i=0;i<180;i++){

    const star=document.createElement("div");
    star.classList.add("star");

    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";

    const size=Math.random()*3+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.animationDuration=
        Math.random()*3+2+"s";

    star.style.animationDelay=
        Math.random()*5+"s";

    sky.appendChild(star);

}


function shootingStar(){

    const star=document.createElement("div");
    star.classList.add("shooting-star");

    star.style.left=Math.random()*80+20+"%";
    star.style.top=Math.random()*30+"%";

    sky.appendChild(star);

    star.animate(
        [
            {
                transform:"translate(0,0) rotate(-35deg)",
                opacity:1
            },
            {
                transform:"translate(-1000px,1000px) rotate(-35deg)",
                opacity:0
            }
        ],
        {
            duration:1800,
            easing:"ease-out"
        }
    );

    setTimeout(()=>{
        star.remove();
    },1800);

}

// 15〜30秒ごとに流れ星
function startShootingStar(){

    shootingStar();

    const next=Math.random()*15000+15000;

    setTimeout(startShootingStar,next);

}

startShootingStar();

// 店長からのメッセージ
const messageSection = document.querySelector(".message-section");
const messageLines = document.querySelectorAll(".message-text span");

const messageObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            messageLines.forEach((line,index)=>{

                setTimeout(()=>{
                    line.classList.add("show");
                }, index * 400);

            });

            messageObserver.unobserve(entry.target);

        }

    });

},{
    threshold:0.3
});

messageObserver.observe(messageSection);

// MENUアニメーション
const menuItems = document.querySelectorAll(".menu-item");

const menuObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const image = entry.target.querySelector(".menu-image");
            const text = entry.target.querySelector(".menu-text-box");

            image.classList.add("show");

            setTimeout(() => {
                text.classList.add("show");
            }, 300);

            menuObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.3
});

menuItems.forEach(item => {
    menuObserver.observe(item);
});

// =========================
// Heroアニメーション
// =========================

// 文章を1文字ずつspanにする
// 文章を1文字ずつspanにする
document.querySelectorAll(".copy1, .copy2").forEach(copy => {

    const text = copy.textContent.trim();
    copy.textContent = "";

    [...text].forEach(char => {
        const span = document.createElement("span");
        span.textContent = char;
        copy.appendChild(span);
    });

});

// ← spanを作った後に取得する
const shopTitle = document.querySelector(".shop-title");
const copyChars = document.querySelectorAll(".copy1 span, .copy2 span");



// =========================
// Loading
// =========================

window.addEventListener("load", () => {

    const loading = document.getElementById("loading");

    setTimeout(() => {

        // ローディングを消す
        loading.classList.add("hide");

        // Heroアニメーション開始
        shopTitle.classList.add("show");

        setTimeout(() => {

            copyChars.forEach((char, index) => {

                setTimeout(() => {
                    char.classList.add("show");
                }, index * 120);

            });

        }, 800);

    }, 2200);

});


// スクロールアニメーション
const fadeElements = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

fadeElements.forEach((el) => observer.observe(el));
