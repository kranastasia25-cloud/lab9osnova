/*Напишите три асинхронные функции, каждая из которых имитирует
выполнение задачи (например, загрузка данных). Запустите их поочередно
с использованием await. (4 балла)*/

function loadPhoto () {
    return new Promise((resolve, reject) => {
setTimeout(() => {
    const success = true;

    if (success) {
        resolve("Фото загружено");

    } else {
        reject ("Ошибка загрузки фото");
    }
}, 2000);
});
    }

    function loadUser () {
        return new Promise ((resolve, reject) => {
           setTimeout(() => {
    const success = true;
    
    if (success) {
        resolve("Пользователь загружен");

    } else {
        reject ("Ошибка загрузки пользователя");
    }
}, 2000);
});
    
        }
    
    function saveData () {
        return new Promise ((resolve, reject) => {
           setTimeout(() => {
    const success = true;
    
    if (success) {
        resolve("Данные сохранены");

    } else {
        reject ("Ошибка сохранения данных");
    }
}, 2000);
});
    
     }

     async function start() {
        try {
            console.log(await loadPhoto());
            console.log(await loadUser());
            console.log(await saveData());
        }catch (error) {
            console.log(error);
        }
     }
start();


/*Напишите функцию, которая использует fetch для получения
данных с публичного API (например, JSONPlaceholder). Отобразите
заголовки постов в консоли. (2 балла)*/

async function getPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await response.json();
        data.forEach(post => {
            console.log(post.title);
        });
    } catch(error) {
        console.log("Ошибка запроса:", error);
    }
}
getPosts();


/*Напишите функцию, которая использует fetch для получения
данных о текущем курсе валют
(https://belarusbank.by/ru/33139/forDevelopers). (3 балла)*/

async function getkurs() {
    try {
        const response = await fetch ("https://belarusbank.by/api/kursExchange");
        const data = await response.json();
        
        console.log("Курс валют Беларусбанка:", data);
    } catch (error) {
              console.log("Ошибка получения курса валют:", error);
    }
}

getkurs();

//другой банк

async function getCurrencyRates() {
    try {
        const response = await fetch("https://api.frankfurter.dev/v2/rates?base=EUR&quotes=USD,GBP,PLN");

        const data = await response.json();

        console.log("КУРСЫ ВАЛЮТ");
        console.log("Дата обновления:", data[0].date);
        console.log("--------------------------");

        data.forEach(currency => {
            console.log("1 EUR =", currency.rate, currency.quote);
        });

    } catch (error) {
        console.log("Ошибка получения курсов:", error);
    }
}

getCurrencyRates();
