// Конфигурация игры - здесь меняем все настройки
window.GAME_CONFIG = {
    // Настройки логотипа
    logo: {
        enabled: false, // true/false - показывать логотип или нет
        src: "images/logo.png", // путь к логотипу
        alt: "Логотип компании"
    },
    
    // Настройки игры
    game: {
        title: "Собери все пары и получи подарок!",
        winMessage: "Поздравляем с победой!<br>Да это же ты! Дарим подарок: вафля "Шоколадный банан стандарт" по промокоду {PROMO_CODE}",
        promoCode: "ТЕПЛО",
        restartButtonText: "Играть заново"
    },
    
    // Яндекс.Метрика - МЕНЯЙТЕ ТОЛЬКО ЭТОТ ID!
    analytics: {
        yandexMetricaId: "103234285" // Ваш ID счетчика
    },
    
    // Пути к картинкам (можете использовать .jpg или .png)
    images: {
        cards: [
            'images/card1.JPG',    // Можете поменять на .png
            'images/card2.JPG',    // Можете поменять на .jpg
            'images/card3.JPG',
            'images/card4.JPG',
            'images/card5.JPG',
            'images/card6.JPG',
            'images/card7.JPG',
            'images/card8.JPG'
        ]
    },
    
    // Цвета (опционально)
    colors: {
        primary: "#F7D33F",
        background: "#F8F9FA"
    }
};