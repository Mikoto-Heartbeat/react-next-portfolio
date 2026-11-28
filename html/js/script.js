(() => {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const ease = (value) => value < 0.5
        ? 4 * value * value * value
        : 1 - Math.pow(-2 * value + 2, 3) / 2;
    const progressBar = document.querySelector("#progress");
    const heroMedia = document.querySelector("#heroMedia");
    const heroInner = document.querySelector("#heroInner");
    const expand = document.querySelector("#expand");
    const expandMedia = document.querySelector("#expandMedia");
    const expandImg = document.querySelector("#expandImg");
    const expandHead = document.querySelector("#expandHead");
    const expandCopy = document.querySelector("#expandCopy");
    const parallaxImages = document.querySelectorAll("[data-par]");
    const band = document.querySelector("#band");
    const ghostText = document.querySelector("#ghost");
    const notePostCount = document.querySelector("#note-post-count");
    const noteCountStatus = document.querySelector("#note-count-status");

    if (notePostCount && noteCountStatus) {
        fetch("https://note.com/__mikoto__/rss")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Note RSS request failed: ${response.status}`);
                }
                return response.text();
            })
            .then((rss) => {
                const document = new DOMParser().parseFromString(rss, "application/xml");
                if (document.querySelector("parsererror")) {
                    throw new Error("Note RSS could not be parsed.");
                }

                const count = document.querySelectorAll("item").length;
                if (count === 0) {
                    throw new Error("Note RSS contains no posts.");
                }

                notePostCount.textContent = count.toLocaleString("ja-JP");
                noteCountStatus.textContent = "RSSに掲載中の記事数です。";
            })
            .catch((error) => {
                console.error("Could not load Note post count.", error);
                notePostCount.textContent = "—";
                noteCountStatus.textContent = "Noteの投稿数を取得できませんでした。";
            });
    }

    document.querySelectorAll("img").forEach((img) => {
        img.addEventListener("error", () => {
            img.style.display = "none";
        });
    });

    if (!reduceMotion) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });

        document.querySelectorAll(".reveal").forEach((element) => {
            observer.observe(element);
        });
    } else {
        document.querySelectorAll(".reveal").forEach((element) => {
            element.classList.add("in");
        });
    }

    if (reduceMotion) {
        if (expandMedia) expandMedia.style.clipPath = "inset(0)";
        if (expandCopy) expandCopy.style.opacity = "1";
        if (expandHead) expandHead.style.display = "none";
    }

    const updateScrollEffects = () => {
        const viewportHeight = innerHeight;
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - viewportHeight;

        if (progressBar) {
            progressBar.style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;
        }

        if (reduceMotion) return;

        if (heroMedia && heroInner) {
            const heroProgress = clamp(scrollY / viewportHeight);
            heroMedia.style.transform = `translate3d(0, ${heroProgress * 14}vh, 0) scale(${1 + heroProgress * 0.45})`;
            heroInner.style.transform = `translate3d(0, ${-heroProgress * 90}px, 0)`;
            heroInner.style.opacity = String(1 - heroProgress * 1.5);
        }

        if (expand && expandMedia && expandImg && expandHead && expandCopy) {
            const rect = expand.getBoundingClientRect();
            const span = rect.height - viewportHeight;
            const sectionProgress = clamp(span > 0 ? -rect.top / span : 0);
            const imageProgress = ease(clamp(sectionProgress / 0.62));
            const small = innerWidth <= 900;
            const insetTop = (small ? 40 : 36) * (1 - imageProgress);
            const insetBottom = (small ? 24 : 20) * (1 - imageProgress);
            const insetX = (small ? 8 : 30) * (1 - imageProgress);
            const radius = 28 * (1 - imageProgress);
            const copyProgress = clamp((sectionProgress - 0.58) / 0.25);

            expandMedia.style.clipPath = `inset(${insetTop}% ${insetX}% ${insetBottom}% round ${radius}px)`;
            expandImg.style.transform = `scale(${1.55 - 0.55 * imageProgress})`;
            expandHead.style.opacity = String(1 - clamp(imageProgress * 2.2));
            expandHead.style.transform = `translate3d(0, ${-imageProgress * 120}px, 0)`;
            expandCopy.style.opacity = String(copyProgress);
            expandCopy.style.transform = `translate3d(0, ${(1 - copyProgress) * 50}px, 0)`;
        }

        for (const img of parallaxImages) {
            const frame = img.parentElement;
            if (!frame) continue;

            const rect = frame.getBoundingClientRect();
            if (rect.bottom < -200 || rect.top > viewportHeight + 200) continue;

            const distance = clamp(
                (rect.top + rect.height / 2 - viewportHeight / 2) / (viewportHeight / 2 + rect.height / 2),
                -1,
                1
            );
            const amount = Number.parseFloat(img.dataset.amt || "10");
            const scale = 1.04 + Math.abs(distance) * 0.26;
            img.style.transform = `translate3d(0, ${-distance * amount}%, 0) scale(${scale})`;
        }

        if (band && ghostText) {
            const rect = band.getBoundingClientRect();
            const distance = clamp(
                (rect.top + rect.height / 2 - viewportHeight / 2) / (viewportHeight / 2 + rect.height / 2),
                -1,
                1
            );
            ghostText.style.transform = `translate3d(${-distance * 320 - 120}px, 0, 0)`;
        }
    };

    let ticking = false;
    const requestScrollUpdate = () => {
        if (ticking) return;

        ticking = true;
        requestAnimationFrame(() => {
            updateScrollEffects();
            ticking = false;
        });
    };

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);
    updateScrollEffects();
})();
