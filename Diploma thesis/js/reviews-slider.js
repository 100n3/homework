export const sizesSlider = () => {
	new Swiper(".sizes__slider", {
		sliderPerView: "auto",
		centerSlides: true,
		loop: true,
		mousewheel: {
			forceToAxis: true,
		},
		navigation: {
			prevEl: ".sizes__slider-button--prev",
			nextEl: ".sizes__slider-button--next",
		},
	});
};
