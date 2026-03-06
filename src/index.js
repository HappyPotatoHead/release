const origin = document.getElementById('content-origin');
const wrapper = document.getElementById('infinite-wrapper');

const mirror = origin.cloneNode(true);
mirror.removeAttribute('id'); 
mirror.setAttribute('aria-hidden', 'true');
wrapper.appendChild(mirror);

// window.addEventListener('scroll', () => {
//     const scrollY = window.pageYOffset;
//     const threshold = origin.offsetHeight;

//     if (scrollY >= threshold) {
//         window.scrollTo(0, 0);
//     } 
    
//     else if (scrollY <= 0) {
//         window.scrollTo(0, threshold);
//     }
// });

if (!wrapper.querySelector('[aria-hidden="true"]')) {
    const mirror = origin.cloneNode(true);
    mirror.removeAttribute('id'); 
    mirror.setAttribute('aria-hidden', 'true');
    wrapper.appendChild(mirror);
}

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const threshold = origin.offsetHeight;

    // DOWNWARD: If we hit the threshold, jump to 1px from the top
    if (scrollY >= threshold) {
        window.scrollTo(0, 1); 
    } 
    
    // UPWARD: If we hit the absolute top, jump to 1px above the threshold
    else if (scrollY <= 0) {
        window.scrollTo(0, threshold - 1);
    }
});