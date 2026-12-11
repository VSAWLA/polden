const trainingClothes = {
    aerial: "Облегающая футболка или лонгслив, закрывающие подмышки и поясницу, длинные легинсы. Волосы собраны, украшения сняты.",

    pole: "Спортивный топ, короткие облегающие шорты. Волосы собраны, украшения сняты.",

    acro: "Удобная облегающая спортивная одежда: футболка, легинсы или спортивные шорты. Волосы собраны."
};

const groups = [
    {
        id: 1,
        name: "Воздушное кольцо",
        age: 6,
        places: 3,
        icons: ["circle"],
        coach: "Позднякова Варвара",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 0, time: "16:00" },
            { day: 2, time: "16:00" }
        ]
    },
    {
        id: 2,
        name: "Пилонный спорт",
        age: 7,
        places: 2,
        icons: ["pilon"],
        coach: "Чеховская Алиса",
        clothes: trainingClothes.pole,
        sessions: [
            { day: 0, time: "16:00" },
            { day: 2, time: "16:00" }
        ]
    },
    {
        id: 3,
        name: "Воздушные полотна",
        age: 7,
        places: 4,
        icons: ["canvas"],
        coach: "Позднякова Варвара",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 0, time: "17:00" },
            { day: 2, time: "17:00" }
        ]
    },
    {
        id: 4,
        name: "Пилонный спорт",
        age: 7,
        places: 2,
        icons: ["pilon"],
        coach: "Чеховская Алиса",
        clothes: trainingClothes.pole,
        sessions: [
            { day: 0, time: "17:00" },
            { day: 2, time: "17:00" }
        ]
    },
    {
        id: 5,
        name: "Воздушное кольцо + полотна",
        age: 6,
        places: 2,
        icons: ["circle", "canvas"],
        coach: "Позднякова Варвара",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 0, time: "18:00" },
            { day: 2, time: "18:00" }
        ]
    },
    {
        id: 6,
        name: "Акробатика",
        age: 5,
        places: 6,
        icons: ["acro"],
        coach: "Барышникова Валерия",
        clothes: trainingClothes.acro,
        sessions: [
            { day: 0, time: "18:00" },
            { day: 2, time: "18:00" }
        ]
    },
    {
        id: 7,
        name: "Воздушная гимнастика",
        age: 6,
        places: 0,
        icons: ["circle", "canvas"],
        coach: "Пастухова Виктория",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 1, time: "16:00" },
            { day: 3, time: "16:00" }
        ]
    },
    {
        id: 8,
        name: "Воздушное кольцо",
        age: 6,
        places: 0,
        icons: ["circle"],
        coach: "Пастухова Виктория",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 1, time: "17:00" },
            { day: 3, time: "17:00" }
        ]
    },
    {
        id: 9,
        name: "Воздушное кольцо + полотна",
        age: 6,
        places: 0,
        icons: ["circle", "canvas"],
        coach: "Трубина Диана",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 1, time: "18:00" },
            { day: 3, time: "18:00" }
        ]
    },
    {
        id: 10,
        name: "Воздушное кольцо + полотна",
        age: 6,
        places: 2,
        icons: ["circle", "canvas"],
        coach: "Трубина Диана",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 1, time: "19:00" },
            { day: 3, time: "19:00" }
        ]
    },
    {
        id: 11,
        name: "Воздушное кольцо + полотна",
        age: 6,
        places: 0,
        icons: ["circle", "canvas"],
        coach: "Степанова Юлия",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 4, time: "17:00" },
            { day: 6, time: "12:00" }
        ]
    },
    {
        id: 12,
        name: "Воздушные полотна + кольцо",
        age: 6,
        places: 0,
        icons: ["canvas", "circle"],
        coach: "Степанова Юлия",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 4, time: "18:00" },
            { day: 5, time: "13:00" }
        ]
    },
    {
        id: 13,
        name: "Воздушное кольцо",
        age: 6,
        places: 2,
        icons: ["circle"],
        coach: "Степанова Юлия",
        clothes: trainingClothes.aerial,
        extra: "С физической подготовкой",
        sessions: [
            { day: 4, time: "19:00" },
            { day: 6, time: "14:00" }
        ]
    },
    {
        id: 14,
        name: "Воздушное кольцо + полотна",
        age: 7,
        places: 0,
        icons: ["circle", "canvas"],
        coach: "Степанова Юлия",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 4, time: "20:00" },
            { day: 6, time: "15:00" }
        ]
    },
    {
        id: 15,
        name: "Воздушное кольцо + полотна",
        age: 7,
        places: 0,
        icons: ["circle", "canvas"],
        coach: "",
        clothes: trainingClothes.aerial,
        sessions: [
            { day: 6, time: "16:00" }
        ]
    },
    {
        id: 16,
        name: "Пилонный спорт",
        age: 7,
        places: 2,
        icons: ["pilon"],
        coach: "Петухова Анна",
        clothes: trainingClothes.pole,
        sessions: [
            { day: 5, time: "15:00" },
            { day: 6, time: "13:00" }
        ]
    },
    {
        id: 17,
        name: "Пилонный спорт",
        age: 7,
        places: 2,
        icons: ["pilon"],
        coach: "Петухова Анна",
        clothes: trainingClothes.pole,
        sessions: [
            { day: 5, time: "16:00" },
            { day: 6, time: "14:00" }
        ]
    }
];
const days = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const times = Array.from({ length: 9 }, (_, i) => `${i + 12}:00`);
const iconPaths = Object.fromEntries(["acro", "pilon", "circle", "canvas"].map(icon => [icon, `img/${icon}-icon.png`]));
let scheduleGrid;
let currentFilter = "all";
let selectedDate = new Date();
function getMonday() {
    const date = new Date(selectedDate);
    date.setDate(date.getDate() - (date.getDay() + 6) % 7);
    date.setHours(0, 0, 0, 0);
    return date;
}
function plural(number, forms) {
    const last = number % 10, pair = number % 100;
    return forms[pair >= 11 && pair <= 14 ? 2 : last === 1 ? 0 : last >= 2 && last <= 4 ? 1 : 2];
}
function getPlacesText(number) {
    return number === 0 ? "Мест нет" : `${number} ${plural(number, ["место", "места", "мест"])}`;
}
function createLesson(group) {
    const lesson = document.createElement("button");
    lesson.type = "button";
    lesson.className = `schedule-lesson ${group.places > 0 ? "available" : "unavailable"}`;
    lesson.dataset.groupId = group.id;
    lesson.setAttribute("aria-label", `${group.name}, дети ${group.age}+, ${getPlacesText(group.places)}`);
    lesson.innerHTML = `
        <div class="lesson-content">
            <div class="lesson-icons ${group.icons.length > 1 ? "double-icons" : ""}">
                ${group.icons.map(icon => `<img class="lesson-icon" src="${iconPaths[icon]}" alt="">`).join("")}
            </div>
            <div class="lesson-info">
                <span class="lesson-name">${group.name}</span>
                <span class="lesson-age">Дети ${group.age}+</span>
                ${group.extra ? `<span class="lesson-extra">${group.extra}</span>` : ""}
            </div>
        </div>
        <div class="lesson-availability">${getPlacesText(group.places)}</div>`;
    return lesson;
}
function renderSchedule() {
    scheduleGrid = document.querySelector(".schedule-grid");
    if (!scheduleGrid) return;
    const fragment = document.createDocumentFragment();
    const add = (className, text = "") => {
        const cell = document.createElement("div");
        cell.className = className;
        cell.textContent = text;
        fragment.append(cell);
        return cell;
    };
    add("schedule-header schedule-time-header", "Время");
    const monday = getMonday();
    days.forEach((day, index) => {
        const date = new Date(monday);
        date.setDate(date.getDate() + index);
        const label = date.toLocaleDateString("ru-RU", { day: "numeric", month: "short" }).replace(/\./g, "");
        add("schedule-header").innerHTML = `<span>${day}</span><span class="schedule-date">${label}</span>`;
    });
    const slots = new Map();
    for (const group of groups) {
        if (currentFilter !== "all" && !group.icons.includes(currentFilter)) continue;
        for (const { day, time } of group.sessions) {
            const key = `${day}:${time}`;
            if (!slots.has(key)) slots.set(key, []);
            slots.get(key).push(group);
        }
    }
    for (const time of times) {
        add("schedule-time", time);
        days.forEach((_, day) => {
            const cell = add("schedule-cell");
            for (const group of slots.get(`${day}:${time}`) || []) cell.append(createLesson(group));
        });
    }
    scheduleGrid.replaceChildren(fragment);
    if (typeof initGroupHover === "function") initGroupHover();
}

/* ========================================
   МОДАЛЬНОЕ ОКНО ГРУППЫ
======================================== */

function initGroupModal() {

    const modal = document.getElementById("group-modal");

    if (!modal) return;

    const fullDays = [
        "Понедельник",
        "Вторник",
        "Среда",
        "Четверг",
        "Пятница",
        "Суббота",
        "Воскресенье"
    ];

    const shortDays = [
        "ПН", "ВТ", "СР", "ЧТ",
        "ПТ", "СБ", "ВС"
    ];

    const groupName = document.getElementById("modal-group-name");
    const groupAge = document.getElementById("modal-group-age");
    const groupDays = document.getElementById("modal-group-days");
    const groupTime = document.getElementById("modal-group-time");
    const groupPlaces = document.getElementById("modal-group-places");
    const coachName = document.getElementById("modal-coach-name");
    const coachLink = document.getElementById("modal-coach-link");
    const groupClothes = document.getElementById("modal-group-clothes");
    const bookingButton = document.getElementById("modal-booking");


    /* Правильное склонение слова "место" */

    function getPlacesText(number) {

        const last = number % 10;
        const lastTwo = number % 100;

        if (number === 0) {
            return "Нет свободных мест";
        }

        if (lastTwo >= 11 && lastTwo <= 14) {
            return `${number} мест`;
        }

        if (last === 1) {
            return `${number} место`;
        }

        if (last >= 2 && last <= 4) {
            return `${number} места`;
        }

        return `${number} мест`;
    }


    /* Заполнение модального окна */

    function openGroupModal(groupId) {

        const group = groups.find(item =>
            String(item.id) === String(groupId)
        );

        if (!group) return;


        // Название направления

        groupName.textContent = group.name;


        // Возраст и дополнительная информация

        groupAge.textContent = group.extra
            ? `${group.age}+ · ${group.extra}`
            : `Возрастная категория: ${group.age}+`;


        // Дни тренировок

        const days = [...new Set(
            group.sessions.map(session => session.day)
        )];

        groupDays.textContent = days
            .map(day => fullDays[day])
            .join(" / ");


        // Время тренировок

        const times = [...new Set(
            group.sessions.map(session => session.time)
        )];

        if (times.length === 1) {

            groupTime.textContent = times[0];

        } else {

            groupTime.textContent = group.sessions
                .map(session =>
                    `${shortDays[session.day]} — ${session.time}`
                )
                .join(" / ");

        }


        // Свободные места

        groupPlaces.textContent = getPlacesText(group.places);

        groupPlaces.classList.toggle(
            "places-available",
            group.places > 0
        );

        groupPlaces.classList.toggle(
            "places-unavailable",
            group.places <= 0
        );


        // Информация о тренере

        coachName.textContent =
            group.coach || "Уточняется у администратора";

        coachLink.hidden = !group.coach;


        // Одежда для занятий

        groupClothes.textContent = group.clothes;


        // Кнопка записи

        if (group.places > 0) {

            bookingButton.href =
                `order.html?group=${encodeURIComponent(group.id)}`;

            bookingButton.textContent =
                "Записаться в эту группу →";

            bookingButton.removeAttribute("aria-disabled");
            bookingButton.removeAttribute("tabindex");

        } else {

            bookingButton.removeAttribute("href");

            bookingButton.textContent =
                "Нет свободных мест";

            bookingButton.setAttribute("aria-disabled", "true");
            bookingButton.setAttribute("tabindex", "-1");

        }


        // Открытие модального окна

        if (!modal.open) {
            modal.showModal();
        }

        modal.scrollTop = 0;

    }


    /* Нажатие на карточку расписания */

    document.addEventListener("click", event => {

        const lesson = event.target.closest(
            "#schedule .schedule-lesson"
        );

        if (!lesson) return;

        openGroupModal(lesson.dataset.groupId);

    });


    /* Закрытие по крестику */

    modal.querySelector(".group-modal-close")
        .addEventListener("click", () => {

            modal.close();

        });


    /* Закрытие при нажатии за пределами окна */

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            const rect = modal.getBoundingClientRect();

            const outside =
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom;

            if (outside) {
                modal.close();
            }

        }

    });


    /* Переход к блоку тренеров */

    coachLink.addEventListener("click", event => {

        event.preventDefault();

        modal.close();

        const coachSection = document.getElementById("coach");

        if (coachSection) {

            coachSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });


    /* Запрет перехода при отсутствии мест */

    bookingButton.addEventListener("click", event => {

        if (
            bookingButton.getAttribute("aria-disabled") === "true"
        ) {
            event.preventDefault();
        }

    });

}


/* Инициализация после загрузки HTML */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initGroupModal
    );

} else {

    initGroupModal();

}