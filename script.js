const btnCart = document.querySelector('.cart-icon');
const Cart = document.querySelector('.cart');
const btnClose = document.querySelector('#cart-close');

btnCart.addEventListener('click',() =>{
    Cart.classList.add('cart-active');
});

btnClose.addEventListener('click',() =>{
    Cart.classList.remove('cart-active');
})

document.addEventListener('DOMContentLoaded',loadCoffee);

function loadCoffee(){
    loadContent();
}

function loadContent(){
   //remove food items from cart
   let btnRemove = document.querySelectorAll('.cart-remove');
   btnRemove.forEach((btn)=>{
    btn.addEventListener('click',removeItem);
   });

   //product item change event
   let qtyElments = document.querySelectorAll('.cart-quantity');
   qtyElments.forEach((input)=>{
    input.addEventListener('change',changeQty);
   });

   //product cart
   let CartBtns = document.querySelectorAll('.add-cart');
   CartBtns.forEach((btn)=>{
    btn.addEventListener('click',addCart);
   });

   updateTotal();
}


//remove item
function removeItem(){
    if(confirm('Are Your Sure to Remove')){
        let title = this.parentElement.querySelector('.cart-coffee-title').innerHTML;
        itemList = itemList.filter(el=>el.title!=title);
        this.parentElement.remove();
        updateTotal();
    }
}

//change quantity
function changeQty(){
    if(isNaN(this.value) || this.value < 1){
        this.value = 1;
    }
    updateTotal();
    
}


let itemList = [];

//Add cart
function addCart(){
    let coffee=this.parentElement
    let title =coffee.querySelector('.coffee-title').innerHTML;
    let price =coffee.querySelector('.coffee-price').innerHTML;
    let imgSrc=coffee.querySelector('.coffee-img').src;

    //console.log(title,price,imgSrc);

   let newProduct = { title, price, imgSrc };

    // Check if product already exists
    if(itemList.find(el => el.title === newProduct.title)){
        alert("Product Already added in Cart");
        return;
    } else {
        itemList.push(newProduct);
    }



    let newProductElement=createCartProduct(title,price,imgSrc);
    let element=document.createElement('div');
    element.innerHTML=newProductElement;
    let cartBasket=document.querySelector('.cart-content');
    cartBasket.append(element);
    loadContent()
}

function createCartProduct(title, price, imgSrc) {     
    return `     
        <div class="cart-box">         
            <img src="${imgSrc}" class="cart-img">          

            <div class="detail-box">             
                <div class="cart-coffee-title">${title}</div>              

                <div class="price-box">                 
                    <div class="cart-price">${price}</div>                 
                    <div class="cart-amt">${price}</div>             
                </div>              

                <input type="number" value="1" class="cart-quantity">         
            </div>          

            <ion-icon name="trash" class="cart-remove"></ion-icon>     
        </div>     
    `;
}

function updateTotal()
{
    const cartItems=document.querySelectorAll('.cart-box');
    const totalValue=document.querySelector('.total-price');

    let total = 0;

    cartItems.forEach(product=>{
        let priceElement=product.querySelector('.cart-price');
        let price=parseFloat(priceElement.innerHTML.replace("Rs.",""));
        let qty=product.querySelector('.cart-quantity').value;
        total+=(price*qty);
        product.querySelector('.cart-amt').innerHTML="Rs."+price*qty;
    });

    totalValue.innerHTML='Rs.'+total;

    //Add Product Count in Cart Icon
    const  cartCount=document.querySelector('.cart-count');
    let count=itemList.length;
    cartCount.innerHTML=count;

    if(count==0){
        cartCount.style.display = 'none';
    }else{
        cartCount.style.display = 'block';

    }
}

//Search Product

const searchInput = document.getElementById('search-input');

searchInput.addEventListener('keyup', () => {
    let filter = searchInput.value.toLowerCase();
    let coffeeItems = document.querySelectorAll('.coffee-cup');

    coffeeItems.forEach(item => {
        let title = item.querySelector('.coffee-title').innerText.toLowerCase();

        if (title.includes(filter)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});


//Star Rating
document.querySelectorAll('.stars').forEach(starGroup => {
    const stars = starGroup.querySelectorAll('.star');

    stars.forEach(star => {
        star.addEventListener('click', () => {
            let rating = star.getAttribute('data-value');

            stars.forEach(s => {
                s.classList.remove('active');
                if (s.getAttribute('data-value') <= rating) {
                    s.classList.add('active');
                }
            });
        });
    });
});


const track = document.querySelector(".review-track");
const slides = document.querySelectorAll(".review-card");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function showSlide() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide();
});

prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide();
});

/* Auto slide every 4 seconds */
setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide();
}, 4000);






