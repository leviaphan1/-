words.uk={
brand:"Чай да мёд",sub:"ЧАЙНИЙ ДІМ",catalog:"Каталог",collections:"Колекції",about:"Про дім",search:"Пошук",favorites:"Обране",cart:"Кошик",menu:"Меню",heroTag:"ЧАЙНИЙ ДІМ · ОБРАНА КОЛЕКЦІЯ",hero:["Мистецтво\nчайного листа","Світлий\nнастій","Глибина\nбурштину"],heroText:["Рідкісні сорти, виразні аромати й дбайливий добір цільного листа.","Зелені чаї з прозорим настоєм і свіжими трав’янистими нотами.","Насичені чорні чаї з деревними й медовими відтінками."],explore:"Переглянути каталог",view:"Усі колекції",collectionTag:"ПУТІВНИК СОРТАМИ",collectionTitle:"Колекції",popularTag:"ВИБІР ЧАЙНОГО ДОМУ",popular:"Популярні сорти",all:"Усі сорти",storyTag:"ПРО ЧАЙНИЙ ДІМ",story:"Від листа до чашки",storyText:"Ми збираємо чайну колекцію за походженням, ароматом і способом обробки листа. Для кожного сорту вказуємо температуру води й час настоювання.",read:"Про чайний дім",origin:"ПОХОДЖЕННЯ",next:"Наступний кадр",prev:"Попередній кадр",add:"У кошик",added:"Додано до кошика",favAdded:"Додано до обраного",favRemoved:"Видалено з обраного",emptyFav:"В обраному поки немає сортів.",emptyCart:"Кошик поки порожній.",continue:"Продовжити покупки",total:"Разом",checkout:"Оформити замовлення",remove:"Видалити",quantity:"Кількість",find:"Знайти чай",searchHint:"Назва або походження",type:"Вид чаю",allTypes:"Усі види",sort:"Сортування",defaultSort:"За замовчуванням",cheap:"Спочатку дешевші",expensive:"Спочатку дорожчі",noResults:"За вашим запитом нічого не знайдено.",reset:"Скинути фільтри",brew:"Рекомендації із заварювання",water:"Вода",time:"Час",dose:"Лист на 200 мл",minutes:"хв",grams:"г",back:"Назад до каталогу",details:"Докладніше",name:"Ім’я",email:"Електронна пошта",phone:"Телефон",address:"Адреса доставки",city:"Місто та індекс",place:"Підтвердити замовлення",demo:"Демонстраційне оформлення. Оплата й доставка не здійснюються.",confirmed:"Замовлення оформлено",ref:"Номер замовлення",thanks:"Дані замовлення збережено в цьому браузері. Це демонстрація магазину.",home:"Головна",close:"Закрити",light:"Ощадний режим",introSkip:"Пропустити",intro:"Чайна пауза",noProducts:"Оберіть сорти в каталозі.",summary:"Ваше замовлення",delivery:"Доставка",deliveryText:"Вартість доставки уточнюється під час підтвердження.",copyright:"Чай да мёд",langChanged:"Мову змінено",black:"Чорний чай",green:"Зелений чай",oolong:"Улун",puer:"Пуер",herbal:"Трав’яний збір",collectionDesc:["Глибокий смак і теплий бурштиновий настій","Свіжі, трав’янисті та квіткові нотки","Складний аромат і багатошаровий смак"],from:"із",products:"сорти",selected:"В обраному",orderEmail:"Укажіть контактні дані.",foot:"© Чай да мёд"
};
Object.assign(words.ru,{skip:"К содержимому",theme:"Сменить тему",language:"Язык",captions:["ЦЕЛЬНЫЙ ЛИСТ","ЗЕЛЁНЫЙ ЧАЙ","ЧЁРНЫЙ ЧАЙ"],countWord:"сорта",deliveryText:"Стоимость доставки уточняется при подтверждении."});
Object.assign(words.uk,{skip:"До вмісту",theme:"Змінити тему",language:"Мова",captions:["ЦІЛЬНИЙ ЛИСТ","ЗЕЛЕНИЙ ЧАЙ","ЧОРНИЙ ЧАЙ"],countWord:"сорти"});
Object.assign(words.en,{skip:"Skip to content",theme:"Change theme",language:"Language",captions:["WHOLE LEAF","GREEN TEA","BLACK TEA"],countWord:"teas"});
const ukrainian=new WeakMap();
teas.forEach(t=>{
 if(t.uk){for(const key of ['name','origin','desc'])if(t.uk[key])ukrainian.set(t[key],t.uk[key])}
});


const emptyStoreText={
 ru:{title:"Каталог готовится",description:"Здесь появятся новые чаи, когда мы добавим их в каталог.",home:"На главную",hero:"Каталог готовится к открытию."},
 uk:{title:"Каталог готується",description:"Тут з’являться нові чаї, коли ми додамо їх до каталогу.",home:"На головну",hero:"Каталог готується до відкриття."},
 en:{title:"Catalogue coming soon",description:"New teas will appear here as they are added to the catalogue.",home:"Back to home",hero:"The catalogue is coming soon."}
};

Object.assign(words.ru,{skip:"К содержимому",theme:"Сменить тему",language:"Язык",captions:["ЦЕЛЬНЫЙ ЛИСТ","ЗЕЛЁНЫЙ ЧАЙ","ЧЁРНЫЙ ЧАЙ"],countWord:"сорта"});
const interfaceText={
 ru:{searchLabel:"Поиск",found:"Найдено",backCollections:"К коллекциям",reset:"Сбросить",add:"В корзину"},
 uk:{searchLabel:"Пошук",found:"Знайдено",backCollections:"До колекцій",reset:"Скинути",add:"У кошик"},
 en:{searchLabel:"Search",found:"Found",backCollections:"Back to collections",reset:"Reset",add:"Add to basket"}
};

const uiControls={
 ru:{navigation:"Навигация",quick:"Быстрые действия",theme:"Тема",light:"Светлая",dark:"Тёмная"},
 uk:{navigation:"Навігація",quick:"Швидкі дії",theme:"Тема",light:"Світла",dark:"Темна"},
 en:{navigation:"Navigation",quick:"Quick actions",theme:"Theme",light:"Light",dark:"Dark"}
};
