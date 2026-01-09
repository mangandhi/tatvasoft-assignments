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

	// <= 768px
	menuToggle.addEventListener('click', function (e) {
		if (window.innerWidth > 768) {
			showMobileMenu(false);
			return;
		}

		var isHidden = mobileMenu.style.display === 'none' || mobileMenu.style.display === '';
		showMobileMenu(isHidden);
	});

	// Close when clicking outside 
	document.addEventListener('click', function (e) {
		if (window.innerWidth > 768) return;
		if (!mobileMenu.contains(e.target) && e.target !== menuToggle) {
			showMobileMenu(false);
		}
	});

	// Close or reset menu state when resizing to larger screens
	window.addEventListener('resize', function () {
		if (window.innerWidth > 768) {
			showMobileMenu(false);
		}
	});

	// Make mobile menu items mirror the sidebar clicks (optional behavior)
	// var mobileItems = document.querySelectorAll('#mobileMenu .mobile-item');
	// mobileItems.forEach(function (it) {
	// 	it.addEventListener('click', function () {
	// 		// close menu after selection
	// 		showMobileMenu(false);
	// 		// you can add navigation logic here if needed
	// 	});
	// });
});
