jQuery(document).ready(function ($){
    $('.slider').owlCarousel({
    loop:true,
    margin:10,
    rtl:true,
    nav:true,
    items:1,
    navText: ['<i class="fa fa-angle-left"></i>','<i class="fa fa-angle-right"></i>']
})
 $('.main-content-box-slider').owlCarousel({
    loop:true,
    margin:10,
    rtl:true,
    nav:true,
    navText: ['<i class="fa fa-angle-left"></i>','<i class="fa fa-angle-right"></i>'],
    responsive:{
        0:{
            items:1,
            nav:true
        },
        768:{
            items:2,
            nav:true  
        },
       1366:{
        items:3,
       }
        
    }

})
 $('.main-slider-comment').owlCarousel({
    loop:true,
    margin:10,
    rtl:true,
    nav:false,

    responsive:{
        0:{
            items:1,
            nav:true
        },
        768:{
            items:2,
            nav:false
        },
       1366:{
        items:2,
       }
        
    }
})
  $('#sidebar1').stick_in_parent();
})