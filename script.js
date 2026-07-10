const images = document.querySelectorAll(".image");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openImage(src){
    lightbox.style.display="flex";
    lightboxImg.src=src;
}

function closeImage(){
    lightbox.style.display="none";
}

window.onclick=function(e){
    if(e.target==lightbox){
        closeImage();
    }
}

function filterSelection(category){

    images.forEach(image=>{

        if(category=="all"){
            image.classList.remove("hide");
        }

        else{

            if(image.classList.contains(category)){
                image.classList.remove("hide");
            }

            else{
                image.classList.add("hide");
            }

        }

    });

}
