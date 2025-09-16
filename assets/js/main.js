// PRELOADER
const preloader = document.querySelectorAll('.preloader')
preloader.forEach(loader => {
    window.addEventListener('load', ()=>{
        loader.classList.add('hidden')
    })
});

// DROPDOWN 
const dropdown = document.querySelectorAll('.dropdown')
dropdown.forEach(el => {
    let trigger = el.querySelector('.dropdown-trigger')
    trigger.addEventListener('click', ()=>{
        el.classList.toggle('active')
    })
    window.addEventListener('click', (e)=>{
        if (e.target != e.target.closest('.dropdown') && e.target != trigger) {
            el.classList.remove('active')
        }
    })
});

// STICKY MENU
const headerArea = document.querySelectorAll('.header-area')
headerArea.forEach(area => { 
    let height;
    let scrollUp = document.querySelector('.scrollUp')
    window.addEventListener('resize', ()=>{addHeaderHeight()})
    window.addEventListener('load', ()=>{addHeaderHeight()})
    function addHeaderHeight() {
        height = area.clientHeight
        heightHeaderTop = area.querySelector('.header-top').clientHeight
        document.documentElement.style.setProperty('--header-h', height + 'px')
        document.documentElement.style.setProperty('--header-t-h', heightHeaderTop + 'px')
    }
    window.addEventListener('scroll', ()=>{
        if (window.scrollY > height) {
            area.classList.add('sticky')
            scrollUp.classList.add('sticky')
        }else{
            area.classList.remove('sticky')
            scrollUp.classList.remove('sticky')
        }
    })

    scrollUp.addEventListener('click', ()=>{        
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    })
});



// clone menu to sidebar
const mainmenu = document.querySelectorAll('.mainmenu')
mainmenu.forEach(wrap => {
    let linkUl = wrap.querySelector('ul')
    let sidebarMenu = document.querySelector('.sidebar-menu')
    sidebarMenu.appendChild(linkUl.cloneNode(true))
});


// sidebar menu clicking event
const resBar = document.querySelectorAll(
    ".humberger-bar, .sidebar-slide-overlay"
);
resBar.forEach((btn) => {
    btn.addEventListener("click", () => {
        sidebarMenuAction();
    });
});
function sidebarMenuAction() {
    for (let i = 0; i < resBar.length; i++) {
        resBar[i].classList.toggle("active");
    }
    document.querySelector(".sidebar-slide").classList.toggle("active");
}

// COOKIES ALERT
const cookieAlert = document.querySelectorAll('.cookie-alert')
cookieAlert.forEach(wrap => {
    let btn = wrap.querySelector('.close')
    if (!getCookie("acceptCookies")) {
        wrap.classList.add("show");
    }
    btn.addEventListener("click", function () {
        setCookie("acceptCookies", true, 60);
        wrap.classList.remove("show");
    });
    
    function setCookie(cname, cvalue, exdays) {
        var d = new Date();
        d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
        var expires = "expires=" + d.toUTCString();
        document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
    }

    function getCookie(cname) {
        var name = cname + "=";
        var decodedCookie = decodeURIComponent(document.cookie);
        var ca = decodedCookie.split(';');
        for (var i = 0; i < ca.length; i++) {
            var c = ca[i];
            while (c.charAt(0) === ' ') {
                c = c.substring(1);
            }
            if (c.indexOf(name) === 0) {
                return c.substring(name.length, c.length);
            }
        }
        return "";
    }

});



// FAQ ACCOURDION
const faqWrap = document.querySelectorAll('.faq-box-wrap')
faqWrap.forEach(wrap => {
    let faqBox = wrap.querySelectorAll('.faq-box')
    faqBox.forEach(bx => {
        let title = bx.querySelector('.faq-box-title')
        let body = bx.querySelector('.faq-box-body')
        if (bx.classList.contains('active')) {
            body.style.maxHeight = body.scrollHeight + 'px'
        }
        title.addEventListener('click', ()=>{
            if (bx.classList.contains('active')) {
                bx.classList.remove('active')
                body.style.maxHeight = null;
            }else{
                for (let i = 0; i < faqBox.length; i++) {
                    faqBox[i].classList.remove('active')
                    faqBox[i].querySelector('.faq-box-body').style.maxHeight = null;
                }
                bx.classList.add('active')
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        })
    });
});

// applyLergestheight
window.addEventListener('load',()=>{
    applyLergestheight(document.querySelectorAll('.service-item'))
})
window.addEventListener('resize',()=>{
    applyLergestheight(document.querySelectorAll('.service-item'))
})
function applyLergestheight(items) {
    const itemheight = []
    items.forEach(item => {
        item.style.height = 'auto'
        itemheight.push(item.getBoundingClientRect().height)
    });
    items.forEach(item => {
        item.style.height = Math.max.apply(null, itemheight) + 'px'
    });
}


// LAZY LOADING IMAGES
var lazyloadImages = document.querySelectorAll("img.lazy");   
function lazyload () {
    var scrollTop = window.pageYOffset;
    lazyloadImages.forEach(function(img) {
        if(img.getBoundingClientRect().top <= (window.innerHeight + scrollTop)) {
            img.src = img.dataset.src;
            img.previousElementSibling.srcset = img.previousElementSibling.dataset.srcset;
            img.classList.remove('lazy');
        }
    });
    if(lazyloadImages.length == 0) { 
        document.removeEventListener("scroll", lazyload);
        window.addEventListener("load", lazyload);
        window.removeEventListener("resize", lazyload);
        window.removeEventListener("orientationChange", lazyload);
    }
}
document.addEventListener("scroll", lazyload);
window.addEventListener("load", lazyload);
window.addEventListener("resize", lazyload);
window.addEventListener("orientationChange", lazyload);


