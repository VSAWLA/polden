function initSchedule() {
    const filterButtons = document.querySelectorAll(
        ".schedule-filters button[data-filter]"
    );
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(item => {
                item.classList.remove("active-schedule");
            });
            button.classList.add("active-schedule");
            currentFilter = button.dataset.filter;
            renderSchedule();
        });
    });
    const dateButton = document.querySelector(
        ".schedule-date-button"
    );
    const dateInput = document.querySelector(
        "#schedule-date-input"
    );
    const dateButtonText = document.querySelector(
        ".date-button-text"
    );
    function formatInputDate(date) {
        const year = date.getFullYear();
        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");
        const day = String(
            date.getDate()
        ).padStart(2, "0");
        return `${year}-${month}-${day}`;
    }
    if (dateButton && dateInput && dateButtonText) {
        dateInput.value = formatInputDate(selectedDate);
        dateButton.addEventListener("click", () => {
            if (typeof dateInput.showPicker === "function") {
                dateInput.showPicker();
            } else {
                dateInput.focus();
                dateInput.click();
            }
        });
        dateInput.addEventListener("change", () => {
            if (!dateInput.value) return;
            const [year, month, day] = dateInput.value
                .split("-")
                .map(Number);
            selectedDate = new Date(year, month - 1, day);
            dateButtonText.textContent =
                selectedDate.toLocaleDateString("ru-RU", {
                    day: "numeric",
                    month: "long"
                });
            renderSchedule();
        });
    }
    renderSchedule();
}
const hoverInitialized = new WeakSet();
function initGroupHover() {
    if (!scheduleGrid || hoverInitialized.has(scheduleGrid)) return;
    const grid = scheduleGrid;
    hoverInitialized.add(grid);
    const highlight = id => grid.querySelectorAll(".schedule-lesson").forEach(lesson => {
        lesson.classList.toggle("group-active", lesson.dataset.groupId === id);
    });
    const handle = (event, clear = false) => {
        const lesson = event.target.closest(".schedule-lesson");
        if (!lesson || !grid.contains(lesson)) return;
        if (event.relatedTarget && lesson.contains(event.relatedTarget)) return;
        highlight(clear ? null : lesson.dataset.groupId);
    };
    grid.addEventListener("mouseover", handleEvent => handle(handleEvent));
    grid.addEventListener("mouseout", event => handle(event, true));
    grid.addEventListener("focusin", event => handle(event));
    grid.addEventListener("focusout", event => handle(event, true));
    grid.addEventListener("click", event => {
        const lesson = event.target.closest(".schedule-lesson");
        if (!lesson) return;
        highlight(lesson.dataset.groupId);
        console.log(groups.find(group => group.id === Number(lesson.dataset.groupId)));
    });
}
function initReveal() {
    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;
    if (!("IntersectionObserver" in window)) return;
    function addReveal(selector, animation = "", delay = 0) {
        document.querySelectorAll(selector).forEach(element => {
            element.classList.add("reveal");
            if (animation) {
                element.classList.add(animation);
            }
            element.style.setProperty(
                "--reveal-delay",
                `${delay}ms`
            );
        });
    }
    addReveal(".wrapper-bg", "reveal-fade", 0);
    addReveal("#hero .header", "reveal-top", 100);
    addReveal("#vika-bg", "reveal-right", 200);
    addReveal("#hero .intro > img", "reveal-left", 250);
    addReveal("#hero .intro > p", "", 400);
    addReveal("#hero .icons-hero", "", 550);
    addReveal("#hero .buttons-hero", "", 700);
    addReveal("#hero .advantages-wrapper", "", 850);
    addReveal(".online-button-block", "reveal-fade", 1000);
    addReveal("#about .about-pic > img", "reveal-left", 0);
    addReveal("#about .stroke-list", "reveal-left", 200);
    addReveal("#about .title", "reveal-right", 100);
    addReveal("#about .title-img", "reveal-right", 200);
    addReveal("#about .about-info > h3", "", 300);
    addReveal("#about .describe", "", 400);
    addReveal("#about .icons-about", "", 500);
    addReveal("#about .black-part-about", "", 200);
    addReveal("#direction .title", "", 0);
    addReveal("#direction .title-img", "", 100);
    addReveal("#direction .p-style", "", 200);
    document.querySelectorAll(".direction-card")
        .forEach((card, index) => {
            card.classList.add("reveal");
            card.style.setProperty(
                "--reveal-delay",
                `${index * 150}ms`
            );
        });
    addReveal("#schedule .title", "", 0);
    addReveal("#schedule .title-img", "", 100);
    addReveal("#schedule .p-style", "", 200);
    addReveal("#schedule .schedule-filters", "", 300);
    addReveal("#schedule .schedule-wrapper", "", 400);
    addReveal("#coach .title", "", 0);
    addReveal("#coach .title-img", "", 100);
    addReveal("#coach .p-style", "", 200);
    addReveal("#coach .slider-coach", "", 300);
    addReveal("#coach .button-coach", "", 100);
    addReveal("#form > img:first-child", "reveal-left", 0);
    addReveal("#form .title", "reveal-right", 100);
    addReveal("#form .title-img", "reveal-right", 200);
    addReveal("#form .p-style", "", 300);
    addReveal("#form .icons-form", "", 400);
    addReveal("#form .contact-form", "", 200);
    addReveal("#contacts .title", "", 0);
    addReveal("#contacts .title-img", "", 100);
    addReveal("#contacts .p-style", "", 200);
    addReveal("#contacts .contacts-block", "", 300);
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(
                        "reveal-visible"
                    );
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0,
            rootMargin: "0px 0px -30px 0px"
        }
    );
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.querySelectorAll(".reveal")
                .forEach(element => {
                    observer.observe(element);
                });
        });
    });
}
function initCoachSlider() {
    const slider = document.querySelector(".slider-coach");
    if (!slider) return;
    const cards = slider.querySelectorAll(".coach-card");
    const prevButton = slider.querySelector(".prev");
    const nextButton = slider.querySelector(".next");
    if (cards.length < 3 || !prevButton || !nextButton) return;
    let currentIndex = 1;
    const totalCards = cards.length;
    function updateCoachSlider() {
        const leftIndex =
            (currentIndex - 1 + totalCards) % totalCards;
        const rightIndex =
            (currentIndex + 1) % totalCards;
        cards.forEach((card, index) => {
            card.classList.remove(
                "left",
                "active",
                "right",
                "hidden"
            );
            if (index === currentIndex) {
                card.classList.add("active");
            }
            else if (index === leftIndex) {
                card.classList.add("left");
            }
            else if (index === rightIndex) {
                card.classList.add("right");
            }
            else {
                card.classList.add("hidden");
            }
        });
    }
    function nextCoach() {
        currentIndex =
            (currentIndex + 1) % totalCards;
        updateCoachSlider();
    }
    function prevCoach() {
        currentIndex =
            (currentIndex - 1 + totalCards) % totalCards;
        updateCoachSlider();
    }
    nextButton.addEventListener("click", nextCoach);
    prevButton.addEventListener("click", prevCoach);
    cards.forEach((card, index) => {
        card.addEventListener("click", () => {
            if (
                card.classList.contains("left") ||
                card.classList.contains("right")
            ) {
                currentIndex = index;
                updateCoachSlider();
            }
        });
    });
    updateCoachSlider();
}
function initBooking() {
    const form = document.querySelector("#booking-form");
    if (!form) return;
    const personInputs = form.querySelectorAll(
        'input[name="person"]'
    );
    const childFields = document.querySelector(
        "#child-fields"
    );
    const childInputs = childFields.querySelectorAll(
        "input, select"
    );
    function updateChildFields() {
        const selectedPerson = form.querySelector(
            'input[name="person"]:checked'
        );
        const isChild =
            selectedPerson?.value === "child";
        childFields.classList.toggle("open", isChild);
        childFields.inert = !isChild;
        childInputs.forEach(input => {
            input.disabled = !isChild;
            input.required = isChild;
        });
    }
    personInputs.forEach(input => {
        input.addEventListener("change", updateChildFields);
    });
    updateChildFields();
    const ageSelect = document.querySelector("#child-age");
    function getAgeText(age) {
        return `${age} ${plural(age, ["год", "года", "лет"])}`;
    }
    for (let age = 5; age <= 18; age++) {
        const option = document.createElement("option");
        option.value = age;
        option.textContent = getAgeText(age);
        ageSelect.appendChild(option);
    }
    const groupSelect = document.querySelector(
        "#booking-group"
    );
    function getGroupSchedule(group) {
        const sameTime = group.sessions.every(session =>
            session.time === group.sessions[0].time
        );
        if (sameTime) {
            const groupDays = group.sessions.map(session =>
                days[session.day]
            ).join("/");
            return `${groupDays} ${group.sessions[0].time}`;
        }
        return group.sessions.map(session =>
            `${days[session.day]} ${session.time}`
        ).join(" / ");
    }
    if (typeof groups !== "undefined") {
        groups.forEach(group => {
            const option = document.createElement("option");
            const schedule = getGroupSchedule(group);
            const places = getPlacesText(group.places);
            const extra = group.extra
                ? `, ${group.extra}`
                : "";
            option.value = group.id;
            option.textContent =
                `${group.name} ${group.age}+${extra} — ${schedule} — ${places}`;
            option.disabled = group.places === 0;
            groupSelect.appendChild(option);
        });
    } else {
        console.error("Массив groups не найден");
    }
    const phone = document.querySelector("#booking-phone");
    function formatPhone(value) {
        let digits = value.replace(/\D/g, "");
        if (digits.startsWith("8")) {
            digits = "7" + digits.slice(1);
        } else if (!digits.startsWith("7")) {
            digits = "7" + digits;
        }
        digits = digits.slice(0, 11);
        let result = "+7";
        if (digits.length > 1) {
            result += " (" + digits.slice(1, 4);
        }
        if (digits.length >= 4) {
            result += ")";
        }
        if (digits.length > 4) {
            result += " " + digits.slice(4, 7);
        }
        if (digits.length > 7) {
            result += "-" + digits.slice(7, 9);
        }
        if (digits.length > 9) {
            result += "-" + digits.slice(9, 11);
        }
        return result;
    }
    phone.addEventListener("focus", () => {
        phone.placeholder = "+7 (___) ___-__-__";
        if (!phone.value) {
            phone.value = "+7";
        }
    });
    phone.addEventListener("input", () => {
        phone.value = formatPhone(phone.value);
        phone.setCustomValidity("");
    });
    phone.addEventListener("keydown", event => {
        if (
            event.key === "Backspace" &&
            phone.selectionStart === phone.value.length &&
            phone.selectionEnd === phone.value.length
        ) {
            event.preventDefault();
            const digits = phone.value.replace(/\D/g, "");
            phone.value = digits.length > 1
                ? formatPhone(digits.slice(0, -1))
                : "";
            phone.setCustomValidity("");
        }
    });
    phone.addEventListener("blur", () => {
        if (phone.value === "+7") {
            phone.value = "";
        }
        phone.placeholder = "Номер телефона";
    });
const submitButton = form.querySelector('button[type="submit"]');
let isSending = false;
form.addEventListener("submit", async event => {
    event.preventDefault();
    if (isSending) return;
    const phoneDigits = phone.value.replace(/\D/g, "");
    if (!/^7\d{10}$/.test(phoneDigits)) {
        phone.setCustomValidity(
            "Введите полный номер телефона"
        );
        phone.reportValidity();
        return;
    }
    phone.setCustomValidity("");
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const data = Object.fromEntries(
        formData.entries()
    );
    const selectedGroup = groups.find(group =>
        group.id === Number(data.group)
    );
    if (!selectedGroup || selectedGroup.places === 0) {
        alert("Пожалуйста, выберите доступную группу.");
        return;
    }
    const schedule = getGroupSchedule(selectedGroup);
    const isChild = data.person === "child";
    const application = {
        name: `${data.lastName} ${data.firstName}`.trim(),
        phone: phoneDigits.replace(/^7/, "8"),
        person: isChild
            ? "Ребёнка"
            : "Себя",
        childName: isChild
            ? `${data.childLastName} ${data.childFirstName}`.trim()
            : "",
        childAge: isChild
            ? data.childAge
            : "",
        direction: selectedGroup.name,
        group: `${selectedGroup.name} ${selectedGroup.age}+`,
        groupId: selectedGroup.id,
        schedule: schedule,
        comment: "Заявка с сайта студии Полдень",
        consent: data.personal_consent === "yes"
    };
    isSending = true;
    submitButton.disabled = true;
    submitButton.classList.add("sending");
    try {
        const response = await fetch(
            "send-application.php",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(application)
            }
        );
        const result = await response.json();
        if (!response.ok || !result.success) {
            throw new Error("Ошибка отправки");
        }
        form.reset();
        updateChildFields();
        document
            .querySelector("#booking-success")
            .showModal();
    } catch (error) {
        document
            .querySelector("#booking-error")
            .showModal();
    } finally {
        isSending = false;
        submitButton.disabled = false;
        submitButton.classList.remove("sending");
    }
});
}
document.addEventListener("DOMContentLoaded", () => {
    initSchedule();
    initReveal();
    initCoachSlider();
    initBooking();
});
function equalizeCoachCards() {
    const cards = [...document.querySelectorAll("#coach .coach-card")];
    if (!cards.length) return;
    const activeCard = cards.find(card =>
        card.classList.contains("active")
    );
    if (!activeCard || !activeCard.offsetWidth) return;
    const cardWidth = activeCard.offsetWidth;
    let maxHeight = 0;
    cards.forEach(card => {
        card.style.removeProperty("min-height");
        card.style.removeProperty("height");
    });
    cards.forEach(card => {
        const originalStyle = card.getAttribute("style");
        card.style.setProperty("display", "block", "important");
        card.style.setProperty("position", "absolute", "important");
        card.style.setProperty("visibility", "hidden", "important");
        card.style.setProperty("width", `${cardWidth}px`, "important");
        card.style.setProperty("max-width", "none", "important");
        card.style.setProperty("height", "auto", "important");
        card.style.setProperty("min-height", "0", "important");
        card.style.setProperty("max-height", "none", "important");
        card.style.setProperty("transform", "none", "important");
        card.style.setProperty("box-sizing", "border-box", "important");
        maxHeight = Math.max(maxHeight, card.offsetHeight);
        if (originalStyle === null) {
            card.removeAttribute("style");
        } else {
            card.setAttribute("style", originalStyle);
        }
    });
    cards.forEach(card => {
        card.style.minHeight = `${maxHeight}px`;
    });
}
window.addEventListener("load", equalizeCoachCards);
if (document.fonts) {
    document.fonts.ready.then(equalizeCoachCards);
}
let coachResizeTimer;
window.addEventListener("resize", () => {
    clearTimeout(coachResizeTimer);
    coachResizeTimer = setTimeout(() => {
        equalizeCoachCards();
    }, 100);
});
function initStudioVideo() {
    const openButton = document.querySelector(
        "#open-studio-video"
    );
    const modal = document.querySelector(
        "#studio-video-modal"
    );
    const video = document.querySelector(
        "#studio-video"
    );
    const closeButton = document.querySelector(
        ".studio-video-close"
    );
    const errorMessage = document.querySelector(
        "#studio-video-error"
    );
    if (!openButton || !modal || !video || !closeButton) {
        return;
    }
    openButton.addEventListener("click", event => {
        event.preventDefault();
        if (modal.open) return;
        modal.showModal();
        document.body.classList.add(
            "studio-video-open"
        );
        if (errorMessage) {
            errorMessage.hidden = true;
        }
        video.play().catch(error => {
            if (
                error.name === "NotSupportedError" &&
                errorMessage
            ) {
                errorMessage.hidden = false;
            }
        });
    });
    closeButton.addEventListener("click", () => {
        modal.close();
    });
    modal.addEventListener("click", event => {
        const rect = modal.getBoundingClientRect();
        const isOutside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
        if (event.target === modal && isOutside) {
            modal.close();
        }
    });
    modal.addEventListener("close", () => {
        video.pause();
        if (video.readyState > 0) {
            video.currentTime = 0;
        }
        document.body.classList.remove(
            "studio-video-open"
        );
        openButton.focus({
            preventScroll: true
        });
    });
    function showVideoError() {
        if (errorMessage) {
            errorMessage.hidden = false;
        }
    }
    video.addEventListener("error", showVideoError);
    video.querySelectorAll("source").forEach(source => {
        source.addEventListener("error", showVideoError);
    });
}
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initStudioVideo
    );
} else {
    initStudioVideo();
}
function initScrollToTop() {
    const button = document.querySelector("#scroll-to-top");
    if (!button) return;
    function updateButton() {
        button.classList.toggle(
            "visible",
            window.scrollY > 400
        );
    }
    window.addEventListener("scroll", updateButton, {
        passive: true
    });
    button.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "instant" : "smooth"
        });
    });
    updateButton();
}
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initScrollToTop
    );
} else {
    initScrollToTop();
}