function aktualizujKolumne(numerKolumny) {
  const wybranyKlucz = document.getElementById('metoda' + numerKolumny).value;
  const metoda = daneMedyczne[wybranyKlucz];

  document.getElementById('nazwa' + numerKolumny).textContent = metoda.nazwa;
  document.getElementById('promieniowanie' + numerKolumny).textContent = metoda.promieniowanie;
  document.getElementById('zastosowanie' + numerKolumny).textContent = metoda.zastosowanie;

  const imgElement = document.getElementById('obraz' + numerKolumny);
  imgElement.src = "obrazy/" + metoda.obraz;
  imgElement.alt = "obrazy/" + metoda.nazwa;
}


document.getElementById('metoda1').addEventListener('change', function() {
  aktualizujKolumne(1);
});

document.getElementById('metoda2').addEventListener('change', function() {
  aktualizujKolumne(2);
});


aktualizujKolumne(1);
aktualizujKolumne(2);
