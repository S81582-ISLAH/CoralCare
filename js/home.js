function toogleInfo() {
    const moreInfo = document.getElementById("more_info");
    const btn = document.getElementById("button_explore");

    if (!moreInfo || !btn) return;

    const isHidden = window.getComputedStyle(moreInfo).display === "none";

    if (isHidden) {
        moreInfo.style.display = "block";
        btn.textContent = "Show Less";
    } else {
        moreInfo.style.display = "none";
        btn.textContent = "Explore Now";
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const readMoreBtn = document.getElementById("button_read_more");
    if (readMoreBtn) {
        readMoreBtn.addEventListener("click", () => {
            window.location.href = "Discover.html";
        });
    }
});