"use strict";



/* WOW Animation S */

    var wow = new WOW({

        boxClass:     'wow',

        animateClass: 'animated',

        offset:       100,

        mobile:       false,

        live:         true,

        callback:     function(box) {},

        scrollContainer: null

    });

    wow.init();

/* WOW Animation E */
/* Our Success Story Slider Section S */

    var owlBannerSliderMain = 1, owlContactClassName = '.banner_slider';
    var owlContactLoop = false,
        owlContactItemLength = $(owlContactClassName + ' .owl-carousel .item').length,
        owlContactBanner = $(owlContactClassName + ' .owl-carousel');
    if (owlContactItemLength < owlBannerSliderMain) { $(owlContactClassName).find('.owl-controls').css('display', 'none');}
    if (owlContactItemLength > owlBannerSliderMain) { owlContactLoop = true; } else { owlContactLoop = false; }

    owlContactBanner.owlCarousel({
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
        loop: owlContactLoop,
        responsiveClass:true,
        mouseDrag: true,
        touchDrag: true,
        pullDrag: true,
        margin: 0,
        autoplay: true,
        dotsEach: true,
        autoplayHoverPause: false,
        autoplayTimeout: 5000,
        smartSpeed: 5000,
        responsive : {
            0 : { items: 1, dots: false, nav: false },
        }
    });

/* Our Success Story Slider Section E */


    var owlBannerSliderMain = 1, owlContactClassName = '.productRelated-wrapper';
    var owlContactLoop = false,
        owlContactItemLength = $(owlContactClassName + ' .owl-carousel .item').length,
        owlContactBanner = $(owlContactClassName + ' .owl-carousel');
    if (owlContactItemLength < owlBannerSliderMain) { $(owlContactClassName).find('.owl-controls').css('display', 'none');}
    if (owlContactItemLength > owlBannerSliderMain) { owlContactLoop = true; } else { owlContactLoop = false; }
    owlContactBanner.owlCarousel({
        animateOut: 'fadeOut',
        animateIn: 'fadeIn',
        loop: owlContactLoop,
        mouseDrag: true,
        touchDrag: true,
        pullDrag: false,
        margin: 16,
        autoplay: true,
        dotsEach: true,
        autoplayHoverPause: false,
        autoplayTimeout: 10000,
        smartSpeed: 2000,
        responsive : {
            0 : { items: 1, dots: false, nav: false },
            480 : { items: 2, dots: false, nav: false },
            768 : { items: 3, dots: false, nav: false },
            1024 : { items: 4, dots: false, nav: false }
        }
    });

    $('.banner_slider .owl-carousel').owlCarousel({
        loop:true,
        margin:10,
        responsiveClass:true,
        nav:true,
        loop:false,
        responsive:{
            0:{
                items:1,
                nav:true
            }
        }
    })

    $(document).ready(function(){
      $("#checkDiscoucntCartLink").click(function(){
        $(this).parent().parent().addClass("active");
      });
    });

    // $(window).scroll(function() {    
    //     var scroll = $(window).scrollTop();
    //     if (scroll >= 10) {
    //         $("header").addClass("stickyHeader");
    //     } else {
    //         $("header").removeClass("stickyHeader");
    //     }
    // });
    $(".deliverBox").click(function() {
        // Select all list items
        var listItems = $(".deliverBox");
        listItems.remove("active");  
        // Remove 'active' tag for all list items
        for (let i = 0; i < listItems.length; i++) {
            listItems[i].classList.remove("active");
        }
        // Add 'active' tag for currently selected item
        this.classList.add("active");
    });
    $(".shippinBox").click(function() {
        // Select all list items
        var listItems = $(".shippinBox");
        listItems.remove("active");  
        // Remove 'active' tag for all list items
        for (let i = 0; i < listItems.length; i++) {
            listItems[i].classList.remove("active");
        }
        // Add 'active' tag for currently selected item
        this.classList.add("active");
    });
    $(document).ready(function(){
        $('.text-field-input').on('focus', function(){
            $(this).closest('.field-wrapper').addClass('focused');
        });  
        $('.text-field-input').on('blur', function(){
            if  ( $(this).val() === '') {
                $(this).closest('.field-wrapper').removeClass('focused');
            }
        });
    });

// const sliderThumbs = new Swiper('.slider__thumbs .swiper-container', {
//     direction: 'vertical',
//     slidesPerView: 5,
//     spaceBetween: 24,
//     navigation: {
//         nextEl: '.slider__next',
//         prevEl: '.slider__prev'
//     },
//     pagination: {
//       el: ".swiper-pagination",
//     },
//     freeMode: true,
//     breakpoints: {
//         0: {
//             direction: 'horizontal',
//         },
//         1024: {
//             direction: 'vertical',
//         }
//     }
// });
// const sliderImages = new Swiper('.slider__images .swiper-container', {
//     direction: 'horizontal',
//     loop: true,
//     slidesPerView: 1,
//     spaceBetween: 0,
//     allowTouchMove: true,
//     navigation: {
//         nextEl: '.slider__next',
//         prevEl: '.slider__prev'
//     },
//     pagination: {
//       el: ".swiper-pagination",
//     },
//     grabCursor: true,
//     thumbs: {
//         swiper: sliderThumbs
//     },
// });