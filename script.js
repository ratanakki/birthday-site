const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const box = document.getElementById("questionBox");
const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const music = document.getElementById("music");
const decor = document.getElementById("decor");
const voice = document.getElementById("voiceNote");
const showMeBtn = document.getElementById("showMeBtn");

music.volume = 0.6;
let step = 0;

const questions = [
  "Are you excited for your birthday? 😏",
  "Do you want some music? 🎵",
  "Do you want decoration? 🎈"
];

startBtn.onclick = () => {
  // smooth intro exit
  gsap.to(intro, { opacity: 0, y: -50, duration: 0.6, onComplete: () => {
    intro.style.display = "none";
    box.classList.remove("hidden");
    nextQuestion();
  }});
};

function nextQuestion() {
  if (step >= questions.length) {
    finish();
    return;
  }

  question.innerText = questions[step];

  // Reset NO button to normal layout
  noBtn.style.position = "relative";
  noBtn.style.left = "0px";
  noBtn.style.top = "0px";

  gsap.fromTo(box, 
    { scale: 0.5, opacity: 0 }, 
    { scale: 1, opacity: 1, duration: 0.4 }
  );
}

yesBtn.onclick = () => {
  if (step === 1) {
    music.play();
  }

  if (step === 2) {
    showDecor();
  }

  step++;
  nextQuestion();
};



function moveNoButton(e) {

  // Convert to fixed ONLY once
  if (noBtn.style.position !== "fixed") {
    const rect = noBtn.getBoundingClientRect();
    noBtn.style.position = "fixed";
    noBtn.style.left = rect.left + "px";
    noBtn.style.top = rect.top + "px";
  }

  const rect = noBtn.getBoundingClientRect();

  const btnWidth = rect.width;
  const btnHeight = rect.height;

  const padding = 20;

  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;

  const jump = 140;

  // 🔥 USE rect (not offsetLeft)
  let currentX = rect.left;
  let currentY = rect.top;

  let directionX = (e.clientX > currentX) ? -1 : 1;
  let directionY = (e.clientY > currentY) ? -1 : 1;

 let newX = currentX + directionX * (jump + Math.random() * 40);
 let newY = currentY + directionY * (jump + Math.random() * 40);
  // HARD CLAMP
  newX = Math.max(padding, Math.min(newX, viewportWidth - btnWidth - padding));
  newY = Math.max(padding, Math.min(newY, viewportHeight - btnHeight - padding));

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}
// ✅ DON'T FORGET THIS
noBtn.addEventListener("mouseenter", moveNoButton);

function showDecor() {
  for (let i = 0; i < 20; i++) {
    let b = document.createElement("div");
    b.classList.add("balloon");

    b.style.left = Math.random() * 100 + "vw";
    b.style.background = getColor();

    decor.appendChild(b);

    gsap.fromTo(b,
      { y: window.innerHeight },
      { y: -200, duration: 4 + Math.random() * 2, repeat: -1 }
    );
  }

  let msg = document.createElement("h1");
  msg.innerText = "🎂 Happy Birthday Riya ❤️ 🎂";
  msg.style.position = "absolute";
  msg.style.top = "40%";
  msg.style.width = "100%";

  decor.appendChild(msg);

  gsap.from(msg, { scale: 0, duration: 0.8 });
}

function getColor() {
  const colors = ["#ff4d6d", "#4cc9f0", "#f72585", "#b5179e", "#7209b7"];
  return colors[Math.floor(Math.random() * colors.length)];
}


function startCountdown() {
  const screen = document.getElementById("countdownScreen");
  const numberEl = document.getElementById("countdownNumber");

  screen.classList.remove("hidden");

  let count = 10;

  function showNumber() {
    if (count === 0) {
      // transition to final page
      gsap.to(screen, {
        opacity: 0,
        duration: 1,
        onComplete: () => {
          screen.style.display = "none";
          showFinalPage();
        }
      });
      return;
    }

    numberEl.innerText = count;
    const sound = document.getElementById("countdownSound");
    sound.currentTime = 0;
    sound.play();

    gsap.fromTo(numberEl,
  { scale: 0.3, opacity: 0, filter: "blur(10px)" },
  { 
    scale: 2,
    opacity: 1,
    filter: "blur(0px)",
    duration: 0.6,
    ease: "power3.out",
    yoyo: true,
    repeat: 1
  }
);

    count--;
    setTimeout(showNumber, 1000);
  }

  showNumber();
}

function showFinalPage() {
  const finalPage = document.getElementById("finalPage");

  // zoom out previous screen
  gsap.to("#countdownScreen", {
    scale: 1.3,
    opacity: 0,
    duration: 1
  });

  finalPage.classList.remove("hidden");

  // cinematic entry
  gsap.fromTo(finalPage,
    { opacity: 0, scale: 0.9 },
    { 
      opacity: 1, 
      scale: 1, 
      duration: 1.5, 
      ease: "power4.out" 
    }
  );

  showPhotos();
  typeMessage();
  launchConfetti();


  setTimeout(() => {
  showSurprisePrompt();
}, 15000 );
}



function showPhotos() {
  const container = document.getElementById("photoContainer");

  const images = [
    "assets/Media (1).jpg",
    "assets/Media (2).jpg",
    "assets/Media (3).jpg",
    "assets/Media (4).jpg",
    "assets/Media (5).jpg",
    "assets/Media (6).jpg",
    "assets/Media (7).jpg",
    "assets/Media (8).jpg",
    "assets/Media (9).jpg",
    "assets/Media (10).jpg",
    "assets/Media (11).jpg",
    "assets/Media (12).jpg",
    "assets/Media (13).jpg",
    "assets/Media (14).jpg",
    "assets/Media (15).jpg",
    "assets/Media (16).jpg",
    "assets/Media (17).jpg",
    "assets/Media (18).jpg",
    "assets/Media (19).jpg",
    "assets/Media (20).jpg",
    "assets/Media (21).jpg",
    "assets/Media (22).jpg",
    "assets/Media (23).jpg",
    "assets/Media (24).jpg",
    "assets/Media (25).jpg",
    "assets/Media (26).jpg",
    "assets/Media (27).jpg",
    "assets/Media (28).jpg",
    "assets/Media (29).jpg",
   "assets/Media (30).jpg",
    "assets/Media (31).jpg",
    "assets/Media (32).jpg",
    "assets/Media (33).jpg",
    "assets/Media (34).jpg",
    "assets/Media (35).jpg",
    "assets/Media (36).jpg",
  ];

  images.forEach((src, i) => {
    let img = document.createElement("img");
    img.src = src;

    img.style.left = Math.random() * 80 + "vw";
    img.style.top = Math.random() * 60 + "vh";

    container.appendChild(img);

    gsap.from(img, {
      scale: 0,
      rotation: Math.random() * 360,
      delay: i * 0.3,
      duration: 0.8
    });


    gsap.to(img, {
  y: "+=20",
  x : "+=10",
  duration: 3,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});
  });
}

function typeMessage() {
  const text = "Riya ❤️\nYou are not just my best friend...\nYou are my safe place, my happiness, and one of the best things that ever happened to me.\n\nHappy Birthday ❤️";

  const messageEl = document.getElementById("message");

  let i = 0;

  function typing() {
    if (i < text.length) {
      messageEl.innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 40);
    }
  }

  typing();
}

function launchConfetti() {
  const duration = 3 * 1000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      spread: 70,
      origin: { y: 0.6 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}



function finish() {
  gsap.to(box, { opacity: 0, duration: 0.5 });

  // ⏳ Let birthday message stay
  setTimeout(() => {

    // 🎬 Smooth cinematic blur (PUT IT HERE 👇)
    gsap.fromTo("#app",
      { filter: "blur(0px) brightness(1)" },
      { filter: "blur(8px) brightness(0.5)", duration: 1 }
    );

    // small delay → then countdown
    setTimeout(() => {
      startCountdown();
    }, 7000);

  }, 6000);
}



const nextBtn = document.getElementById("nextBtn");

nextBtn.onclick = () => {

  // fade out final page
  gsap.to("#finalPage", {
    opacity: 0,
    duration: 1,
    onComplete: () => {
      document.getElementById("finalPage").style.display = "none";

      const screen = document.getElementById("messageScreen");
      screen.classList.remove("hidden");

      // cinematic entry
      gsap.fromTo(screen,
        { opacity: 0 },
        { opacity: 1, duration: 1.5 }
      );

      startDeepMessage();

        // 🎙 START VOICE NOTE
      voice.currentTime = 0;
      voice.play();

      // 🎵 LOWER BACKGROUND MUSIC
      gsap.to(music, {
        volume: 0.2,
        duration: 1
      });

      // 🎯 WHEN VOICE ENDS
      voice.onended = () => {
        gsap.to(music, {
          volume: 1,
          duration: 2,
           ease: "power2.out"
        });
          // ⏳ wait 10 seconds
    setTimeout(() => {
    showFinalPopup();
    }, 10000);


      };
    }
  });
};


function showFinalPopup() {
  const popup = document.getElementById("finalPopup");

  popup.classList.remove("hidden");

  gsap.fromTo(".popupBox",
    { scale: 0.5, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.6 }
  );
}

function startDeepMessage() {
  const text = `Riya ❤️

I don't think I say this enough…

But having you in my life has been one of the most beautiful things.

Through all the random conversations,
the laughs,
the small moments that no one else would understand…

You’ve always been there.

And honestly… that means everything to me.

I hope this year brings you everything you deserve,
because if anyone does…

it’s you.

Happy Birthday ❤️`;

  const el = document.getElementById("deepMessage");

  let i = 0;

  function type() {
    if (i < text.length) {
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 35);
    }
  }

  type();
}

function showSurprisePrompt() {
  const popup = document.getElementById("popupMessage");
  const btn = document.getElementById("nextBtn");

  popup.classList.remove("hidden");

  // popup entry
  gsap.fromTo(".popupBox",
    { scale: 0.5, opacity: 0 },
    { scale: 1, opacity: 1, duration: 0.6 }
  );

  // hide popup after 2 sec
  setTimeout(() => {
    gsap.to(popup, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        popup.style.display = "none";

        // 🎬 NOW reveal button
        btn.style.pointerEvents = "auto";

        gsap.to(btn, {
          opacity: 1,
          scale: 1.2,
          duration: 0.6,
          ease: "back.out(1.7)"
        });
      }
    });
  }, 10000);
}


showMeBtn.onclick = () => {
  const popup = document.getElementById("finalPopup");

  gsap.to(popup, {
    opacity: 0,
    duration: 0.5,
    onComplete: () => {
      popup.style.display = "none";

      const cozy = document.getElementById("cozyScreen");
      cozy.classList.remove("hidden");

      gsap.fromTo(cozy,
        { opacity: 0 },
        { opacity: 1, duration: 1 }
      );
    }
  });
};