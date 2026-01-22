document.addEventListener('DOMContentLoaded', function () {
	var menuToggle = document.getElementById('menuToggle');
	var mobileMenu = document.getElementById('mobileMenu');

	if (!menuToggle || !mobileMenu) return;

	function showMobileMenu(show) {
		if (show) {
			mobileMenu.style.display = 'block';
			mobileMenu.setAttribute('aria-hidden', 'false');
			menuToggle.setAttribute('aria-expanded', 'true');
		} else {
			mobileMenu.style.display = 'none';
			mobileMenu.setAttribute('aria-hidden', 'true');
			menuToggle.setAttribute('aria-expanded', 'false');
		}
	}

	menuToggle.addEventListener('click', function (e) {
		if (window.innerWidth > 768) {
			showMobileMenu(false);
			return;
		}

		var isHidden = mobileMenu.style.display === 'none' || mobileMenu.style.display === '';
		showMobileMenu(isHidden);
	});

	document.addEventListener('click', function (e) {
		if (window.innerWidth > 768) return;
		if (!mobileMenu.contains(e.target) && e.target !== menuToggle) {
			showMobileMenu(false);
		}
	});

	window.addEventListener('resize', function () {
		if (window.innerWidth > 768) {
			showMobileMenu(false);
		}
	});
});

function showTab(index){
	let tabs = document.querySelectorAll('.tab');
	let contents = document.querySelectorAll('.tab-content');

	tabs.forEach(tab => tab.classList.remove('active'));
	contents.forEach(content => content.classList.remove('active'));

	tabs[index].classList.add('active');
	contents[index].classList.add('active');
}
