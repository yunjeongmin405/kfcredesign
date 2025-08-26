$(function(){
    $('header .inner .hMenu .menu li').click(function(){
        $('header .inner .hMenu .menu li ul li').toggleClass('active')
    })
})