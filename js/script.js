document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("container");
    const leftCol = document.getElementById("leftCol");

    // Tariffe simulate per ogni sede
    const tariffeData = {
        fiumicino: [
            { title: "Tariffa Base", desc: "Accesso base settimanale" },
            { title: "Tariffa Premium", desc: "Accesso 24/7 e corsi illimitati" },
        ],
        casal: [
            { title: "Tariffa Standard", desc: "Accesso in orari di apertura" },
            { title: "Tariffa Gold", desc: "Accesso + personal trainer" },
            { title: "Tariffa VIP", desc: "Tutti i servizi + SPA" },
        ],
        trastevere: [
            { title: "Tariffa Basic", desc: "Accesso solo palestra" },
            { title: "Tariffa Plus", desc: "Accesso palestra + corsi" },
        ]
    };

    const fullName = {
        fiumicino: "Easy Fit Fiumicino",
        casal: "Easy Fit Casal Monastero",
        trastevere: "Easy Fit Trastevere"
    };

    let rightCol = null;

    function isMobile() {
        return window.innerWidth < 768;
    }

    function evidenziaCardSelezionata(sede) {
        leftCol.querySelectorAll(".studio-list__item").forEach(card => {
            const cardSede = card.getAttribute("data-sede");
            if (cardSede === sede) {
                card.classList.add("selected");
                card.classList.remove("dimmed");
                card.style.display = "flex"; // Assicura visibilità anche su mobile
            } else {
                card.classList.remove("selected");
                card.classList.add("dimmed");
                if (isMobile()) {
                    card.style.display = "none"; // Nasconde su mobile
                }
            }
        });
    }

    function showTariffe(sede) {
        if (rightCol) {
            rightCol.remove();
        }

        evidenziaCardSelezionata(sede);

        rightCol = document.createElement("div");
        rightCol.id = "rightCol";
        rightCol.className = "d-flex flex-column gap-3";
        rightCol.style.flex = "1";
        rightCol.style.minWidth = "350px";
        rightCol.style.display = "flex";

        // Bottone chiudi
        const btnChiudi = document.createElement("button");
        btnChiudi.id = "closeTariffeBtn";
        btnChiudi.className = "btn btn-outline-secondary";
        btnChiudi.textContent = "Chiudi tariffe";
        btnChiudi.style.color = "black";
        btnChiudi.style.borderColor = "black";
        btnChiudi.addEventListener("click", () => {
            nascondiTariffe();
        });
        rightCol.appendChild(btnChiudi);

        // Titolo palestra
        const nomePalestra = document.createElement("h5");
        nomePalestra.className = "fw-bold mb-3";
        nomePalestra.style.color = "black";
        nomePalestra.textContent = fullName[sede] || "Palestra";
        rightCol.appendChild(nomePalestra);

        // Aggiunta tariffe
        const tariffe = tariffeData[sede] || [];
        tariffe.forEach(tariffa => {
            const card = document.createElement("li");
            card.className = "studio-list__item card-hover";
            card.style.cursor = "pointer";
            card.innerHTML = `
                <div class="card-body">
                    <h6 class="card-title fw-bold">${tariffa.title}</h6>
                    <p class="card-text small text-muted">${tariffa.desc}</p>
                </div>
            `;

            card.addEventListener("click", () => {
                apriModal(tariffa.title, sede);
            });

            rightCol.appendChild(card);
        });

        container.appendChild(rightCol);
        container.classList.add("vertical");
    }

    function nascondiTariffe() {
        if (rightCol) {
            rightCol.remove();
            rightCol = null;
        }

        container.classList.remove("vertical");

        leftCol.querySelectorAll(".studio-list__item").forEach(card => {
            card.classList.remove("selected", "dimmed");
            card.style.display = "flex";
        });
    }

    // Nuova funzione aggiornata per aprire la modale corretta
    function apriModal(tariffaTitle, sede) {
        const modalEl = document.getElementById('modalWizard');
        const modalTitle = modalEl.querySelector('.modal-title');

        modalTitle.textContent = `Iscrizione per ${tariffaTitle} - ${fullName[sede]}`;

        const modal = new bootstrap.Modal(modalEl);
        modal.show();
    }

    // Listener sui bottoni "Tutte le tariffe"
    leftCol.querySelectorAll(".all-tariffe-btn").forEach(button => {
        button.addEventListener("click", (e) => {
            e.stopPropagation();
            const sede = button.getAttribute("data-sede");
            showTariffe(sede);
        });
    });

    // Submit form modale
    const form = document.getElementById('iscrizioneForm');
    if(form){
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const nome = e.target.nome.value.trim();
            const cognome = e.target.cognome.value.trim();
            const email = e.target.email.value.trim();

            // Puoi aggiungere validazioni

            console.log("Invio iscrizione:", { nome, cognome, email });

            alert("Iscrizione inviata con successo!");

            // Chiudi modale
            const modalEl = document.getElementById('modalWizard');
            const modal = bootstrap.Modal.getInstance(modalEl);
            if(modal) modal.hide();

            // Reset form
            form.reset();
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
  const steps = document.querySelectorAll(".wizard-step");
  const navLinks = document.querySelectorAll(".wizard__nav .nav-link");
  const prevBtn = document.getElementById("prevStepBtn");
  const nextBtn = document.getElementById("nextStepBtn");
  let currentStep = 0;

  function updateWizard() {
    steps.forEach((step, i) => {
      step.classList.toggle("active", i === currentStep);
      step.classList.toggle("d-none", i !== currentStep);
      navLinks[i].classList.toggle("active", i === currentStep);
    });

    prevBtn.disabled = currentStep === 0;
    nextBtn.textContent = currentStep === steps.length - 1 ? "Invia" : "Continua";

    const progressBar = document.getElementById("wizardProgressBar");
const progressPercent = (currentStep / (steps.length - 1)) * 100;
progressBar.style.width = `${progressPercent}%`;

  }

  prevBtn.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      updateWizard();
    }
  });

nextBtn.addEventListener("click", () => {
  // Prendi lo step corrente visibile
  const step = steps[currentStep];
  
  // Trova tutti i campi obbligatori visibili (required e visibili)
  const inputsObbligatori = [...step.querySelectorAll('input[required], select[required], textarea[required]')]
    .filter(input => input.offsetParent !== null);

  // Controlla che tutti siano validi
  const tuttiValidi = inputsObbligatori.every(input => input.checkValidity());

  if (!tuttiValidi) {
    // Se non validi, mostra messaggi di errore su ogni input non valido
    inputsObbligatori.forEach(input => input.reportValidity());
    return; // blocca il passaggio allo step successivo
  }

  // Se tutti validi, passa allo step successivo
  if (currentStep < steps.length - 1) {
    currentStep++;
    updateWizard();
  } else {
    console.log("Invio form o azione finale");
  }
});


  updateWizard(); // inizializza il wizard allo step 0
});
