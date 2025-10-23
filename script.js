$(function() {
    
    $("#accordion").accordion({
        collapsible: true,  
        heightStyle: "content" 
    });

    $("#datepicker").datepicker({
        showAnim: "slideDown", 
        dateFormat: "dd-mm-yy" 
    });

    $("#tabs").tabs();

    $('.owl-carousel').owlCarousel({
        loop: true,        
        margin: 15,         
        nav: true,          
        autoplay: true,   
        autoplayTimeout: 3000,
        responsive: {          
            0: {
                items: 1     
            },
            600: {
                items: 2      
            },
            1000: {
                items: 3     
            }
        }
    });

    $("#slider").slider({
        value: 50,            
        min: 0,             
        max: 100,            
        step: 1,            
        range: "min",        
        slide: function(event, ui) {
            $("#amount").val(ui.value);
        }
    });
    $("#amount").val($("#slider").slider("value"));

});