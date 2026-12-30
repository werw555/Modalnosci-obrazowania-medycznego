// Tu js obsługuje quiz

// Odpowiedzi do pytań

const kluczOdpowiedzi = {
      q1: "Tak",
      q2: "Nie",
      q3: "Nie wiem",
      q4: "Nie",
      q5: "Nie",
      q6: "Tak",
      q7: "Tak",
      q8: "Nie wiem",
      q9: "Nie",
      q10: "Nie wiem"
    };

// Nasłuchiwanie na wysłanie formularza
document.getElementById("quizForm").addEventListener("submit", function(event) {
  event.preventDefault(); // Zatrzymuje przeładowanie strony

  let dobrze = 0;
  let zle = 0;

  // Sprawdzanie odpowiedzi
  for (let pytanie in kluczOdpowiedzi) {
    const zaznaczona = document.querySelector(`input[name="${pytanie}"]:checked`);
    
    if (zaznaczona && zaznaczona.value === kluczOdpowiedzi[pytanie]) {
      dobrze++;
    } else {
      zle++;
    }
  }

  // Wyświetlenie wyniku na stronie
  document.getElementById("wynikTekst").innerText = `Poprawne: ${dobrze}, Błędne: ${zle}`;

  // Ukrycie formularza

  document.getElementById("quizForm").style.display = "none";
  document.getElementById("sekcjaWyniku").style.display = "block";
  
  // Tu się wykres rysuje
  const ctx = document.getElementById("wykresQuizu");
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Poprawne', 'Błędne'],
      datasets: [{
        data: [dobrze, zle],
        backgroundColor: ['#4CAF50', '#F44336']
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    }
  });
});
