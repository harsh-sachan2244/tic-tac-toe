let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#Reset");
let Newgamebtn=document.querySelector("#Newgame");
let msgcontainer=document.querySelector(".msgContainer"); 
let msg=document.querySelector("#msg");

let turn0 =true; //player X, player O

const winPatterns=[ 
    [0,1,2]
    ,[3,4,5]
    ,[6,7,8]
    ,[0,3,6]
    ,[1,4,7]
    ,[2,5,8]
    ,[0,4,8]
    ,[2,4,6]
    ,[8,4,0]
    ,[6,4,2],];

  

    const resetGame=()=>{
        count=0;
        turn0=true;
        enableBoxes();
        msgcontainer.classList.add("hide");

    }
let count=0;    
    boxes.forEach((box)=>{ 
        box.addEventListener("click",()=>{
             if(box.innerText != "")
        return;
            if(turn0){//player O
                box.innerText ="O";
                turn0=false;
            }
            else{//player X
                box.innerText ="X";
                turn0=true;
            }
            count++; 
        console.log("Count:", count);
       let winnerfound=checkWinner();
       if(winnerfound){return;}
         if(count==9&& !winnerfound){resetGame();}
            box.disabled=true;

            checkWinner(); 
            
        })
    })

    const disableBoxes=()=>{
        for(let box of boxes){
            box.disabled=true;
        }
    }

     const enableBoxes=()=>{
        for(let box of boxes){
            box.disabled=false;
            box.innerText="";
        }
    }


    const showWinner=(winner)=>{
        msg.innerText=`Winner is  ${winner}`;
        msgcontainer.classList.remove("hide");
        disableBoxes();

    }

   const checkWinner=()=>{
    for(let pattern of winPatterns){
        console.log(pattern[0],pattern[1],pattern[2]);
        console.log(boxes[pattern[0]].innerText,
            boxes[pattern[1]].innerText,
            boxes[pattern[2]].innerText);

            let p1=boxes[pattern[0]].innerText;
            let p2=boxes[pattern[1]].innerText;
            let p3=boxes[pattern[2]].innerText;
            
            if(p1!="" && p2!="" && p3!=""){
                if(p1==p2 && p2==p3){
                    showWinner(p1);
                    return true;

                }
            }
    }
        return false;
   }

   Newgamebtn.addEventListener("click",resetGame);
   resetbtn.addEventListener("click",resetGame);


 