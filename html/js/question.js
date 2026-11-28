(() => {
    const source = document.querySelector("#questionSource");
    const chaptersRoot = document.querySelector("#questionChapters");
    if (!source || !chaptersRoot) return;

    const chapters = [
        { start: 1, end: 20, title: "小説とわたし", subtitle: "書きはじめた頃から、今の創作まで" },
        { start: 21, end: 40, title: "創作の舞台裏", subtitle: "アイディア、執筆の時間、作品づくり" },
        { start: 41, end: 60, title: "好きなもの・こだわり", subtitle: "日々の好みや、小説への向き合い方" },
        { start: 61, end: 80, title: "書く習慣と日々", subtitle: "執筆スタイルと、物語の外にある日常" },
        { start: 81, end: 100, title: "これからのこと", subtitle: "創作仲間、これからの目標、そして小説" }
    ];
    const questions = [];
    let currentQuestion = null;

    for (const line of source.textContent.split(/\r?\n/)) {
        const match = line.match(/^\s*Q\.(\d{1,3})\s+(.+?)\s*$/);
        if (match) {
            if (currentQuestion) questions.push(currentQuestion);
            currentQuestion = { number: Number(match[1]), prompt: match[2], answer: [] };
        } else if (currentQuestion && line.trim()) {
            currentQuestion.answer.push(line.trim());
        }
    }
    if (currentQuestion) questions.push(currentQuestion);

    for (const [index, chapter] of chapters.entries()) {
        const section = document.createElement("section");
        section.className = "question-chapter";
        section.id = `chapter-${index + 1}`;
        section.setAttribute("aria-labelledby", `chapter-title-${index + 1}`);

        const heading = document.createElement("header");
        heading.className = "chapter-heading";
        const chapterNumber = document.createElement("span");
        chapterNumber.className = "chapter-number";
        chapterNumber.textContent = `CHAPTER 0${index + 1}`;
        const title = document.createElement("h3");
        title.id = `chapter-title-${index + 1}`;
        title.textContent = chapter.title;
        const subtitle = document.createElement("p");
        subtitle.textContent = chapter.subtitle;
        heading.append(chapterNumber, title, subtitle);

        const grid = document.createElement("div");
        grid.className = "question-grid";

        for (const question of questions.filter(({ number }) => number >= chapter.start && number <= chapter.end)) {
            const card = document.createElement("article");
            card.className = "question-card";
            const number = document.createElement("span");
            number.className = "question-number";
            number.textContent = String(question.number).padStart(2, "0");
            number.setAttribute("aria-label", `質問 ${question.number}`);
            const prompt = document.createElement("h4");
            prompt.textContent = question.prompt;
            const answerLabel = document.createElement("span");
            answerLabel.className = "answer-label";
            answerLabel.textContent = "ANSWER";
            const answer = document.createElement("p");
            answer.className = "question-answer";
            answer.textContent = question.answer.join("\n");
            card.append(number, prompt, answerLabel, answer);
            grid.append(card);
        }

        const returnLink = document.createElement("a");
        returnLink.className = "chapter-return";
        returnLink.href = "#question-nav";
        returnLink.textContent = "章を選び直す ↑";

        section.append(heading, grid, returnLink);
        chaptersRoot.append(section);
    }

    if (questions.length === 100) {
        source.hidden = true;
    } else {
        chaptersRoot.replaceChildren();
        console.error(`Expected 100 questions, but found ${questions.length}.`);
    }
})();
