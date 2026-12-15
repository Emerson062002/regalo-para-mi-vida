const intro = document.getElementById('intro');
const content = document.getElementById('content');
const openLetter = document.getElementById('openLetter');
const envelope = intro.querySelector('.envelope');
const buttonStage = document.querySelector('.button-stage');
const song = document.getElementById('birthdaySong');
const musicToggle = document.getElementById('musicToggle');
const gallery = document.getElementById('gallery');
const emptyGallery = gallery.querySelector('.empty-gallery');
const attemptHint = document.getElementById('attemptHint');

const maxAttempts = 5;
const photoCount = 100;
const photoExtensions = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'avif', 'svg'];
const photoCaptions = [
  'Desde que llegaste, los días guardan un poquito más de luz.',
  'Tu forma de sonreír convierte cualquier momento en un recuerdo.',
  'Hay instantes sencillos que se vuelven tesoros cuando estás en ellos.',
  'Que la vida te devuelva toda la alegría que compartes.',
  'A tu lado, hasta lo cotidiano tiene algo especial.',
  'Tu alegría deja huellas bonitas en quienes te queremos.',
  'Este recuerdo me recuerda cuánto vale tenerte cerca.',
  'Eres de esas personas que hacen sentir bonito el corazón.',
  'Que nunca te falten motivos para brillar a tu manera.',
  'Un momento pequeño, guardado como un tesoro inmenso.',
  'Tu cariño hace más cálidos todos los lugares.',
  'Ojalá pudieras ver lo especial que eres para quienes te rodean.',
  'Cada etapa contigo suma una historia que vale la pena guardar.',
  'Tu risa siempre encuentra la forma de alegrar el día.',
  'Me encanta que hasta una foto pueda devolver tanta felicidad.',
  'Que tus sueños siempre encuentren caminos para florecer.',
  'Los mejores recuerdos se quedan cerquita del corazón.',
  'Tu esencia hace inolvidable cada instante compartido.',
  'Por muchos días llenos de abrazos, risas y momentos así.',
  'Qué bonito coincidir contigo en esta historia.',
  'En este recuerdo vive un pedacito de toda la alegría que nos das.',
  'Hay personas que iluminan sin siquiera intentarlo; tú eres una.',
  'Que la vida te sorprenda tan bonito como tú sorprendes a los demás.',
  'Cada foto guarda un instante; esta guarda mucho cariño.',
  'Tienes un talento único para hacer especial lo sencillo.',
  'Este día merece quedarse para siempre en un rincón feliz.',
  'Tu presencia siempre suma algo lindo a cada recuerdo.',
  'Que cada nuevo capítulo te acerque a todo lo que sueñas.',
  'Un instante contigo basta para recordarme lo afortunados que somos.',
  'Que hoy y siempre te rodeen personas que te quieran bonito.',
  'Tu corazón merece todas las cosas lindas que la vida puede dar.',
  'Una imagen, mil sonrisas y un recuerdo para siempre.',
  'Gracias por regalar momentos que dan ganas de volver a vivir.',
  'Tienes esa luz propia que hace más bonito el camino.',
  'Que sigas coleccionando días felices y abrazos sinceros.',
  'Este recuerdo tiene tu esencia: alegre, dulce e inolvidable.',
  'Los momentos pasan, pero el cariño que dejan permanece.',
  'A veces una sola imagen basta para volver a sentir tanta alegría.',
  'Que tus 19 estén llenos de aventuras bonitas y sueños cumplidos.',
  'Todo se siente más alegre cuando compartimos momentos contigo.',
  'Este pequeño recuerdo guarda un cariño enorme.',
  'Tu manera de ser hace que la gente se sienta en casa.',
  'Que sigan llegando razones para reír con el alma.',
  'Un recuerdo que siempre va a tener un lugar especial.',
  'Eres un regalo para quienes tenemos la suerte de conocerte.',
  'Cada día contigo deja algo lindo para recordar.',
  'Que nunca pierdas esa chispa que te hace tan única.',
  'Los recuerdos más bonitos nacen de momentos como este.',
  'Que la felicidad te encuentre en cada nuevo camino.',
  'Tu presencia vuelve más hermosas las historias compartidas.',
  'Un pedacito de alegría para guardar por mucho tiempo.',
  'Que la vida te regale tantas sonrisas como tú nos regalas.',
  'Hay recuerdos que abrazan incluso cuando solo los miras.',
  'Este instante también forma parte de todas las cosas bonitas que eres.',
  'Por tu alegría, tu cariño y todo lo bueno que compartes.',
  'Un recuerdo especial para celebrar a una persona aún más especial.'
];
let attempts = 0;

const videoMemories = [
  {
    src: 'fotos/video-1.mp4',
    caption: 'Un instante contigo que siempre quiero recordar.'
  }
];

function updateGalleryPlaceholder() {
  emptyGallery.hidden = gallery.querySelector('.memory-card[data-loaded="true"]') !== null;
}

function addPhotoMemory(number) {
  const card = document.createElement('figure');
  card.className = 'memory-card';

  const link = document.createElement('a');
  link.target = '_blank';
  link.rel = 'noopener';

  const image = document.createElement('img');
  const captionText = photoCaptions[number - 1] || `Un recuerdo diferente, un motivo más para sonreír (${number}).`;
  image.alt = captionText;
  const caption = document.createElement('figcaption');
  caption.textContent = captionText;

  let extensionIndex = 0;
  const tryNextExtension = () => {
    if (extensionIndex >= photoExtensions.length) {
      card.remove();
      updateGalleryPlaceholder();
      return;
    }

    const extension = photoExtensions[extensionIndex];
    extensionIndex += 1;
    const imagePath = `fotos/foto-${number}.${extension}`;
    link.href = imagePath;
    image.src = imagePath;
  };

  image.addEventListener('load', () => {
    card.dataset.loaded = 'true';
    updateGalleryPlaceholder();
    if (number < photoCount) addPhotoMemory(number + 1);
  });
  image.addEventListener('error', tryNextExtension);
  link.appendChild(image);
  card.append(link, caption);
  gallery.appendChild(card);
  tryNextExtension();
}

function renderMemories() {
  addPhotoMemory(1);
  videoMemories.forEach(memory => {
    const card = document.createElement('figure');
    card.className = 'memory-card';

    const caption = document.createElement('figcaption');
    caption.textContent = memory.caption;

    const video = document.createElement('video');
    video.src = memory.src;
    video.controls = true;
    video.preload = 'metadata';
    video.playsInline = true;
    video.setAttribute('aria-label', memory.caption);
    video.addEventListener('loadedmetadata', () => {
      card.dataset.loaded = 'true';
      updateGalleryPlaceholder();
    });
    video.addEventListener('error', () => {
      card.remove();
      updateGalleryPlaceholder();
    });
    card.append(video, caption);
    gallery.appendChild(card);
  });
}

function launchCelebration() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const layer = document.createElement('div');
  const symbols = ['💗', '💕', '❤️', '🌹', '🌷', '🌸'];
  let longestLifetime = 0;
  layer.className = 'celebration-layer';
  layer.setAttribute('aria-hidden', 'true');

  for (let index = 0; index < 30; index += 1) {
    const particle = document.createElement('span');
    const delay = Math.random() * 0.7;
    const duration = 3 + Math.random() * 1.4;
    longestLifetime = Math.max(longestLifetime, delay + duration);

    particle.className = 'celebration-particle';
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.setProperty('--left', `${Math.random() * 100}%`);
    particle.style.setProperty('--size', `${18 + Math.random() * 18}px`);
    particle.style.setProperty('--delay', `${delay}s`);
    particle.style.setProperty('--duration', `${duration}s`);
    particle.style.setProperty('--drift', `${Math.random() * 100 - 50}px`);
    particle.style.setProperty('--rotation', `${Math.random() * 260 - 130}deg`);
    layer.appendChild(particle);
  }

  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), (longestLifetime + 0.3) * 1000);
}

function dodgeButton() {
  if (attempts >= maxAttempts) return;

  attempts += 1;
  const maxLeft = buttonStage.clientWidth - openLetter.offsetWidth;
  const maxTop = buttonStage.clientHeight - openLetter.offsetHeight;
  const centerOffsetX = openLetter.offsetWidth / 2;
  const centerOffsetY = openLetter.offsetHeight / 2;

  openLetter.style.left = `${centerOffsetX + Math.random() * maxLeft}px`;
  openLetter.style.top = `${centerOffsetY + Math.random() * maxTop}px`;
  attemptHint.textContent = attempts === maxAttempts
    ? '¡Lo lograste! Ahora puedes abrir tu sorpresa 💌'
    : `¡Casi! Intenta atraparlo (${attempts}/${maxAttempts})`;

  if (attempts === maxAttempts) {
    openLetter.classList.add('ready');
    openLetter.style.left = '50%';
    openLetter.style.top = '50%';
  }
}

openLetter.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') dodgeButton();
});

openLetter.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' && attempts < maxAttempts) {
    event.preventDefault();
    dodgeButton();
  }
});

openLetter.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && attempts < maxAttempts) {
    event.preventDefault();
    dodgeButton();
  }
});

openLetter.addEventListener('click', async () => {
  if (attempts < maxAttempts || intro.classList.contains('is-opening')) return;

  const envelopeBounds = envelope.getBoundingClientRect();
  envelope.style.setProperty('--shift-x', `${window.innerWidth / 2 - (envelopeBounds.left + envelopeBounds.width / 2)}px`);
  envelope.style.setProperty('--shift-y', `${window.innerHeight / 2 - (envelopeBounds.top + envelopeBounds.height / 2)}px`);
  intro.classList.add('is-opening');
  const openingDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2400;

  window.setTimeout(async () => {
    intro.classList.add('hidden');
    content.classList.remove('hidden');
    content.classList.add('is-entering');
    requestAnimationFrame(() => content.classList.add('is-visible'));
    launchCelebration();
    try {
      await song.play();
      musicToggle.textContent = '❚❚ Pausar';
    } catch (error) {
      musicToggle.textContent = '▶ Reproducir';
    }
  }, openingDuration);
});

musicToggle.addEventListener('click', async () => {
  if (song.paused) {
    try {
      await song.play();
      musicToggle.textContent = '❚❚ Pausar';
    } catch (error) {
      alert('No se encontró la canción. Coloca musica/cumpleanos.mp4 o musica/cumpleanos.mp3.');
    }
  } else {
    song.pause();
    musicToggle.textContent = '▶ Reproducir';
  }
});

renderMemories();
