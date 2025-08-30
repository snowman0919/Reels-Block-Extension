let featureEnabled = true;

function removeReels() {
    if (window.location.href.includes("instagram.com/reels")) {
        document.querySelectorAll('main').forEach(el => el.remove());
    }
    document.querySelectorAll('a[href="/reels/"]').forEach(el => {
        let parentDiv = el.closest('div');
        if (parentDiv) {
            parentDiv.remove();
            console.log('Reels 버튼 제거됨:', parentDiv);
        }
    });
    if (window.location.href.includes("instagram.com/explore")) {
        document.querySelectorAll('main').forEach(el => el.remove());
    }
    document.querySelectorAll('a[href="/explore/"]').forEach(el => {
        let parentDiv = el.closest('div');
        if (parentDiv) {
            parentDiv.remove();
            console.log('Explore 버튼 제거됨:', parentDiv);
        }
    });
}

const observer = new MutationObserver(() => {
    if (featureEnabled) {
    removeReels();
    }
});

observer.observe(document.body, { childList: true, subtree: true });

if (featureEnabled) {
    removeReels();
}

chrome.runtime.onMessage.addListener((message) => {
    if (message.action === "toggleFeature") {
        featureEnabled = !featureEnabled;
    alert(`유튜브 기능 ${featureEnabled ? "활성화" : "비활성화"}됨`);
    }
});
