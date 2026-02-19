document.querySelectorAll(".count").forEach(c => {
    let t = +c.dataset.target, n = 0;
    function u() {
        n += t / 100;
        if (n < t) {
            c.innerText = Math.ceil(n);
            requestAnimationFrame(u);
        } else c.innerText = t;
    }
    u();
});
