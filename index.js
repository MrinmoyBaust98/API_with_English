const loadLesson = () => {
    const url = "https://openapi.programming-hero.com/api/levels/all";
    fetch(url)
        .then(res => res.json())
        .then(data => showLesson(data.data));
};

const showLesson = (lessons) => {
    // 1.get the leassons container
    const leassonContainer = document.getElementById('leason-container');
    leassonContainer.innerHTML = '';

    // 2.get every lesson by using loop
    for (let lesson of lessons) {
        // 3. where we show the lesson first create it
        const lessonBtn = document.createElement('div');
        lessonBtn.innerHTML =
            `
        <button id="lesson-btn-${lesson.level_no}" onclick="lessonId(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btn"> <i class="fa-solid fa-book-open"></i> Lesson -${lesson.level_no}</button>
        `
        leassonContainer.append(lessonBtn);
    }
};
// for remove another active class
const removeActiveClass = () => {
    const lessonButtons = document.querySelectorAll('.lesson-btn');
    lessonButtons.forEach(btn => btn.classList.remove('active'));
}

// after click lesson load word data
const lessonId = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`;

    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActiveClass();
            const clickedBtn = document.getElementById(`lesson-btn-${id}`);
            clickedBtn.classList.add('active');
            showWord(data.data)
        });
}

const showWord = (words) => {
    // 1.get word container
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = '';

    // Empty Lesson Handle with proper message
    if (words.length === 0) {
        wordContainer.innerHTML =
            `
        <div class="bg-[#F8F8F8] text-center col-span-full ">
                <div class="flex justify-center">
                    <img  src="./assets/alert-error.png" alt="aleart-image">
                </div>
                <p class="font-bangla text-xl text-[#79716B] my-6">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="font-bangla text-4xl text-[#292524]">নেক্সট Lesson এ যান।</h2>
            </div>
        `;
    }

    words.forEach(word => {
        const wordCard = document.createElement('div');
        wordCard.innerHTML =
            `
        <div class="bg-white rounded-lg p-8 text-center space-y-4">
                <h2 class="text-2xl font-bold">${word.word ? word.word : "দুঃখিত পাওয়া যায়নি"}</h2>
                <p class="text-lg font-light">Meaning / Pronounciation</p>
                <h2 class="text-[#18181B90] text-2xl font-bold font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation}"</h2>
                <div class="flex justify-between">
                    <button class="bg-[#1A91FF20] p-2 rounded-md hover:bg-[#1A91FF70]"><i
                            class="fa-solid fa-circle-info"></i></button>
                    <button class="bg-[#1A91FF20] p-2 rounded-md hover:bg-[#1A91FF70]"><i
                            class="fa-solid fa-volume"></i></button>
                </div>
            </div>
        `
        wordContainer.append(wordCard);

    });
}


loadLesson();