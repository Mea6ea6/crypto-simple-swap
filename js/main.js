// Конвертатор
let coin_1 = document.querySelector("#coin-1")
let coin_2 = document.querySelector("#coin-2")
let coin_3 = document.querySelector("#coin-3")
let coin_4 = document.querySelector("#coin-4")
let coin_5 = document.querySelector("#coin-5")
let coin_6 = document.querySelector("#coin-6")
let coin_7 = document.querySelector("#coin-7")
let coin_8 = document.querySelector("#coin-8")
let coin_9 = document.querySelector("#coin-9")
let coin2_1 = document.querySelector(".coin-1")
let coin2_2 = document.querySelector(".coin-2")
let coin2_3 = document.querySelector(".coin-3")
let coin2_4 = document.querySelector(".coin-4")
let coin2_5 = document.querySelector(".coin-5")
let coin2_6 = document.querySelector(".coin-6")
let coin2_7 = document.querySelector(".coin-7")
let coin2_8 = document.querySelector(".coin-8")
let coin2_9 = document.querySelector(".coin-9")

let adress = document.querySelector(".modal__link-to-copy")

let input_from = document.getElementById("input-from")
let input_to = document.querySelector("#input-to")

let cond_price_sent = document.querySelector("#cond-price-sent")
let from_coin_type = document.querySelector("#from-coin-type")
let from_coin_type1 = document.querySelector("#from-coin-type1")

let cond_price_recieved = document.querySelector("#cond-price-recieved")
let to_coin_type = document.querySelector("#to-coin-type")
let to_coin_type1 = document.querySelector("#to-coin-type1")

let exchange_btn = document.querySelector(".main__mail-button")
let mail_input = document.querySelector("#mail-input")
let adress_input = document.querySelector("#adress-input")

let cond_price_sent1 = document.querySelector("#cond-price-recieved1")
let from_coin_type11 = document.querySelector("#from-coin-type11")
let cond_price_recieved1 = document.querySelector("#cond-price-recieved1")
let to_coin_type11 = document.querySelector("#to-coin-type1")

let modal_qrcode = document.querySelector(".modal__qr-code")


let coins = [
    'coin-1', 20631.5,
    'coin-2', 1555.62,
    'coin-3', 55.73,
    'coin-4', 31.65,
    'coin-5', 288.02,
    'coin-6', 754,
    'coin-7', 1,
    'coin-8', 1,
    'coin-9', 0.47,
]
var toPrice = 0
var fromPrice = 0
var total = 0

var arrLength = coins.length
var itsClass = 0;

console.log(modal_qrcode)

function send_from1 () {
    itsId = coin_1.id;
    from_coin_type.value = "BTC"
    from_coin_type1.innerHTML = "BTC"
    from_coin_type11.innerHTML = "BTC"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?bc1qzxuvwnxhftf5jxwxqxrt0t4txnf4tacwny6tez&4&0" width="150" height="150" border="0" title="QR код">'
    coin_1.classList.add('active')
    adress.innerHTML = "bc1qzxuvwnxhftf5jxw<br>xqxrt0t4txnf4tacwny6tez"
    priceLocateLeft ()
    exchange()
    return
 }
function send_from2 () {
    itsId = coin_2.id
    from_coin_type.value = "ETH"
    from_coin_type1.innerHTML = "ETH"
    from_coin_type11.innerHTML = "ETH"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?0xB78aaACFc229BF7E820fdaba3D665888910376DC&4&0" width="150" height="150" border="0" title="QR код">'
    adress.innerHTML = "0xB78aaACFc229BF7E820f<br>daba3D665888910376DC"
    priceLocateLeft ()
    exchange()
    return
 }
function send_from3 () {
    itsId = coin_3.id
    from_coin_type.value = "LTC"
    from_coin_type1.innerHTML = "LTC"
    from_coin_type11.innerHTML = "LTC"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?LVMSEmYV87Zh2w6c1NP5mHoiHSTpiNaE9H&4&0" width="150" height="150" border="0" title="QR код">'
    adress.innerHTML = "LVMSEmYV87Zh2w6c1N<br>P5mHoiHSTpiNaE9H"
    priceLocateLeft ()
    exchange()
    return
 }
function send_from4 () {
    itsId = coin_4.id
    from_coin_type.value = "SOL"
    from_coin_type1.innerHTML = "SOL"
    from_coin_type11.innerHTML = "SOL"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?5ABiHirXgo1kcD5XGMafsQF6NW8QdUEjgFjiEwrNN5Yv&4&0" width="150" height="150" border="0" title="QR код">'
    adress.innerHTML = "5ABiHirXgo1kcD5XGMa<br>fsQF6NW8QdUEjgFjiEwrNN5Yv"
    priceLocateLeft ()
    exchange()
    return
 }
function send_from5 () {
    itsId = coin_5.id
    from_coin_type.value = "BNB"
    from_coin_type1.innerHTML = "BNB"
    from_coin_type11.innerHTML = "BNB"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?bnb12sjyf3h66ene2tj802mu0u23zj5h0ycftmwahn&4&0" width="150" height="150" border="0" title="QR код">'
    adress.innerHTML = "bnb12sjyf3h66ene2tj8<br>02mu0u23zj5h0ycftmwahn"
    priceLocateLeft ()
    exchange()
    return
 }
function send_from6 () {
    itsId = coin_6.id
    from_coin_type.value = "APT"
    from_coin_type1.innerHTML = "APT"
    from_coin_type11.innerHTML = "APT"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?0x7f009cadda7b6e8d7060adabd7b928687c35d897d3ac69b75b40839e4293b4d&4&0" width="150" height="150" border="0" title="QR код">'
    adress.innerHTML = "0x7f009cadda7b6e8d7060ada<br>bd7b928687c35d897d3ac69b<br>75b40839e4293b4d"
    priceLocateLeft ()
    exchange()
    return
 }
function send_from7 () {
    itsId = coin_7.id
    from_coin_type.value = "USDT"
    from_coin_type1.innerHTML = "USDT"
    from_coin_type11.innerHTML = "USDT"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?0xB78aaACFc229BF7E820fdaba3D665888910376DC&4&0" width="150" height="150" border="0" title="QR код">'
    adress.innerHTML = "0xB78aaACFc229BF7E820<br>fdaba3D665888910376DC"
    priceLocateLeft ()
    exchange()
    return
 }
function send_from8 () {
    itsId = coin_8.id
    from_coin_type.value = "USDT"
    from_coin_type1.innerHTML = "USDT"
    from_coin_type11.innerHTML = "USDT"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?THLKeiphK9aPnvRNrJ8fRFRmb2B8c9sH5t&4&0" width="150" height="150" border="0" title="QR код">'
    adress.innerHTML = "THLKeiphK9aPnvRNrJ8<br>fRFRmb2B8c9sH5t"
    priceLocateLeft ()
    exchange()
    return
 }
function send_from9 () {
    itsId = coin_9.id
    from_coin_type.value = "XRP"
    from_coin_type1.innerHTML = "XRP"
    from_coin_type11.innerHTML = "XRP"
    modal_qrcode.innerHTML = '<img class="qr-code" src="http://qrcoder.ru/code/?rHhooS5LuYURHJpYb6ToE3KswvMWkLaCfe&4&0" width="150" height="150" border="0" title="QR код">'
    adress.innerHTML = "rHhooS5LuYURHJpYb6<br>ToE3KswvMWkLaCfe"
    priceLocateLeft ()
    exchange()
    return
 }
function send_to1 () {
    itsClass = $(coin2_1).attr('class').split(' ')[1]
    to_coin_type.value = "BTC"
    to_coin_type1.innerHTML = "BTC"
    to_coin_type11.innerHTML = "BTC"
    priceLocateRight ()
    exchange()
    return
 }
function send_to2 () {
    itsClass = $(coin2_2).attr('class').split(' ')[1]
    to_coin_type.value = "ETH"
    to_coin_type1.innerHTML = "ETH"
    to_coin_type11.innerHTML = "ETH"
    priceLocateRight ()
    exchange()
    return
 }
function send_to3 () {
    itsClass = $(coin2_3).attr('class').split(' ')[1]
    to_coin_type.value = "LTC"
    to_coin_type1.innerHTML = "LTC"
    to_coin_type11.innerHTML = "LTC"
    priceLocateRight ()
    exchange()
    return
 }
function send_to4 () {
    itsClass = $(coin2_4).attr('class').split(' ')[1]
    to_coin_type.value = "SOL"
    to_coin_type1.innerHTML = "SOL"
    to_coin_type11.innerHTML = "SOL"
    priceLocateRight ()
    exchange()
    return
 }
function send_to5 () {
    itsClass = $(coin2_5).attr('class').split(' ')[1]
    to_coin_type.value = "BNB"
    to_coin_type1.innerHTML = "BNB"
    to_coin_type11.innerHTML = "BNB"
    priceLocateRight ()
    exchange()
    return
 }
function send_to6 () {
    itsClass = $(coin2_6).attr('class').split(' ')[1]
    to_coin_type.value = "APT"
    to_coin_type1.innerHTML = "APT"
    to_coin_type11.innerHTML = "APT"
    priceLocateRight ()
    exchange()
    return
 }
function send_to7 () {
    itsClass = $(coin2_7).attr('class').split(' ')[1]
    to_coin_type.value = "USDT"
    to_coin_type1.innerHTML = "USDT"
    to_coin_type11.innerHTML = "USDT"
    priceLocateRight ()
    exchange()
    return
 }
function send_to8 () {
    itsClass = $(coin2_8).attr('class').split(' ')[1]
    to_coin_type.value = "USDT"
    to_coin_type1.innerHTML = "USDT"
    to_coin_type11.innerHTML = "USDT"
    adress.innerHTML = ""
    priceLocateRight ()
    exchange()
    return
 }
function send_to9 () {
    itsClass = $(coin2_9).attr('class').split(' ')[1]
    to_coin_type.value = "XRP"
    to_coin_type1.innerHTML = "XRP"
    to_coin_type11.innerHTML = "XRP"
    priceLocateRight ()
    exchange()
    exchange()
    return
 }

function priceLocateLeft () {
    for (i = 0; i < arrLength; i++) {
        if (itsId == coins[i]) {
            toPrice = coins[i+1];
            break;
        }
    }
}

function priceLocateRight () {
    for (i = 0; i < arrLength; i++) {
        if (itsClass == coins[i]) {
            fromPrice = coins[i+1];
            break;
        }
    }
}

function exchange() {
    if ((total = (input_from.value * fromPrice) / toPrice == 0) || input_from.value == null)   {
        total = null;
    }
    else {
        let total = (input_from.value * toPrice) / fromPrice;
        
        input_to.value = total;
        cond_price_recieved.innerHTML = total;
        cond_price_recieved1.innerHTML = total;
        cond_price_sent.innerHTML = input_from.value;
        cond_price_sent1.innerHTML = input_from.value;
    }

}
// Конвертатор



// Кнопка
let tabs = document.querySelectorAll('.first');
tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        tabs.forEach((tab) => {
            tab.classList.remove('active');
        })
        tabs[index].classList.add('active');
    });
});

let tabs1 = document.querySelectorAll('.second');
tabs1.forEach((tab1, index1) => {
    tab1.addEventListener('click', () => {
        tabs1.forEach((tab1) => {
            tab1.classList.remove('active');
        })
        tabs1[index1].classList.add('active');
    });
});
// Кнопка



// Отключённая кнопка
$(exchange_btn).prop('disabled', true);
$(mail_input ).keyup(function(){
    if($(mail_input).val() != "" && $(adress_input).val() != ""){
        $(exchange_btn).removeAttr('disabled');
    }
    else{
        $(exchange_btn).prop('disabled', true);
    }
})
$(adress_input).keyup(function(){
    if($(mail_input).val() != "" && $(adress_input).val() != ""){
        $(exchange_btn).removeAttr('disabled');
    }
    else{
        $(exchange_btn).prop('disabled', true);
    }
})
// Отключённая кнопка



// Копирование
var clipboard = new ClipboardJS('.js-copy-btn');

$('.js-copy-text').each(function(i, item) {
  $(item).addClass('cb-target-' + i);
});

$('.js-copy-btn').each(function(i, item) {
  $(item).attr('data-clipboard-target','.cb-target-' + i);
});
// Копирование