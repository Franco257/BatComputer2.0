document.addEventListener('DOMContentLoaded', () => {
    // --- GESTIONE LOGIN ---
    const loginScreen = document.getElementById('bat-login-screen');
    
    // Controlla se l'utente ha già effettuato l'accesso in questa sessione
    if (sessionStorage.getItem('bat-access') === 'granted') {
        if (loginScreen) loginScreen.style.display = 'none';
    }

    window.checkAccess = function() {
        const passField = document.getElementById('bat-pass');
        const msg = document.getElementById('login-msg');
        const password = passField.value.toLowerCase();

        if (password === "alfred") {
            msg.style.color = "#00ffcc";
            msg.innerText = "ACCESSO CONSENTITO. BENVENUTO, SIGNORE.";
            sessionStorage.setItem('bat-access', 'granted');
            
            setTimeout(() => {
                loginScreen.style.transition = "1.5s cubic-bezier(0.7, 0, 0.3, 1)";
                loginScreen.style.opacity = "0";
                loginScreen.style.transform = "scale(1.2)";
                setTimeout(() => {
                    loginScreen.style.display = "none";
                }, 1500);
            }, 1000);
        } else {
            msg.style.color = "#ff3333";
            msg.innerText = "ACCESSO NEGATO. CREDENZIALI ERRATE.";
            passField.value = "";
            // Effetto vibrazione errore
            loginScreen.querySelector('.login-box').classList.add('shake');
            setTimeout(() => {
                loginScreen.querySelector('.login-box').classList.remove('shake');
            }, 500);
        }
    };

    // --- FUNZIONI ESISTENTI ---
    // Orologio
    setInterval(() => {
        const clock = document.getElementById('bat-clock');
        if(clock) clock.innerText = new Date().toLocaleTimeString();
    }, 1000);

    // Bio-Dati Casuali
    setInterval(() => {
        const hr = document.getElementById('hr-val');
        const cpu = document.getElementById('cpu-val');
        if(hr) hr.innerText = Math.floor(Math.random() * (78 - 62) + 62);
        if(cpu) cpu.innerText = Math.floor(Math.random() * 25);
    }, 2000);

    // Messaggi Terminale
    const term = document.getElementById('terminal');
    const msgs = [
        "> Collegamento con Oracle stabilito...",
        "> Batmobile in standby nel settore 5...",
        "> Monitoraggio frequenze GCPD attivo...",
        "> Protocollo Knightfall non inizializzato.",
        "> Scansione perimetrale: NESSUNA MINACCIA."
    ];
    setInterval(() => {
        if(term) term.innerText = msgs[Math.floor(Math.random() * msgs.length)];
    }, 4000);
});