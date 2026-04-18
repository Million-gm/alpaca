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

const options={
    backgrounds:['blue50.png','blue60.png','blue70.png','darkblue30.png','darkblue50.png','darkblue70.png','green50.png','green60.png','green70.png','grey40.png','grey70.png','grey80.png','red50.png','red60.png','red70.png','yellow50.png','yellow60.png','yellow70.png'],
    ears:['default.png','tilt-backward.png','tilt-forward.png'],
    neck:['default.png','bend-backward.png','bend-forward.png','thick.png'],
    hair:['bang.png','curls.png','default.png','elegant.png','fancy.png','quiff.png','short.png'],
    eyes:['angry.png','default.png','naughty.png','panda.png','smart.png','star.png'],
    accessories:['earings.png','flower.png','glasses.png','headphone.png'],
    leg:['bubble-tea.png','cookie.png','default.png','game-console.png','tilt-backward.png','tilt-forward.png'],
    // nose:['default.png','big.png','round.png','small.pngs'],
    mouth:['astonished.png','default.png','eating.png','laugh.png','tongue.png']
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
function randomize_part(part){
    const options_part=options[part];
    const random_index=Math.floor(Math.random()*options_part.length);
    change_part(part,options_part[random_index]);
}

function randomize(){
    for(const part in state){
        randomize_part(part);
    }
}

function download(){
    // alert("download button");
    const alpaca=document.getElementById("alpaca");
    html2canvas(alpaca).then(canvas=>{
        const link=document.createElement("a");
        link.download="my_alpaca.png";
        link.href=canvas.toDataURL();
        link.click();
    });
}