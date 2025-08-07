
    const trailerContainer = document.querySelector('.trailer-container');
    const watchBtn = document.querySelector('.watch');
    const closeBtn = document.querySelector('.trailer-container i');
    const video = document.querySelector('video');

    watchBtn.addEventListener('click', () => {
        trailerContainer.classList.add('active');
        video.play();
    });

    closeBtn.addEventListener('click', () => {
        trailerContainer.classList.remove('active');
        video.pause();
        video.currentTime = 0;
    });

