(function () {
  var pairs = [
    { label: 'Fountain lawn', day: { src: 'photos/v-fountain-day.jpg', alt: 'Fountain lawn with the house behind, by day' }, night: { src: 'photos/v-fountain-night.jpg', alt: 'The same fountain at night' } },
    { label: 'Pool view', day: { src: 'photos/v-pool-day.jpg', alt: 'Pool view, with the rock waterfall beyond' }, night: { src: 'photos/v-pool-night.jpg', alt: 'Pool view at night, edge lighting on' } },
    { label: 'Lawn view', day: { src: 'photos/v-lawn-day.jpg', alt: 'Pool, deck and lawn with the fountain in the distance' }, night: { src: 'photos/v-lawn-night.jpg', alt: 'The same view under the moon' } },
    { label: 'Parking', day: { src: 'photos/v-pergola-day.jpg', alt: 'Car parking area at eye level' }, night: { src: 'photos/v-pergola-night.jpg', alt: 'The parking area at night, string lights on' } }
  ];
  var nightOnly = [
    { src: 'photos/v-plan-night.jpg', alt: 'Night plan view of the whole garden' },
    { src: 'photos/v-aerial-night.jpg', alt: 'Elevated view of the paths, pergola and gazebos' },
    { src: 'photos/v-gate-night.jpg', alt: 'Bougainvillea gate and timber deck stage' },
    { src: 'photos/v-gazebo-night.jpg', alt: 'Gazebo seating among the flowers' }
  ];
  var villaExtra = [
    { src: 'photos/v-waterfall-day.jpg', alt: 'Rock waterfall between the flowering trees by day' },
    { src: 'photos/v-waterfall-night.jpg', alt: 'The rock waterfall lit at night, crescent moon above' },
    { src: 'photos/v-pergola-garden-night.jpg', alt: 'Bougainvillea-covered pergola and timber deck at night' }
  ];
  var villaExtraLabels = ['Waterfall (day)', 'Waterfall (night)', 'Pergola'];
  var bianchi = [
    { src: 'photos/b-a.jpg', alt: 'Overhead night view of the villa, pool, pergola lounge and garden' },
    { src: 'photos/b-b.jpg', alt: 'Lit swimming pool beside the house at dusk' },
    { src: 'photos/b-c.jpg', alt: 'Timber pergola lounge with a fire pit at night' },
    { src: 'photos/b-d.jpg', alt: 'Olive tree in a flower ring beside the entrance steps' },
    { src: 'photos/b-e.jpg', alt: 'Olive tree with flower ring and the pergola beyond' },
    { src: 'photos/b-f.jpg', alt: 'Flowering tree over the pergola seating, string lights on' },
    { src: 'photos/b-g.jpg', alt: 'Second overhead view of the villa, garden and pergola lounge' }
  ];
  var alexWest = [
    { src: 'photos/aw-day.jpg', alt: 'Overhead view of the villa, pool and garden by day' },
    { src: 'photos/aw-night.jpg', alt: 'The same overhead view at night, lights on' }
  ];
  var graduation = [
    { src: 'photos/grad-a.jpg', alt: 'Plaza by day, with the family sculpture and ring paving' },
    { src: 'photos/grad-b.jpg', alt: 'Plaza by night, the rings lit' },
    { src: 'photos/grad-c.jpg', alt: 'Honeycomb play structure at dusk' },
    { src: 'photos/grad-d.jpg', alt: 'Sensory play floor with glowing discs' },
    { src: 'photos/grad-e.jpg', alt: 'Golden bee sculpture and pavilion at night' },
    { src: 'photos/grad-f.jpg', alt: 'Lit paths and planting around the play area' }
  ];

  var mode = 'day';

  // Viewer
  var viewer = document.getElementById('pf-viewer');
  var viewerImg = document.getElementById('pf-viewer-img');
  var viewerTitle = document.getElementById('pf-viewer-title');
  var viewerCount = document.getElementById('pf-viewer-count');
  var viewerSet = [];
  var viewerIndex = 0;

  function showViewerPhoto() {
    var p = viewerSet[viewerIndex];
    viewerImg.src = p.src;
    viewerImg.alt = p.alt;
    viewerCount.textContent = (viewerIndex + 1) + ' / ' + viewerSet.length;
  }
  function openViewer(photos, start, title) {
    viewerSet = photos;
    viewerIndex = start;
    viewerTitle.textContent = title;
    showViewerPhoto();
    viewer.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeViewer() {
    viewer.hidden = true;
    document.body.style.overflow = '';
  }
  function stepViewer(d) {
    viewerIndex = (viewerIndex + d + viewerSet.length) % viewerSet.length;
    showViewerPhoto();
  }
  document.getElementById('pf-viewer-close').addEventListener('click', closeViewer);
  document.getElementById('pf-viewer-prev').addEventListener('click', function () { stepViewer(-1); });
  document.getElementById('pf-viewer-next').addEventListener('click', function () { stepViewer(1); });
  viewer.addEventListener('click', function (e) { if (e.target === viewer) closeViewer(); });
  document.addEventListener('keydown', function (e) {
    if (viewer.hidden) return;
    if (e.key === 'Escape') closeViewer();
    else if (e.key === 'ArrowLeft') stepViewer(-1);
    else if (e.key === 'ArrowRight') stepViewer(1);
  });

  function makeShot(photo, className, onOpen) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pf-shot' + (className ? ' ' + className : '');
    btn.setAttribute('aria-label', photo.alt + ', full screen');
    var img = document.createElement('img');
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = 'lazy';
    btn.appendChild(img);
    btn.addEventListener('click', onOpen);
    return btn;
  }

  function villaSet() {
    return pairs.map(function (p) { return p[mode]; }).concat(nightOnly).concat(villaExtra);
  }

  function renderPairs() {
    var grid = document.getElementById('pf-pairs');
    grid.innerHTML = '';
    pairs.forEach(function (p, i) {
      var fig = document.createElement('figure');
      fig.className = 'pf-fig';
      fig.appendChild(makeShot(p[mode], '', function () {
        openViewer(villaSet(), i, 'Private Villa Garden');
      }));
      var cap = document.createElement('figcaption');
      cap.textContent = p.label;
      fig.appendChild(cap);
      grid.appendChild(fig);
    });
  }

  function renderStatic(containerId, photos, title, classPrefix) {
    var box = document.getElementById(containerId);
    photos.forEach(function (p, i) {
      box.appendChild(makeShot(p, classPrefix + i, function () {
        openViewer(photos, i, title);
      }));
    });
  }

  renderPairs();
  (function () {
    var box = document.getElementById('pf-extra');
    villaExtra.forEach(function (p, i) {
      var fig = document.createElement('figure');
      fig.className = 'pf-fig';
      fig.appendChild(makeShot(p, '', function () {
        openViewer(villaSet(), pairs.length + nightOnly.length + i, 'Private Villa Garden');
      }));
      var cap = document.createElement('figcaption');
      cap.textContent = villaExtraLabels[i];
      fig.appendChild(cap);
      box.appendChild(fig);
    });
  })();
  renderStatic('pf-nightonly', nightOnly, 'Private Villa Garden', 'pf-m');
  // night shots open the villa set at the right offset
  (function () {
    var box = document.getElementById('pf-nightonly');
    box.innerHTML = '';
    nightOnly.forEach(function (p, i) {
      box.appendChild(makeShot(p, 'pf-m' + i, function () {
        openViewer(villaSet(), pairs.length + i, 'Private Villa Garden');
      }));
    });
  })();
  renderStatic('pf-bianchi', bianchi, 'Private Villa, Bianchi', 'pf-b');
  (function () {
    var box = document.getElementById('pf-alexwest');
    var labels = ['Day', 'Night'];
    alexWest.forEach(function (p, i) {
      var fig = document.createElement('figure');
      fig.className = 'pf-fig';
      fig.appendChild(makeShot(p, '', function () { openViewer(alexWest, i, 'Villa, Alex West'); }));
      var cap = document.createElement('figcaption');
      cap.textContent = labels[i];
      fig.appendChild(cap);
      box.appendChild(fig);
    });
  })();
  renderStatic('pf-grad', graduation, 'Inclusive Playground', 'pf-b');

  // Day/night toggle
  var segBtns = document.querySelectorAll('.pf-seg-btn');
  segBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      mode = btn.getAttribute('data-mode');
      segBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderPairs();
    });
  });

  // Process strip: 2D plan, 3D plan view, final render open in the viewer
  (function () {
    var steps = document.querySelectorAll('.pf-step-frame');
    if (!steps.length) return;
    var processPhotos = [
      { src: 'photos/villa-plan-wide.jpg', alt: steps[0].querySelector('img').alt },
      { src: 'photos/v-plan-night.jpg', alt: steps[1].querySelector('img').alt },
      { src: 'photos/v-lawn-day.jpg', alt: steps[2].querySelector('img').alt }
    ];
    Array.prototype.forEach.call(steps, function (el, i) {
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', processPhotos[i].alt + ', full screen');
      el.style.cursor = 'zoom-in';
      function open() { openViewer(processPhotos, i, 'Private Villa Garden'); }
      el.addEventListener('click', open);
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  })();

  // Reveal on scroll
  var revealEls = document.querySelectorAll('.pf-reveal');
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('pf-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('pf-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
})();
