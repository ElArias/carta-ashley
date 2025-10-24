// -----------------------------
// script.js (con ramo y partículas corregidas)
// -----------------------------

// Mensajes cortos
function showMessage(num){
  const msg = document.getElementById('message');
  if(!msg) return;
  msg.style.opacity = '0';
  msg.className = '';
  setTimeout(()=>{
    if(num===1){
      msg.textContent = "Cuando pienso en ti, me doy cuenta de que no eres solo alguien que conocí… eres una de esas personas que llegan sin aviso, pero dejan huellas imposibles de borrar.";
      msg.classList.add('tipo1');
    } else if(num===2){
      msg.textContent = "Cuando hablo contigo, todo se siente más ligero. Me das paz incluso cuando todo está revuelto.";
      msg.classList.add('tipo2');
    } else {
      msg.textContent = "Mi promesa no necesita palabras grandes, solo quiero que sepas que siempre tendrás alguien que te admire, te respete y nunca te abandone.";
      msg.classList.add('tipo3');
    }
    msg.style.opacity = '1';
    setTimeout(()=>{ msg.style.opacity='0'; }, 7000);
    setTimeout(()=>{ msg.scrollIntoView({behavior:'smooth', block:'nearest'}); }, 120);
  }, 180);
}


// -----------------------------
// showSecretLetter: escribe carta + firma + ramo envuelto
// -----------------------------
function showSecretLetter(container){
  container.className = "secret-letter";
  container.innerHTML = "";

  const text = `Ashley… a veces me cuesta expresar con palabras todo lo que siento por ti, pero cada día me doy cuenta de lo increíble que eres. Admiro tu fuerza y la manera en que enfrentas la vida aun cuando todo parece en contra.

Me impresiona tu capacidad de comprensión y aceptación. A pesar de mis limitaciones, me has recibido tal como soy, con paciencia y apoyo, haciendo que me sienta valorado y acompañado. Eso me inspira a ser mejor cada día.

Eres belleza, resiliencia y luz. Cada gesto, cada sonrisa y cada palabra tuya me recuerda que la vida puede ser mágica aun con desafíos. Gracias a ti, siento que todo es más posible.

Quiero que sepas que siempre estaré aquí para ti; no podría hacerte daño ni dejarte sola. Te has vuelto alguien que quiero cuidar y acompañar, alguien que llena mi mundo de calidez y significado.

Gracias por tu luz, tu fortaleza y tu comprensión. Por enseñarme que la verdadera conexión va más allá de las palabras y por permitirme ser parte de lo que sientes. Lo que siento por ti no es solo cariño… es admiración, respeto profundo y un deseo sincero de verte feliz siempre.

Cada vez que pienso en ti, sé que has dejado una marca imborrable en mi vida. Solo espero poder demostrarte, aunque sea un poco, todo lo que significas para mí.

Y si algún día decides alejarte o irte, quiero que sepas que jamás te olvidaré.`;

  // Máquina de escribir
  let i = 0;
  function typeWriter(){
    if(i < text.length){
      container.innerHTML += text.charAt(i) === "\n" ? "<br><br>" : text.charAt(i);
      i++;
      setTimeout(typeWriter, 30);
    } else {
      // Firma
      const sig = document.createElement("div");
      sig.className = "signature";
      sig.textContent = "Att: Juan";
      container.appendChild(sig);

      // --- INICIO: Ramo de Flores ---
        
      // Contenedor principal del ramo
      const ramoContainer = document.createElement("div");
      ramoContainer.className = "ramo-container";
      
      // 1. Envoltura (el papel)
      const envoltura = document.createElement("div");
      envoltura.className = "envoltura";
      // Partes de la envoltura para un look más "doblado"
      envoltura.innerHTML = '<div class="envoltura-papel-izq"></div><div class="envoltura-papel-der"></div>';
      ramoContainer.appendChild(envoltura);

      // 2. Contenedor para todas las flores
      const flores = document.createElement("div");
      flores.className = "flores";
      ramoContainer.appendChild(flores);

      const numFlores = 9; // Un número impar suele verse mejor
      const anguloBase = 15; // Inclinación de las flores exteriores

      for (let j = 0; j < numFlores; j++) {
          // Contenedor para una flor + tallo
          const florTallo = document.createElement("div");
          florTallo.className = "flor-tallo-container";

          // Asignar variables CSS para posición y animación
          const angulo = (j - (numFlores - 1) / 2) * anguloBase; // e.g., -4*15, ... 0, ... 4*15
          const altura = 70 + Math.random() * 30; // Altura variable
          const retraso = j * 120; // Retraso escalonado

          florTallo.style.setProperty('--angulo', `${angulo}deg`);
          florTallo.style.setProperty('--altura', `${altura}px`);
          florTallo.style.setProperty('--retraso-animacion', `${retraso}ms`);

          // 3. El tallo
          const tallo = document.createElement("div");
          tallo.className = "tallo";
          
          // 4. Hojas (añadir 1 o 2 hojas por tallo)
          const hoja1 = document.createElement("div");
          hoja1.className = "hoja hoja-1";
          tallo.appendChild(hoja1);
          
          if (Math.random() > 0.5) { // Aleatoriamente, una segunda hoja
               const hoja2 = document.createElement("div");
               hoja2.className = "hoja hoja-2";
               tallo.appendChild(hoja2);
          }
          florTallo.appendChild(tallo);

          // 5. La flor (con sus pétalos)
          const flor = document.createElement("div");
          flor.className = "flor";
          
          // Crear pétalos (CSS se encargará de posicionarlos)
          // 5 pétalos + 1 centro
          let petalosHTML = '<div class="centro-flor"></div>';
          for (let p = 1; p <= 5; p++) {
              petalosHTML += `<div class="petalo petalo-${p}"></div>`;
          }
          flor.innerHTML = petalosHTML;
          florTallo.appendChild(flor);

          // Añadir la flor completa al contenedor de flores
          flores.appendChild(florTallo);
      }

      // 6. Cinta (para "atar" el ramo)
      const cinta = document.createElement("div");
      cinta.className = "cinta";
      cinta.innerHTML = '<div class="cinta-lazo-izq"></div><div class="cinta-lazo-der"></div>';
      ramoContainer.appendChild(cinta);

      // Añadir el ramo completo a la carta
      container.appendChild(ramoContainer);
      
      // Asegurar que el ramo entre en vista
      setTimeout(()=> {
          ramoContainer.scrollIntoView({behavior:'smooth', block:'end'});
      }, 500); // Dar tiempo a que la animación de escritura termine

      // --- FIN: Ramo de Flores ---

    }
  }

  typeWriter();
  // fin showSecretLetter
}


// -----------------------------
// showMainMessage (contraseña y abrir)
// -----------------------------
function showMainMessage(){
  const mainMsg = document.getElementById("mainMessage");
  if(!mainMsg) return;
  mainMsg.innerHTML = "";
  mainMsg.style.opacity = "1";

  const passwordPrompt = document.createElement("div");
  passwordPrompt.className = "password-prompt";
  passwordPrompt.innerHTML = `
    🔒 Esta carta es privada.<br>
    Ingresa la contraseña para desbloquearla.
    Si no te la sabes, pídesela a quien te hizo esta carta:<br>
    <input type="password" id="passInput" placeholder="Contraseña" />
    <button id="passBtn" class="pass-btn">Abrir</button>
    <p id="passMsg" class="pass-msg"></p>
  `;
  mainMsg.appendChild(passwordPrompt);

  const passInput = passwordPrompt.querySelector('#passInput');
  const passBtn = passwordPrompt.querySelector('#passBtn');
  const passMsg = passwordPrompt.querySelector('#passMsg');
  const correctPass = "Juan te quiere mucho<3";

  passBtn.onclick = () => {
    if(passInput.value === correctPass){
      mainMsg.innerHTML = "";
      const cartaDiv = document.createElement("div");
      cartaDiv.className = "secret-letter";
      mainMsg.appendChild(cartaDiv);
      showSecretLetter(cartaDiv);
    } else {
      passMsg.textContent = "Intenta de nuevo, la carta es solo para ti❤️";
      passInput.value = "";
      passInput.focus();
    }
  };

  passInput.addEventListener("keypress", function(e){
    if(e.key === "Enter") passBtn.click();
  });
}


// -----------------------------
// Música (botón seguro)
// -----------------------------
const music = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicToggle');
let isPlaying = false;

if(musicBtn){
  musicBtn.addEventListener('click', ()=>{
    if(!music) {
      console.warn("No se encontró elemento de audio con id 'bgMusic'.");
      return;
    }
    if(!isPlaying){
      music.play().catch(err=>{
        console.log("Reproducción bloqueada (autoplay). Haz clic directamente para iniciar.", err);
      });
      musicBtn.textContent = "⏸ Pausar música";
      isPlaying = true;
    } else {
      music.pause();
      musicBtn.textContent = "🎵 Reproducir música";
      isPlaying = false;
    }
  });
}


// -----------------------------
// Partículas ultra mágicas (background)
// -----------------------------
(function createParticles(){
  const colors = ["#FFD700", "#FF69B4", "#FFC0CB", "#FFDAB9"];
  const total = 60;
  for(let i=0;i<total;i++){
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random()*4 + 3;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.background = colors[Math.floor(Math.random()*colors.length)];
    p.style.left = Math.random()*100 + "vw";
    p.style.top = Math.random()*100 + "vh";

    // --- ¡AQUÍ ESTÁ LA LÍNEA CORREGIDA! ---
    p.style.setProperty('--randX', Math.random()); 

    const dur = 30 + Math.random()*30; // 30-60s
    const pulse = 9 + Math.random()*6; // 9-15s
    p.style.animationDuration = `${dur}s, ${pulse}s`;
    p.style.animationDelay = `${Math.random()*5}s, ${Math.random()*5}s`;

    document.body.appendChild(p);
  }

})();
