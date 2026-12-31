(() => {
    const search = document.querySelector("[data-roster-search]");
    if (!search) return;
    const plan = document.querySelector("[data-roster-plan]");
    const state = document.querySelector("[data-roster-state]");
    const count = document.querySelector("[data-roster-count]");
    const cards = Array.from(document.querySelectorAll("[data-attendance-card]"));
    const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f.\s-]/g, "").toLowerCase();
    function filter() {
        let visible = 0;
        cards.forEach(card => {
            const selected = card.querySelector("[data-attendance-state]:checked")?.value || "";
            const matches = normalize(card.dataset.rosterName).includes(normalize(search.value))
                && (!plan.value || card.dataset.rosterPlanId === plan.value)
                && (state.value === "todos" || state.value === selected);
            card.hidden = !matches;
            if (matches) visible += 1;
        });
        count.textContent = `Mostrando ${visible} de ${cards.length} clientas. Al guardar se conservan las selecciones de toda la sesión.`;
    }
    search.addEventListener("input", filter);
    [plan, state].forEach(input => input.addEventListener("change", filter));
    cards.forEach(card => card.addEventListener("change", filter));
    filter();
})();
