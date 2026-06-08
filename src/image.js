import AppleImg from './apple.jpg';

function addImage(){
    const img = document.createElement('img');
    img.src = AppleImg;
    const body = document.querySelector('body');
    body.append(img);
}

export default addImage;