    function filterImages(group) {
    let images = document.querySelectorAll('.image');

    images.forEach(img => {
        if (img.classList.contains(group)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}
filterImages('group1');