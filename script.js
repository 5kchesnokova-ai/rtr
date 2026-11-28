alert("Тест на трезвость");
let test1 =prompt('1)Вы трезвы ? (по руссски с большой буквы)' , '');
if (test1=='Да'){
  alert('Зря, в ебанутое время живем...');
}else if(test1=='Нет'){
    alert('Ну вот и славно ');
}else {
    alert('Понятно, больше не наливаем');
}
const video = document.getElementById('camera');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

let currentStream = null;

// Функция запуска камеры
async function startCamera() {
    try {
        currentStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });
        video.srcObject = currentStream;
    } catch (error) {
        console.error('Ошибка доступа к камере:', error);
        alert('Не удалось получить доступ к камере: ' + error.message);
    }
}

// Функция остановки камеры
function stopCamera() {
    if (currentStream) {
        currentStream.getTracks().forEach(track => track.stop());
        video.srcObject = null;
        currentStream = null;
    }
}

// Привязка к кнопкам
startBtn.addEventListener('click', startCamera);
stopBtn.addEventListener('click', stopCamera);

// Автоматический запуск при загрузке страницы (по желанию можно убрать)
startCamera();
