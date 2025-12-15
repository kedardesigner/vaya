"use strict";

/* Page Home Loader S */
	$(window).on('load',function() {
	    $('.page_loader').delay(0).fadeOut('slow');
	    $('.page_loader_container').delay(0).fadeOut('slow');
	    $('body').delay(0).css({'overflow':'visible'});
	});
/* Page Home Loader E */