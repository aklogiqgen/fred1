let heroPage = document.getElementById("page-hero-section");
let pageHeight = heroPage.offsetHeight;
let content = document.getElementById("content");
let contentHeight = content.offsetHeight;

let svg = document.getElementById("svg-scrolled");

// console.log(pageHeight);
// console.log(contentHeight);
// console.log(pageHeight - contentHeight)
// console.log(window.scrollY)
window.addEventListener("scroll", function() {
    let navbar = document.getElementById("navbar");
    let scrollPosition = window.scrollY; // Current scroll position
    // console.log(scrollPosition);
    let limit = pageHeight - contentHeight;
    if (scrollPosition > limit && limit !== 0) {
        navbar.style.backgroundColor = "white";
        navbar.style.color = "black";
        svg.style.fill = "black";
        navbar.style.border = "solid 0.5px lightgray";
    } else {
        navbar.style.color = "white";
        svg.style.fill = "white";
        navbar.style.backgroundColor = "transparent";
        navbar.style.border = "0";
    }
});


// HORIZONTAL SCROLLING 


let stickySections = document.querySelector(".sticky");
// // console.log(stickySections);
// let images = [
//     "https://a.storyblok.com/f/253646/2160x3024/544a7d18de/baguette-bag-tight-crop-julianne-s-fav.jpg/m/",
//     "https://cdn.shopify.com/s/files/1/0833/1798/1506/files/ALLTHEFRILLS_45X45CMTROPICALTEALLINEN_TEALBLUESHEERFRILLSQUAREANDSilos_063_web.jpg?v=1729163349",
//     "https://cdn.shopify.com/s/files/1/0833/1798/1506/files/ALLTHEFRILLS-TROPICALTEALBOLSTERWITHTEALBLUEPIPING55X15CMSilos_118_web.jpg?v=1729163292",
//     "https://cdn.shopify.com/s/files/1/0833/1798/1506/files/LESGRANDESFLEUR.4X60CMX60CM-Sulphur-VERSION2Silos_098_web.jpg?v=1729163789"
// ];

// images.forEach(img => {
//     let image = document.createElement("img");
//     image.src = img;
//     stickySections.querySelector(".horizontal-scroll").appendChild(image);

// });

window.addEventListener("scroll", (e) => {
    // console.log(stickySections);
    transform(stickySections);

})

function transform(section) {
    let offsefTop = section.parentElement.offsetTop;
    let scrollY = window.scrollY;

    let scrollSection = section.querySelector(".horizontal-scroll");
    let percentage = ((scrollY - offsefTop) / window.innerHeight) * 100;

    percentage = percentage < 0 ? 0 : percentage > 400 ? 400 : percentage;

    scrollSection.style.transform = `translate3d(${-(percentage)}vw, 0, 0)`;
}



// HOVER EFFECT


let images = [
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/files/Baguette_Bag_Close_Up.jpg?v=1728296912",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Greek_Pitcher_N_2_NF_4_63fe77a5-1cd9-4206-a752-046a59a55818.jpg?v=1739146913",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Arrancina-Lilac_Patrizia_Italiano_01.jpg?v=1721695785",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_CI_Citron-Lemon-Tartlet.jpg?v=1732489490",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/LES-GRANDES-FLUER-STORY---THE-SUMMER-LOVIN-EDIT_Resized.jpg?v=1729662573",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Look_v5_Page_05_Image_0001.jpg?v=1729662620",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Look_v5_Page_11_Image_0001.jpg?v=1700365332",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Look_v5_Page_01_Image_0001.jpg?v=1729662727",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Look_v5_Page_11_Image_0001_0e122d34-4597-4550-bc38-6b107fb54ccc.jpg?v=1729814402",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Look_v5_Page_02_Image_0001.jpg?v=1700365275",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Look_v5_Page_29_Image_0001.jpg?v=1729662966",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Look_v5_Page_23_Image_0001.jpg?v=1700365598",
    "https://cdn.shopify.com/s/files/1/0833/1798/1506/collections/Fred_Home_Look_v5_Page_04_Image_0001.jpg?v=1700366801"
]

let parapraphs = [
    "This isn’t merely a bag—it’s an objet d’art.",

    "INI CERAMIQUE is a Bourgogne-based studio by Inhee Ma, crafting minimalist wabi-sabi ceramics that blend art, nature, and craftsmanship.",

    "Explore the world of Patrizia Italiano, where each piece is sure to make a statement in your home.",

    "Indulge in the opulence of Fred's exclusive Italian table Candles, crafted to perfection.",

    "Offering a harmonious blend of vibrant florals and enchanting frills, paired with subtle yet striking Panthera-inspired prints.",

    "Luxurious, reversible 100% cotton pile Italian velvet cushions adorned with a plush, vibrant double brush fringing to finish.",

    "A consistently soft and welcoming collection that lends itself to almost any of the Fred Home editions.",

    "The perfect accompaniment to any Fred Home Edit, bringing joy to any setting.",

    "Milky ivory bouclé, moonlight metallics and sumptuous French velvets are nothing but unadulterated chic.",

    "Printed onto fine, 100% Belgian linen, this beautiful selection is both worldly and timeless.",

    "From coastal homes to inner city sanctuaries, these contemporary yet timeless cushions elevate any outdoor space.",

    "Enhance your tablescape with the highest quality table linen.",

    "Dream of balmy nights with this 100% full bodied, Spanish Linen collection finished with handmade fringe."


]

let colors = ["#886F68", "#d2d6e7", "#9E788F", "#E7CEE3", "#D9D2B6", "#ADBF97", "#A6A2A2", "#F2F6D0", "#e79c09", "#E4B1AB", "#D5B942", "#139A43", "#847577"]
let extra = ["#E3C16F", "#D3A588", "#ADB2D3"]
// console.log(images[9])
// console.log(parapraphs.length)
// console.log(images.length);
let headings = [...document.querySelectorAll(".products-names h1")];
let productInfo = document.querySelector(".product-info");

// console.log(headings);
// console.log(headings.length);

let imageEl = document.querySelector(".products-section-desktop img");
let container = document.querySelector(".products-section-desktop article");
// console.log(container);
let newArrival = document.querySelector(".new-arrival");
let addMoreSection = document.querySelector(".add-more-section");
// let head2 = document.querySelector(".head2");

document.addEventListener("mouseover", function(event) {
    index = headings.indexOf((event.target));
    // console.log(index);
    if (index != -1) {
        hoverEffect(event.target, index)
    }
});

function hoverEffect(element, index) {
    console.log(element);
    element.addEventListener("mouseover", () => {
        imageEl.src = images[index];
        container.style.backgroundColor = colors[index];
        let headings = container.querySelectorAll("h1");
        headings.forEach(heading => {
            heading.style.opacity = "0.3";
            heading.style.transition = "opacity 0.5 ease"
        })
        imageEl.style.transition = "src 10s ease";
        container.style.transition = "background 0.5s ease";
        element.style.transform = "translateX(20px)";
        element.style.transition = "transform 0.5s ease";
        element.style.opacity = "1";

        navbar.style.backgroundColor = colors[index];
        // container.style.backdropFilter = "blur(10px)";
        newArrival.style.backgroundColor = colors[index];
        newArrival.style.transition = "background 0.5s ease";
        addMoreSection.style.backgroundColor = colors[index];
        addMoreSection.style.transition = "background 0.5s ease";
        productInfo.textContent = parapraphs[index];
        // productInfo.style.transition = "all 0.5 ease"
    })
    element.addEventListener("mouseout", () => {
        imageEl.src = "https://cdn.shopify.com/s/files/1/0833/1798/1506/files/Baguette_Bag_Close_Up.jpg?v=1728296912";
        container.style.backgroundColor = "white";
        element.style.transform = "translateX(0px)";
        navbar.style.backgroundColor = "white";
        let headings = container.querySelectorAll("h1");
        newArrival.style.backgroundColor = ""
        productInfo.textContent = parapraphs[0]
        addMoreSection.style.backgroundColor = "";
        headings.forEach(heading => {
            heading.style.opacity = "1";

        })
    })
}


// FOOTER UNFIX 

// let fixer = document.querySelector(".fixer");
// let pageFooter = document.querySelector(".page-footer");
// let footerFixHeight = fixer.offsetTop;
// console.log(footerFixHeight)

// window.addEventListener("scroll", () => {
//     if (footerFixHeight < window.scrollY) {

//         pageFooter.style.zIndex = "999";
//         console.log("success")
//     }
//     else {
//         pageFooter.style.zIndex = "-2";
//         console.log("fail")
//     }

// })