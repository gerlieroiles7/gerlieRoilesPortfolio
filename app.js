const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');
const hoverSign = document.querySelector('.hover-sign')

// sidebar elements //
const sidebar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const close = document.querySelector('.close-icon');

const videoList = [video1, video2, video3];

videoList.forEach(video => {
    video.addEventListener('mouseover', () => {
        video.play();
        hoverSign.classList.add('active')
    });

    video.addEventListener('mouseout', () => {
        video.pause();
        video.currentTime = 0; // Reset to the beginning
        hoverSign.classList.remove('active')

    });
})


// sidebar elements //
menu.addEventListener('click', () => {
    sidebar.classList.remove('close-sidebar');
    sidebar.classList.toggle('open-sidebar');
})

close.addEventListener('click', () => {
    sidebar.classList.remove('open-sidebar');
    sidebar.classList.add('close-sidebar');
})