// MUOKKAA LIIKKEITÄ JA KUVIA TÄSTÄ.
// image: kuvan polku, esim. "kuvat/oma-kuva.jpg" tai "kuvat/oma-kuva.png".
// Voit käyttää samaa kuvaa useammassa luukussa.
const exercises = [
  { name: "Punnerrukset", amount: "10 punnerrusta", image: "liikkeet/punnerrus.jpg" },
  { name: "Hypyt", amount: "30 hyppyä", image: "liikkeet/hyppy.jpg.jpg" },
  { name: "Vatsarutistukset", amount: "20 vatsarutistusta", image: "liikkeet/vatsarutistus.jpg.jpg" },
  { name: "Kyykyt", amount: "20 kyykkyä", image: "liikkeet/kyykky.jpg.jpg" },
  { name: "Selännostot", amount: "20 selännostoa", image: "liikkeet/selännosto.jpg.jpg" },
  { name: "Burpeet", amount: "10 burpeeta", image: "liikkeet/burpee.jpg.jpg" },
  { name: "Pyöritykset", amount: "10 käsien, hartioiden ja pään pyöritystä", image: "liikkeet/hartioidenpyörittely.jpg" },
  { name: "Lankku", amount: "20 sekuntia", image: "liikkeet/lankku.jpg.jpg" },
  { name: "Varpaille nousut", amount: "20 varpaille nousua", image: "liikkeet/varpaillenousu.jpg.jpg" },
  { name: "Polvihypyt", amount: "20 polvihyppyä", image: "liikkeet/polvihyppy.jpg.jpg" },
  { name: "Lapsiasento", amount: "30 sekuntia", image: "liikkeet/lapsenlepoasento.jpg.jpg" },
  { name: "Päävenytys", amount: "15 sekuntia per puoli", image: "liikkeet/päänvenytys.jpg.jpg" },
  { name: "Selänpyöristykset", amount: "10 selänpyöristystä", image: "liikkeet/selänpyöristys.jpg.jpg" },
  { name: "Seinäistuminen", amount: "30 sekuntia", image: "liikkeet/seinäistuminen.jpg.jpg" },
  { name: "Ylöspäin katsova koira", amount: "30 sekuntia", image: "liikkeet/ylöspäinkatsovakoira.jpg.jpg" },
  { name: "Supermies", amount: "30 sekuntia", image: "liikkeet/superman.jpg.jpg" },
  { name: "Tasapaino", amount: "20 sekuntia per jalka", image: "liikkeet/tasapaino.jpg.jpg" },
  { name: "Pulssaavat varvaskosketukset", amount: "20 toistoa", image: "liikkeet/varpaankosketukset.jpg.jpg" },
  { name: "Kylkilankku", amount: "20 sekuntia per puoli", image: "liikkeet/sivulankku.jpg.jpg" },
  { name: "Lantionnostot", amount: "20 lantionnostoa", image: "liikkeet/lantionnosto.jpg.jpg" },
  { name: "Lonkan koukistajan venytys", amount: "20 sekuntia per puoli", image: "liikkeet/lonkankoukistaja.jpg.jpg" },
  { name: "Tanssihetki", amount: "20 sekuntia", image: "liikkeet/tanssihetki.jpg.jpg" },
  { name: "Kissalehmä", amount: "20 toistoa", image: "liikkeet/kissalehmä.jpg.jpg" },
  { name: "Hyvää joulua!", amount: "Rauhallista joulunaikaa ja iloa alkavaan vuoteen!", image: "liikkeet/hyvää.jpg" }
];

// Numerot ovat satunnaisessa mutta pysyvässä järjestyksessä.
// Vaihda taulukon järjestystä, jos haluat uuden luukkuasettelun.
const doorOrder = [7, 19, 2, 14, 23, 5, 11, 1, 21, 9, 16, 4, 18, 12, 24, 6, 3, 20, 10, 22, 8, 15, 13, 17];
const STORAGE_KEY = "jumppajoulukalenteri-v1";
const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
const opened = new Set(saved.opened || []);
const completed = new Set(saved.completed || []);
const doors = document.getElementById('doors');
const dialog = document.getElementById('exerciseDialog');
const now = new Date();
const isDecember = now.getMonth() === 11;
const today = isDecember ? now.getDate() : null;
let activeDay = null;

// Esittelytilassa kaikki luukut ovat avattavissa myös muina kuukausina.
// Muuta falseksi, jos haluat rajoittaa avaamisen joulukuun päivämäärän mukaan.
const DEMO_MODE = true;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ opened: [...opened], completed: [...completed] }));
}
function updateProgress() {
  document.getElementById('progressText').textContent = `${completed.size} / 24 tehty`;
  document.getElementById('progressFill').style.width = `${completed.size / 24 * 100}%`;
}
function renderDoors() {
  doors.innerHTML = '';
  doorOrder.forEach((day, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = day;
    button.className = `door ${index % 2 ? 'green' : 'red'}`;
    button.setAttribute('aria-label', `Avaa luukku ${day}`);
    if (day === today) button.classList.add('today');
    if (opened.has(day)) button.classList.add('open');
    button.addEventListener('click', () => {
      if (!DEMO_MODE && (!isDecember || day > today)) {
        alert('Tämä luukku avautuu vasta ' + day + '. joulukuuta!');
        return;
      }
      opened.add(day);
      save();
      button.classList.add('open');
      showExercise(day);
    });
    doors.append(button);
  });
}

function showExercise(day) {
  activeDay = day;
  const exercise = exercises[day - 1];
  document.getElementById('dayLabel').textContent = `LUUKKU ${day}`;
  document.getElementById('exerciseTitle').textContent = exercise.name;
  document.getElementById('exerciseCount').textContent = exercise.amount;
  // Vaihda kuvan tiedostopolku exercises-taulukossa.
  const art = document.getElementById('exerciseArt');
  art.innerHTML = '';
  const image = document.createElement('img');
  image.src = exercise.image;
  image.alt = exercise.name;
  art.append(image);
  const done = document.getElementById('doneButton');
  done.textContent = completed.has(day) ? '✓ Tehty!' : '✓ Merkitse tehdyksi';
  done.disabled = completed.has(day);
  dialog.showModal();
}
document.getElementById('doneButton').addEventListener('click', () => {
  completed.add(activeDay);
  save();
  updateProgress();
  dialog.close();
});
document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
if (!isDecember) document.getElementById('hint').textContent = 'Esittelytila: voit avata kaikki luukut. Joulukuussa päivän luukku korostuu kultaisella reunuksella.';
renderDoors();
updateProgress();
