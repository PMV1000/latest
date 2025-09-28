document.addEventListener('DOMContentLoaded', ()=>{
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        const Y= window.scrollY;
        if(header){
            if (Y > 1) {
                header.classList.add('headerActive');
                console.log('Header scrolled');
            }
            else{
                header.classList.remove('headerActive');
                console.log('Header not scrolled');
            }
        }
      
    })


    const menuBar = document.querySelector('.menu-bar');
    const mnToggle =document.querySelector('.mn-tongue')
    if (menuBar && mnToggle) {
        menuBar.addEventListener('click', () => {
            mnToggle.classList.toggle('active');
            console.log('Menu bar clicked');
        });
    }


    // slide

    const containSlide = document.querySelector('.aspect-ratio-169') 
    const ImgSlides = document.querySelectorAll('.aspect-ratio-169 img');
    const MoveSigns = document.querySelectorAll('.MoveSign');
    const dots= document.querySelectorAll('.dots div');

    if (containSlide !== null && ImgSlides.length !== 0 && MoveSigns.length !== 0 && dots.length !== 0) {

      ImgSlides.forEach((img,index)=>{
            img.style.left=`${index * 100}%`;
        
        })


        let index=1;
        const quanImg =ImgSlides.length

        function changeSlide(index) {
            
            containSlide.style.left= `-${index * 100}%`;
        

            const dotActive = document.querySelector('.dotActive');
            if (dotActive) {
                dotActive.classList.remove('dotActive');
            }
            if (dots[index]) {
                dots[index].classList.add('dotActive');
            
            } 
        
            else {
                console.error('Dot not found for index:', index);
            }
        
        
        }


        dots.forEach((Dot, index)=>{
            Dot.addEventListener('click',()=>{
                changeSlide(index);
                
            })

        })


        MoveSigns.forEach((sign,indexS) => {
            sign.addEventListener('click', () => {

            
                switch(indexS){
                    case 0: 
                        index--;
                        if (index < 0) {
                            index = quanImg - 1;
                        }
                        break;
                    case 1:
                        index++;
                        if (index >= quanImg) {
                            index = 0;
                        }
                        break;
                }
                // if (sign.textContent === '	&#60;') {
                //     index--;
                //     if (index < 0) {
                //         index = quanImg - 1;
                //     }
                // } else if (sign.textContent === '	&#62;') {
                //     index++;
                //     if (index >= quanImg) {
                //         index = 0;
                //     }
                // }
                changeSlide(index);
            
            });
        });

        setInterval(()=>{
            changeSlide(index);
            index++;
            if(index>= quanImg){
                console.log('reset');

                index=0;}
            
            
            // containSlide.scrollLeft += containSlide.offsetWidth;  
            
            // containSlide.scrollLeft -= containSlide.offsetWidth * (quanImg-1);   //caanf theem overflow-scroll

        },5000)


    }
  



// timer 
const sec = document.querySelector(".sec");
const min = document.querySelector(".minute");
const hour = document.querySelector(".hour");
const day = document.querySelector(".days b");
const Timer = document.querySelector(".TimerFlase");

if(sec!==null && min!==null && hour!==null && day!==null && Timer!==null){

    const Time = setInterval(()=>{

    if((Number(day.textContent)==0)&&(Number(hour.textContent)==0)&&(Number(min.textContent)==0)&&(Number(sec.textContent)==1)){
                    clearInterval(Time)
                }

    
    if(Number(sec.textContent)==0){
        setTimeout(sec.textContent=59,1000)
        if(Number(min.textContent)==0){
            min.textContent=59;
            if(Number(hour.textContent)==0){
                hour.textContent=23;
            
                if(Number(hour.textContent)>0) {day.textContent=Number(day.textContent)-1}
            }
            else{hour.textContent=Number(hour.textContent)-1}
            
        }
        else{min.textContent=Number(min.textContent)-1}
    }
    else {sec.textContent=Number(sec.textContent)-1}
        
    },1000)


}






    

    // kéo thả
let isdragging=false;
let initLeft ;
let initPointer;
    const Features =document.querySelector(".featureItems")

    if(Features!==null){
        Features.addEventListener('pointerdown',(e)=>{
        isdragging=true;
        
        initPointer=e.pageX;
        Features.setPointerCapture(e.pointerId);  
        initLeft=Features.scrollLeft
         console.log("nhấn xuống",initPointer,"  ",initLeft)
        })

        Features.addEventListener('pointermove',(e)=>{
        if(isdragging){
            const delta= e.pageX-initPointer;
            console.log(" đã di chuyển một đoạn",delta);
            Features.scrollLeft=initLeft-delta;
            console.log("scrollleft",Features.scrollLeft);

        }
        clearInterval(IntevalDistract)


    })

        IntevalDistract = setInterval(
            ()=>{isdragging=false}
        ,500)

        Features.addEventListener('pointerup',(e)=>{
        isdragging=false;
        console.log("nhấc ra")
        Features.releasePointerCapture(e.pointerId);  
    })

        Features.addEventListener('pointerleave',()=>{
        isdragging=false;
        console.log("rời khỏi")
    })




    Features.addEventListener('wheel',(e)=>{
        e.preventDefault() // chặn cuộn trang mặc định
        Features.scrollLeft+=e.deltaX*1.8;
        console.log("dang cuon")
    },{passive:false})



    }
   

    // bell

    const bell = document.querySelector(".bell");
 

    const infoB = document.querySelector(".infoAnnounce")

if(bell!==null&&infoB!==null){
        bell.addEventListener("click",(e)=>{

        infoB.classList.toggle("hid");
    
    

        })
    }
 



    //ponup


    const po = document.querySelector("#ponup")
    const buX = document.querySelector(".pop-upimg+ .fa-x")

    if(po!==null && buX!==null){


        buX.addEventListener("click", ()=>{
            if(po){
                po.classList.add("hid")
            }
        })

        setInterval(()=>{po.classList.remove("hid")},900000)


    }



// contact



    const phone = document.querySelector(".phone");
 

    const inCt = document.querySelector(".infoContact")

    if(phone!==null&&inCt!== null){
        phone.addEventListener("click",(e)=>{
            console.log("click phone")
            inCt.classList.toggle("hid");
        
        

        })


    }


  
   





//Cats

    const Cats= document.querySelectorAll(".Cat")
    if(Cats!==null&&Cats.length!==0){
        Cats.forEach((cat,index)=>{
            console.log(cat, index)
            if(index%2==0 && index%4!=0){
                cat.classList.add("divisibleBy2")
            }
            else if(index!=0 && index%3==0){
                cat.classList.add("divisibleBy3")
            }

            else if (index!=0 &&index%4==0){
                cat.classList.add("divisibleBy4")
            }
        })
    }
 
})


