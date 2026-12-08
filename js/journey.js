jQuery(function ($) {
    const steps = $("#journey-steps .journey-step");
    const nextButton = $(".journey-next");
    const progress = $("#journey-progress");
    const count = $("#journey-count");
    const links = $("#journey-links");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let revealed = 0;

    function updateProgress() {
        const complete = revealed === steps.length;
        progress.val(revealed);
        count.text(revealed + " of " + steps.length);
        links.prop("hidden", !complete);
        nextButton.text(complete ? "Start again" : "Next course");
    }

    nextButton.on("click", function () {
        if (revealed === steps.length) {
            steps.stop(true).prop("hidden", true)
                .removeClass("is-revealing").css({ left: "", opacity: "" });
            revealed = 0;
            updateProgress();
            return;
        }

        const step = steps.eq(revealed);
        if (!reducedMotion.matches) {
            step.css({ left: "-2rem", opacity: 0 })
                .addClass("is-revealing");
        }
        step.prop("hidden", false);
        if (!reducedMotion.matches) {
            step.animate({ left: 0, opacity: 1 }, 520, "swing", function () {
                step.css({ left: "", opacity: "" });
            });
        }
        revealed += 1;
        updateProgress();
    });

    updateProgress();
    nextButton.prop("hidden", false);
});
