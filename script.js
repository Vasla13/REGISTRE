const dbArchives = [
    { code: "PR-78-001", date: "14/03/1978", status: "Classé", title: "Motif géométrique récurrent (Secteur B)", desc: "Apparition répétée d'un symbole hexagonal gravé sur diverses infrastructures publiques du Secteur B. Les relevés topographiques montrent que les points d'apparition forment eux-mêmes un motif régulier. Aucune revendication. Le phénomène s'est arrêté brusquement après 3 mois.", image: "img/scan-topo-04.jpg" },
    { code: "PR-79-042", date: "22/09/1979", status: "En cours", title: "Activité nocturne Zone Industrielle 4", desc: "Un hangar désaffecté montre des pics de consommation électrique entre 03h00 et 03h14 tous les mardis. Les rapports d'inspection physique sont vierges. Un survol par drone de reconnaissance a été programmé, mais la bande d'enregistrement a été démagnétisée. L'observation est maintenue.", image: "img/hangar-nuit.jpg" },
    { code: "PR-81-112", date: "05/01/1981", status: "Suspendu", title: "Déplacement inexpliqué d'inventaire lourd", desc: "Plusieurs blocs de béton de 2 tonnes servant de barrières ont été déplacés de 4 mètres vers le nord-ouest durant la nuit, sans traces de machinerie lourde. Phénomène localisé près des archives départementales.", image: "img/traces-sol.jpg" },
    { code: "PR-82-019", date: "11/06/1982", status: "Actif", title: "Témoignages de bourdonnement basse fréquence", desc: "Série de rapports citoyens signalant un bourdonnement à 24Hz continu dans les fondations de plusieurs immeubles résidentiels. Le son s'arrête si l'on tente de l'enregistrer avec du matériel de calibrage. Équipements analogiques standard non affectés.", image: "img/analyse-spectrale.jpg" },
    { code: "PR-83-088", date: "30/11/1983", status: "Classé", title: "Silhouette non-identifiée sur pellicule", desc: "Les caméras de sécurité automatiques d'une sous-station électrique capturent une silhouette statique tous les 28 jours. Les traits sont flous, évoquant un défaut d'exposition, mais le défaut se déplace entre les caméras.", image: "img/polaroid-flou.jpg" },
    { code: "PR-84-204", date: "17/04/1984", status: "Actif", title: "Altération spontanée de documents d'archives", desc: "Plusieurs dossiers papier concernant l'urbanisme des années 50 ont vu des paragraphes entiers remplacés par des suites de chiffres. Fichier numérique de sauvegarde corrompu : 'rapport_final.pdf'.\n\nNOTE DE L'ARCHIVISTE : Impossible de restaurer. En cas de blocage terminal, utiliser le protocole de forçage 8492.", image: "img/archive-alteree.jpg" },
    { code: "PR-85-003", date: "02/02/1985", status: "En cours", title: "Apparition de symboles sur infrastructure", desc: "Traces de craie industrielle apparaissant dans les sous-sols techniques. Les symboles ne correspondent à aucune norme électrique ou de plomberie. Un agent d'entretien a signalé se sentir 'observé' près du motif principal.", image: "img/symbole-craie.jpg" },
    { code: "PR-87-091", date: "19/08/1987", status: "Classé", title: "Écart de synchronisation horloges", desc: "Toutes les horloges mécaniques du bloc administratif B perdent exactement 3 minutes et 14 secondes tous les lundis. Les horloges à quartz ne sont pas affectées. Remplacements effectués.", image: "img/mecanisme-horloge.jpg" },
    { code: "PR-88-144", date: "24/10/1988", status: "Suspendu", title: "Localisation erratique véhicule", desc: "Le véhicule de fonction 33-A est retrouvé garé dans des impasses sans issue, moteur chaud, alors que les clés sont sous clef. Compteur kilométrique inchangé.", image: "img/registre-km.jpg" },
    { code: "PR-89-022", date: "09/01/1989", status: "Actif", title: "Enregistrement audio : voix superposées", desc: "Lors du formatage de routine des bandes magnétiques, une conversation étouffée est audible en bruit de fond. La langue est inconnue.\n\n[Métadonnée système - Dernière modification de la fiche : 2024-11-12T03:14:00Z]", image: "img/The Last of us Clicker sound.mp3" }
];

const navBtns = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.view-section');
const listContainer = document.getElementById('archive-list');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('archive-modal');
const closeModalBtn = document.getElementById('close-modal');
const cmdInput = document.getElementById('cmd-input');
const terminalOutput = document.getElementById('terminal-output');
const terminalWindow = document.getElementById('terminal-window');
const bootOverlay = document.getElementById('boot-overlay');
const bootLines = document.getElementById('boot-lines');

const bootSequence = [
    'Initialisation du noeud ST-03...',
    'Vérification des tables d’archives...',
    'Montage du canal secondaire...',
    'Restauration des index partiels...',
    'Interface locale disponible.'
];

function playBootSequence() {
    if (!bootOverlay || !bootLines) return;

    let i = 0;
    const interval = setInterval(() => {
        const line = document.createElement('div');
        line.textContent = bootSequence[i];
        bootLines.appendChild(line);
        i++;

        if (i >= bootSequence.length) {
            clearInterval(interval);
            setTimeout(() => {
                bootOverlay.classList.add('hidden');
            }, 700);
        }
    }, 320);
}

navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        navBtns.forEach(b => b.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.getAttribute('data-target')).classList.add('active');
    });
});

function renderList(data) {
    if (!listContainer) return;
    listContainer.innerHTML = '';

    data.forEach(item => {
        const div = document.createElement('div');
        div.className = 'archive-item';
        div.innerHTML = `
            <span class="item-code">${item.code}</span>
            <span class="item-title">${item.title}</span>
            <span class="item-status">${item.status}</span>
        `;
        div.addEventListener('click', () => showDetail(item));
        listContainer.appendChild(div);
    });
}

function showDetail(item) {
    document.getElementById('modal-title').innerText = `DOSSIER : ${item.code}`;
    document.getElementById('modal-meta').innerHTML = `
        <span><strong>Date d'entrée :</strong> ${item.date}</span>
        <span><strong>Statut actuel :</strong> ${item.status}</span>
    `;
    document.getElementById('modal-subtitle').innerText = item.title;
    document.getElementById('modal-desc').innerHTML = item.desc.replace(/\n/g, '<br>');

    const photoContainer = document.getElementById('modal-photo');
    const modalHelp = document.querySelector('.modal-help');
    if (item.image) {
        if (item.image.toLowerCase().endsWith('.mp3')) {
            photoContainer.innerHTML = '<audio controls autoplay loop style="width: 100%;"><source src="' + item.image + '" type="audio/mpeg"></audio>';
            if (modalHelp) modalHelp.style.display = 'none';
        } else {
            photoContainer.innerHTML = `<img src="${item.image}" alt="Pièce jointe ${item.code}" id="clickable-modal-img">`;
            if (modalHelp) modalHelp.style.display = 'block';
        }
    } else {
        photoContainer.innerHTML = `[IMAGE NON DISPONIBLE OU CORROMPUE]`;
        if (modalHelp) modalHelp.style.display = 'none';
    }

    modal.classList.remove('hidden');
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => modal.classList.add('hidden'));
}

if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });
}

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        renderList(
            dbArchives.filter(item =>
                item.code.toLowerCase().includes(term) ||
                item.title.toLowerCase().includes(term)
            )
        );
    });
}

renderList(dbArchives);
playBootSequence();

function appendTerminalLine(html) {
    terminalOutput.innerHTML += `<div>${html}</div>`;
    terminalWindow.scrollTop = terminalWindow.scrollHeight;
}

function appendSystemBurst(lines, callback) {
    let index = 0;
    const interval = setInterval(() => {
        appendTerminalLine(lines[index]);
        index++;
        if (index >= lines.length) {
            clearInterval(interval);
            if (callback) callback();
        }
    }, 170);
}

if (cmdInput) {
    cmdInput.addEventListener('keydown', function(e) {
        if (e.key !== 'Enter') return;

        const rawCmd = this.value.trim();
        const cmd = rawCmd.toLowerCase();
        this.value = '';

        appendTerminalLine(`> ${rawCmd}`);

        if (cmd === 'help') {
            appendTerminalLine(`<span style="color:var(--text-dim)">Commandes : help, status, list, clear. Accès restreint : nécessite code de forçage.</span>`);
        } else if (cmd === 'clear') {
            terminalOutput.innerHTML = '';
        } else if (cmd === 'status') {
            appendTerminalLine(`<span style="color:var(--text-dim)">Station 03 opérationnelle. Mode archivage. Surveillance distante indisponible.</span>`);
        } else if (cmd === 'list') {
            appendTerminalLine(`<span style="color:var(--text-dim)">Veuillez utiliser l'interface de la Base de Données.</span>`);
        } else if (cmd === '8492') {
            cmdInput.disabled = true;
            document.body.classList.add('freeze-flash');

            setTimeout(() => {
                document.body.classList.remove('freeze-flash');
            }, 250);

            appendSystemBurst([
                `<span style="color:var(--alert-red); font-weight:bold;">[ALERTE SYSTÈME] CODE DE FORÇAGE DÉTECTÉ.</span>`,
                `<span style="color:#f0b35a;">[AUTH OVERRIDE] validation locale acceptée.</span>`,
                `<span style="color:#f0b35a;">[ROUTAGE] redirection vers nœud isolé en cours...</span>`
            ], () => {
                let glitchCount = 0;
                const glitchInterval = setInterval(() => {
                    const randomHex = Math.random().toString(16).slice(2, 10).toUpperCase();
                    const randomMem = Math.random().toString(16).slice(2, 6).toUpperCase();
                    appendTerminalLine(`<span style="color:#555; font-size:12px;">0x${randomHex} - OVERRIDE MEM BLOCK [${randomMem}] ... OK</span>`);
                    glitchCount++;

                    if (glitchCount > 28) {
                        clearInterval(glitchInterval);
                        appendTerminalLine(`<span style="color:white; font-weight:bold;">REDIRECTION VERS NŒUD CACHÉ...</span>`);
                        setTimeout(() => {
                            window.location.href = 'backdoor.html';
                        }, 550);
                    }
                }, 55);
            });
        } else if (cmd !== '') {
            appendTerminalLine(`<span style="color:var(--alert-red)">Commande non reconnue ou accès refusé.</span>`);
        }
    });
}
