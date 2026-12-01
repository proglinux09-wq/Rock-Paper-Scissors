function playGame() {
  // Les scores sont dans playGame (et pas dans playRound) pour être
  // conservés d'une manche à l'autre, au lieu de repartir à 0 à chaque clic.
  let humanScore = 0;
  let computerScore = 0;

  // Choix au hasard : 0 = rock, 1 = paper, 2 = scissors.
  function getComputerChoice() {
    const choice = Math.floor(Math.random() * 3);
    if (choice === 0) return "rock";
    if (choice === 1) return "paper";
    return "scissors";
  }

  // --- Éléments de la page ---
  // textContent remplace tout le texte précédent d'un élément.
  // Chaque information a donc son propre élément, créé une seule fois ici.
  const body = document.body;
  const scoreDisplay = document.createElement("p"); // score en cours
  const roundResultDisplay = document.createElement("div"); // résultat de la dernière manche
  const winnerAnnouncement = document.createElement("p"); // annonce de la victoire
  body.appendChild(scoreDisplay);
  body.appendChild(roundResultDisplay);
  body.appendChild(winnerAnnouncement);

  // Score affiché dès le départ, pour que le joueur ne voie pas une page vide.
  scoreDisplay.textContent = `SCORE : Vous ${humanScore} | Ordinateur ${computerScore}`;

  // --- Boutons ---
  // createElement fabrique l'élément en mémoire, appendChild le place dans la page.
  // Les écouteurs sont installés une seule fois ici, jamais dans playRound :
  // sinon ils n'existeraient pas avant la première manche.
  const rockButton = document.createElement("button");
  rockButton.textContent = "Rock";
  rockButton.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    playRound("rock", computerChoice);
  });

  const paperButton = document.createElement("button");
  paperButton.textContent = "Paper";
  paperButton.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    playRound("paper", computerChoice);
  });

  const scissorsButton = document.createElement("button");
  scissorsButton.textContent = "Scissors";
  scissorsButton.addEventListener("click", () => {
    const computerChoice = getComputerChoice();
    playRound("scissors", computerChoice);
  });

  body.appendChild(rockButton);
  body.appendChild(paperButton);
  body.appendChild(scissorsButton);

  // Appelée à chaque clic. humanChoice vient du bouton cliqué.
  function playRound(humanChoice, computerChoice) {
    // Partie finie (5 points atteints) : on ignore les clics suivants.
    // Ce return bloque le jeu. L'annonce du gagnant est faite plus bas.
    if (humanScore === 5 || computerScore === 5) return;

    if (humanChoice === computerChoice) {
      // Égalité : personne ne marque (c'est pourquoi on compte des points
      // et non des manches, une manche peut ne rien changer au score).
      scoreDisplay.textContent = `SCORE : Vous ${humanScore} | Ordinateur ${computerScore}`;
      roundResultDisplay.textContent = `Égalité ! Vous avez tous les deux choisi ${humanChoice}.`;
    } else if (
      // Cas où le joueur gagne : pierre > ciseaux > feuille > pierre.
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      // On teste la victoire APRÈS avoir changé le score, sinon on lirait
      // l'ancienne valeur.
      if (humanScore === 5) {
        winnerAnnouncement.textContent = `Félicitations ! Vous avez gagné la partie avec un score de ${humanScore} à ${computerScore}.`;
      }
      scoreDisplay.textContent = `SCORE : Vous ${humanScore} | Ordinateur ${computerScore}`;
      roundResultDisplay.textContent = `Gagné ! ${humanChoice} bat ${computerChoice}.`;
    } else {
      // Tous les autres cas : l'ordinateur gagne la manche.
      computerScore++;
      if (computerScore === 5) {
        winnerAnnouncement.textContent = `Dommage ! L'ordinateur a gagné la partie avec un score de ${computerScore} à ${humanScore}.`;
      }
      scoreDisplay.textContent = `SCORE : Vous ${humanScore} | Ordinateur ${computerScore}`;
      roundResultDisplay.textContent = `Perdu ! ${computerChoice} bat ${humanChoice}.`;
    }
  }
}

// Lancement du jeu
playGame();