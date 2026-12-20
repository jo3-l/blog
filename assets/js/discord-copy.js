// Copies the Discord username on click, confirming in the tooltip and to screen readers.
// Escape hides the tooltip until the pointer leaves or focus moves (WCAG 1.4.13).
const button = document.querySelector(".discord-container");
if (button) {
	const status = button.nextElementSibling;
	const COPIED_DURATION_MS = 2000;
	let copiedTimer;

	button.addEventListener("click", async () => {
		button.classList.remove("dismissed");
		try {
			await navigator.clipboard.writeText(button.dataset.username);
		} catch {
			return;
		}
		button.classList.add("copied");
		status.textContent = "Copied Discord username";
		clearTimeout(copiedTimer);
		copiedTimer = setTimeout(() => {
			button.classList.remove("copied");
			status.textContent = "";
		}, COPIED_DURATION_MS);
	});

	document.addEventListener("keydown", (event) => {
		const tooltipShown = button.matches(":hover, :focus-visible, .copied");
		if (event.key === "Escape" && tooltipShown) button.classList.add("dismissed");
	});
	const undismiss = () => button.classList.remove("dismissed");
	button.addEventListener("mouseleave", undismiss);
	button.addEventListener("blur", undismiss);
}
