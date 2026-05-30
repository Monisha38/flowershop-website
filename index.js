
window.onload = function(){

   setTimeout(() => {
      alert("🎉 Special Offer! Get 20% OFF on all Flowers 🌸");
   }, 4000);

}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        let navbar = document.querySelector('.navbar-collapse');
        let bsCollapse = bootstrap.Collapse.getInstance(navbar);

        if (bsCollapse) {
            bsCollapse.hide();
        }
    });
});

let count = 0;

function cartMsg(){
    count++;
   alert("Flower Added To Cart 🌸");
   document.getElementById("cart-count").innerText = count;
}


function addto(){
    alert("Please select Flowerpart ❤️");
}

function darkMode(){
    document.body.classList.toggle("dark");
}

function heart(){
alert("Added to Wishlist ❤️");
}

function rating(num){
   alert("⭐ " + num + "/5 Rating");
}

function but(){
    document.getElementById("o1").style.border = "2px solid red";
}

function buttt(){
      document.getElementById("o2").style.border = "2px solid red";
}

function butt(){
     document.getElementById("o3").style.border = "2px solid red";
}

function submit(){
    if(true){
     let name1 = document.getElementById("o1").value;
      let name2 = document.getElementById("o2").value;
       let name3 = document.getElementById("o3").value;
       console.log(name1);
        console.log(name2);
         console.log(name3);
    alert("Submitted Successfully 🌸");

        document.getElementById("o1").value = "";
        document.getElementById("o2").value = "";
        document.getElementById("o3").value = "";
    }
    else{
          alert("Please fill all fields 😅");
    }
}

function user(){
    alert("Welcome to Flower Shop 🌸");
}