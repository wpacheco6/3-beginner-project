const closedEmoji = document.querySelector('.closed');
const openEmoji = document.querySelector('.open');

closedEmoji.addEventListener('click', () => {
    if(openEmoji.classList.contains('open')) {
        openEmoji.classList.remove('active');
        closedEmoji.classList.add('active');
    }
}) 

openEmoji.addEventListener('click', () => {
    if(closedEmoji.classList.contains('closed')) {
        closedEmoji.classList.remove('active');
        openEmoji.classList.add('active');
    }
});