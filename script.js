
/* PAGE NAVIGATION */

function showPage(pageId) {

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


/* PICTURE GALLERY */

let currentPhoto = 0;

const galleryPhotos = document.querySelectorAll('.gallery-photo');
const photoCaption = document.getElementById('photoCaption');
const photoCount = document.getElementById('photoCount');

function displayPhoto() {

    if (galleryPhotos.length === 0) return;

    galleryPhotos.forEach((photo, index) => {
        photo.classList.toggle(
            'active-photo',
            index === currentPhoto
        );
    });

    photoCaption.textContent =
        galleryPhotos[currentPhoto].dataset.caption;

    photoCount.textContent =
        `${currentPhoto + 1} / ${galleryPhotos.length}`;
}


/* NEXT PICTURE */

function nextPhoto() {

    if (galleryPhotos.length === 0) return;

    currentPhoto = (currentPhoto + 1) % galleryPhotos.length;

    displayPhoto();
}


/* PREVIOUS PICTURE */

function previousPhoto() {

    if (galleryPhotos.length === 0) return;

    currentPhoto =
        (currentPhoto - 1 + galleryPhotos.length) % galleryPhotos.length;

    displayPhoto();
}


/* AUTOMATIC PICTURE CHANGING */

setInterval(() => {

    const picturesPage = document.getElementById('pictures');

    if (picturesPage && picturesPage.classList.contains('active')) {
        nextPhoto();
    }

}, 4000);


/* FLOATING HEARTS */

const heartsContainer = document.getElementById('hearts');

function createHeart() {

    const heart = document.createElement('span');

    heart.className = 'heart';

    heart.textContent =
        Math.random() > 0.5 ? '♡' : '♥';

    heart.style.left = Math.random() * 100 + '%';

    heart.style.fontSize =
        (15 + Math.random() * 20) + 'px';

    heart.style.animationDuration =
        (6 + Math.random() * 6) + 's';

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 12000);
}


/* CREATE HEARTS AUTOMATICALLY */

setInterval(createHeart, 700);


/* INITIALIZE GALLERY */

displayPhoto();
