const state={
backgrounds:"darkblue70.png",
ears:"default.png",
neck:"default.png",
hair:"default.png",
eyes:"default.png",
accessories:"headphone.png",
leg:"default.png",
nose:"nose.png",
mouth:"default.png"
};
const path={
    backgrounds:"res/alpaca/backgrounds/",
    ears:"res/alpaca/ears/",
    neck:"res/alpaca/neck/",
    hair:"res/alpaca/hair/",
    eyes:"res/alpaca/eyes/",
    accessories:"res/alpaca/accessories/",
    leg:"res/alpaca/leg/",
    nose:"res/alpaca/",
    mouth:"res/alpaca/mouth/"
};
function render(){
    document.getElementById("backgrounds_img").src=path.backgrounds+state.backgrounds
    document.getElementById("ears_img").src=path.ears+state.ears
    document.getElementById("neck_img").src=path.neck+state.neck
    document.getElementById("hair_img").src=path.hair+state.hair
    document.getElementById("eyes_img").src=path.eyes+state.eyes
    document.getElementById("accessories_img").src=path.accessories+state.accessories
    document.getElementById("leg_img").src=path.leg+state.leg
    document.getElementById("nose_img").src=path.nose+state.nose
    document.getElementById("mouth_img").src=path.mouth+state.mouth
}
function change_part(part,file){
state[part]=file;
render();
}
function randomize(){
    
}