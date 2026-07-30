
//БОМБАПИЗДА2

const stop = (ms) => new Promise(res => setTimeout(res, ms));

function myPrompt(message) {
  return new Promise((resolve) => {
    const textPole = document.getElementById('bomba');
    const inputPole = document.getElementById('cifra');
    const btn = document.getElementById('knopka');
    textPole.innerText = message;
    inputPole.value = '';
    inputPole.focus();
    btn.onclick = () => {
      resolve(inputPole.value);
    };
  });
}

async function vsemPizda() {
  const btn2 = document.getElementById('zopa')
  const proeb = document.getElementById('proibal')
  if (btn2) {
    proeb.innerText = '';
  }
  const zalupa = Math.floor(Math.random() * 10);
  let isWin = false;
  for (let i = 1; i <= 5; i++) {
    let pizda;
    if (i === 1) {
      pizda = Number(await myPrompt('бля щас все подорвется к хуям, для обезврежевания бомбы напиши любое число от 0 до 9, и помни: у тебя 5 попыток'));
    } else if (i === 2) {
      pizda = Number(await myPrompt('нихуя, давай по новой'));
    } else if (i === 3) {
      pizda = Number(await myPrompt('ты угараешь нахуй или че?'));
    } else if (i === 4) {
      pizda = Number(await myPrompt('да бля мужик, у меня семья, дети, ипотека, я не могу оставить их без кормильца'));
    } else if (i === 5) {
      pizda = Number(await myPrompt('бля, мужик, последняя попытка или мы все взлетим'));
    }
    if (pizda === zalupa) {
      document.getElementById('bomba').innerText = 'БЛЯ МУЖИК ТЫ ПРОСТО ЛУЧШИЙ НАХУЙ';
      isWin = true;
      break;
    }
  }
  if (!isWin) {
    document.getElementById('bomba').innerText = 'ну все пизда';
    for (let vremes = 3; vremes > 0; vremes--) {
      document.getElementById('proibal').innerText = vremes;
      await stop(500);
    }
    document.getElementById('bomba').innerText = 'спасибо нахуй, из-за твоего проеба, умер отец троих детей. Теперь они будут жить в нищите, и есть крошки от хлеба. Ты молодец!';
  }
}
