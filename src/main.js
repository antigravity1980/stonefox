import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/manrope';
import './styles.css';

const MY_WORKS_SLIDES = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
].map((num, idx) => ({
  src: `img/optimized/gallery-logo/slider/${num}.webp`,
  alt: `Работа ${idx + 1}`,
}));

const NEW_WORKS_SLIDES = Array.from({ length: 24 }, (_, idx) => idx + 1).filter((num) => num !== 21).map((num, idx) => ({
  src: `img/optimized/gallery-logo/newworks_slider/${num}.webp`,
  alt: `Новая работа ${idx + 1}`,
}));

function setResponsiveGalleryImage(img, src) {
  const smallSrc = src.replace(/\.webp$/, '-640.webp');
  const mediumSrc = src.replace(/\.webp$/, '-1200.webp');
  img.src = src;
  img.srcset = `${smallSrc} 640w, ${mediumSrc} 1200w, ${src} 1447w`;
  img.sizes = '(max-width: 700px) calc(100vw - 40px), (max-width: 1000px) 90vw, 1320px';
  img.width = 1447;
  img.height = 1087;
}

function initGalleryWhenVisible(root, slides, navMode) {
  if (!('IntersectionObserver' in window)) {
    initGallery(root, slides, navMode);
    return;
  }
  const observer = new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    initGallery(root, slides, navMode);
  }, { rootMargin: '500px 0px' });
  observer.observe(root);
}

const INFO_POPUPS = {
  formovka: {
    title: 'Изготовление под заказ матриц (прессформ) для вакуумной формовки из листовых пластиков',
    text: 'Изготовление под заказ матриц(прессформ) для вакуумной формовки из листовых пластиков АБС, ПММА..(бампера,спойлеры,элементы декора,сантехники).Оборудование возможно изготовить самостоятельно и дёшево! Изготовление матриц из стеклопластика для автотюнинга, для литья умывальников, кух.моек, барных стоек, столешниц с влитыми кух.мойками…из акриловых смол и кварцевой разноцветной крошки(искусственный литьевой мрамор).Возможно обучение изготовлению матриц и изделий, и мой приезд к вам, чтобы обучить!',
  },
  sculptures: {
    title: 'Скульптуры по индивидуальному заказу',
    text: 'Изготовление скульптур и статуй по индивидуальному заказу! Возможно изготовление скульптуры копии человека или предмета, используя только фотографию, или 3D сканирование с доработкой. Любую вашу идею можем воплотить в скульптуру с любой фактурой полудрагоценного камня - оникса, мрамора, малахита, гранита, травертина или в однотонной расцветке. Размер возможен до 1,5 м. Возможно тиражирование изготовленных скульптур с отличной детализацией! Используем не гипс и не глину, а компоненты, подобные беериту и мрамориту, аналогичные по твердости и прочности мрамору, граниту,ониксу! Владеем технологией изготовления статуй и скульптур, подобных мраморным античным скульптурам в Эрмитаже и Лувре, с прозрачной вуалью и классной детализацией одежды! Также возможно изготовление скульптуры из полупрозрачного литьевого лунного нефрита по вашему эскизу. Разработаем весь цикл изготовления, от 3d модели до готовой скульптуры с заданной фактурой полудрагоценного камня! Индивидуальный подход к каждому клиенту! ',
  },
  '3d_developing': {
    title: 'Разработка 3d моделей по вашим эскизам',
    text: 'Разработка дизайна и 3d модели по вашему эскизу или по вашей фантазии и дальнейшее изготовление макета изделия на ЧПУ станке или на 3d принтере. Формовка матрицы по этому макету и внедрение в ваше производство матрицы, а также обучение работе с этой матрицей (формой). Большой опыт в разработке любого дизайна и макетов умывальников, кухонных моек, ванн, элементов декора мебели и скульптур. ',
  },
  izdeliya: {
    title: 'Изготовление изделий и матриц',
    text: 'Изготовление любых изделий из искусственного мрамора и других полимеров или гипса по вашим эскизам. Можем создать макет и форму (матрицу) для любого изделия! Любую вашу фантазию сможем реализовать в полимерах!',
  },
  pressforms: {
    title: 'Готовый бизнес, производство подошв для обуви на экструдере',
    text: 'Изготовление под заказ любого вида экструдера для литья под давлением любого вида полимера (термоэластополимер, термополиуретан, полиэтилен, полистирол, АБС), прессформы из полимеркерамики для литья подошв и других изделий.',
  },
  video: {
    title: 'О видео',
    text: 'На видео(продолжительностью 8 часов ) я делаю фрагмент столешницы и подробно всё объясняю..нюансы,ошибки..!показываю свои матрицы моек,умывальников и подробно рассказываю,как я их делал,этапы изготовления, подробное видео по изготовлению двухсторонней матрицы кух. мойки!подробно про антиприлипающие составы,куда и как их применять,потому что это серьёзно очень(чтобы не залипало в матрицах и в моделях..)Рассказываю,как делать изделия с прожилками под оникс,мрамор..какие спец.наполнители использовать..!Потом полный цикл на видео заливки и съём из матрицы литьевого умывальника 70*46см, в бежевой крошке..там же подробно показываю и рассказываю устройство своего самодельного вакуумного миксера и вибростола..И плюс ещё много практич.поучительной информации на словах! я отправляю видео через программу МайБридж. или Dropmefiles через интернет..',
  },
  aboutus: {
    title: 'О нас',
    text: 'Мы начали заниматься производством ванн из стеклопластика в 2003 г. имея стартовый капитал 370$. Примерно через полгода освоили производство спойлеров и бамперов из стеклопластика на автомобили и другие элементы автотюнинга. Примерно еще через три месяца наряду с производством четырех видов ванн и деталями автотюнинга начали выпускать элитные столешницы и кухонные мойки из искусственного камня(искусственного мрамора) разных цветов методом литья из полиэфирных и акриловых смол. Спрос и сбыт на все изделия очень большой! Рентабельность тоже огромная! Для примера: себестоимость 1-го квадратного метра кухонной столешницы из искусственного камня(как на фото), при толщине 45 мм по нашей технологии составляет примерно 50 долларов, себестоимость кухонной мойки из искусственного камня 20-35 долларов, а розничную цену я думаю вы сами слышали в мебельных салонах. С 2014г. наряду с производством,иногда выезжаю в город или страну клиента,чтобы обучить и помочь настроить производство в любой отрасли из полимеров. Я продаю свой реальный накопленный опыт, используя который, вы сможете независимо ни от кого изготавливать сами любую матрицу, оснастку и любое изделие и продавать! Стоимость обучения договорная. И эту стоимость вы отработаете с продажей первых же своих изделий.',
  },
};

const TECH_POPUPS = {
  learning_cex: {
    title: 'Обучение',
    content: 'Возможен ваш приезд ко мне в цех. Также могу я приехать к вам в любой регион(страну), закажем заранее немного сырья для обучения и помогу наладить пр-во(сделаем любую матрицу(к примеру кухонной мойки), изделие,обучу всем тонкостям…). Для начальной работы хватает теплого гаража и примерно 6-8 дней! ',
    linkName: 'Изготовление столешниц из искусственного камня',
    linkUrl: 'https://www.youtube.com/watch?v=-OXD_-I0N9c',
  },
  making_moiki: {
    title: 'Обучение технологии изготовления из искусственного литьевого камня(мрамора) из акриловых смол столешниц, кухонных моек, раковин и матриц (форм)!',
    content: 'В видеокурсы (продолжительностью 25 часов ) входит: Изготовление столешницы по двум технологиям, делаю и подробно всё объясняю..нюансы,ошибки..! Подробное видео каждого этапа изготовления двухсторонней матрицы кух. мойки, изготовление матрицы умывальника под сколотый камень(часть матрицы- эластичный полиуретан, а часть- жесткий стеклопластик),  матрицы овального умывальника , матрицы вазы!  Подробно про антиприлипающие составы, куда и как их применять, потому что это очень серьёзно(чтобы не залипало в матрицах и в моделях..). Показываю, как сделать  изделия с прожилками под оникс, мрамор..какие спец.наполнители использовать..! Подробное видео полного цикла заливки и съём из матрицы литьевого умывальника 70*46см, в бежевой крошке и овального умывальника 52*47см. Там же подробно показываю и рассказываю устройство своего самодельного вакуумного миксера и вибростола..И плюс ещё много практич.поучительной информациии, весь мой практический опыт и дальнейшая постоянная тех.поддержка! Все видеофайлы я отправляю в виде ссылок на скачивание  на вашу эл. почту. Возможен ваш приезд ко мне в цех. Также могу я приехать к вам в любой регион(страну) обучить и помочь настроить вам производство под любую задачу ! (закажем заранее сырьё, достаточное для обучения,сделаем матрицу любую вместе (к примеру кух.мойки или умывальника) , изделие и обучу всем тонкостям,обычно хватает 5-8 дней). Я уже 10 лет так практикую в разных странах...Некоторое спец.оборудование у меня самодельное, и мои клиенты обычно просто копируют его..это не сложно и недорого! Два видеокурса по работе с двухкомпонентным полиуретаном и силиконом бонусом! Также бонусом видеокурс по изготовлению круглого стола с влитыми деревянными слэбами в прозрачный полимер! ',
    linkName: 'Изготовление столешниц из искусственного камня',
    linkUrl: 'https://www.youtube.com/watch?v=-OXD_-I0N9c',
    vklinkUrl: 'https://vkvideo.ru/video198475933_456239123',
    vklinkName: 'Презентация технологии искусственного камня',
  },
  making_umivalnik: {
    title: '',
    content: 'Новая технология изделий под полудрагоценный камень (малахит,лазурит,мрамор,яшма и т.д.) на основе связующего - белого цемента, рецептуры формовочных смесей,  оснастка для узоров! Также входит обучение по изготовлению любой эластичной полиуретановой и стеклопластиковой жесткой матрицы. 15 часов обучающих видео и полная дальнейшая информ.поддержка!',
    linkName: 'Самая дешёвая технология литья для изготовления красивейших каменных изделий!',
    linkUrl: 'https://www.youtube.com/watch?v=-XR2T_nLWVU',
    vklinkUrl: 'https://vkvideo.ru/video198475933_456239215',
    vklinkName: 'Самая дешёвая технология литья для изготовления красивейших каменных изделий!',
  },
  making_podoshvi: {
    title: 'Видеокурс по изготовлению подошв обуви и прессформы для подошв по уникальной технологии из полимеркерамики(без ЧПУ) и самостоятельное изготовление экструдера для литья расплава полимеров под давлением в подобную прессформу!',
    content: 'Подробное видео по самостоятельному изготовлению экструдера и изготовлению прессформы из полимеркерамики(без ЧПУ !!) ! Любой человек без начальных знаний сможет по этой видеоинструкции изготовить! Шнековый экструдер-термопласт с гидравлической частью обойдётся вам в себестоимости до 700$, а прессформа до 30$.Прессформы выдерживают высокую температуру и давление расплава экструзии!Разработана уникальная технология и оборудование, в десятки раз дешевле промышленного аналога!Вы сами сможете копировать любую подошву,изготавливать своими силами прессформу и производить около 100 пар подошв в смену! Но можно в эти же прессформы заливать без экструдера двухкомпонентный полиуретан..очень просто! Получаются хорошего качества подошвы(или другие изделия) из полиуретана,твердость можно регулировать подборкой сырья. Поставщиков всех материалов и сырья предоставляю.. Два видеокурса по работе с полиуретаном (на примере изготовления сайлентблока  и пыльника) бонусом в подарок! (Продолжительность видеокурсов 11часов)',
    linkName: 'Изготовление подошв обуви и прессформ',
    linkUrl: 'https://www.youtube.com/watch?v=9j1ONHLfLQI',
  },
  razduv_emkosti: {
    title: 'Видеокурс по изготовлению прессформы(матрицы) из термостойких композитных стекломатериалов для раздувного формования любой ёмкости(бочки,бутылки).Уникальная технология производства бочки из полиэтилена!',
    content: 'В видеокурсе на примере небольшой бочки я изготавливаю прессформу(состоящую из двух частей) из термостойких композитных стекломатериалов(и подробно всё комментирую).Также делаю оснастку для дальнейшего раздува бочки из полиэтилена в этой прессформе.Показываю устройство экструдера своей разработки с кольцевой щелевой головкой,и показываю раздув расплава ,и превращение его в готовое изделие(бочку-ёмкость).Разработана уникальная технология и оборудование,в десятки раз дешевле промышленного аналога!(Продолжительность видеокурса 1ч30мин)',
    linkName: 'Технология изготовления пластмассовой бочки без дорогого оборудования',
    linkUrl: 'https://www.youtube.com/watch?v=mWkqoITuHMc',
  },
  pilnik_shrusa: {
    title: 'Видеокурс по изготовлению полиуретановых пыльников ШРУСа, втулок, манжет, изготовление жесткой матрицы(формы) для литья под давлением из экструдера и заливки двухкомпонентного полиуретана!',
    content: 'В видеокурсе я изготавливаю прессформу из полимеркерамики(без ЧПУ!) гофропыльника Шруса, и все нюансы подробно комментирую, форма состоит из трех частей,выдерживает давление экструзии и температуру расплава 200 градусов!также показываю самые простые и эффективные способы производства пыльника, методом литья под давлением из экструдера расплава термоэластополимера или термополиуретана в эту прессформу,и методом заливки холодного двухкомпонентного жидкого полиуретана,вакуумированного в вакуумной камере моей разработки!Второй метод самый простой!Любой человек без начальных знаний сможет по этой видеоинструкции изготовить!Прессформы выдерживают высокую температуру и давление расплава экструзии!Разработана уникальная технология и оборудование!Твердость готового изделия можно регулировать подборкой сырья. Поставщиков всех материалов и сырья предоставляю..(Продолжительность видеокурса 2ч30мин).',
    linkName: 'Полиуретановый пыльник шруса своими руками',
    linkUrl: 'https://www.youtube.com/watch?v=H_vC2gpZZsk',
  },
  lityo_pvx: {
    title: 'Технология изготовления самых дешёвых эластичных форм в мире из ПВХ! Форма из ПВХ (поливинилхлорид эластомер) в 5 раз дешевле полиуретана и силикона!',
    content: `Эта технология предназначена производителям декоративного искусственного камня, гипсовой плитки, тротуарной плитки, заборов и печатного бетона и гипса, производителям скульптур и для тех, кто работает с полиэфирными и эпоксидными смолами, производителям интимных и детских игрушек, приманок для ловли рыб, форм для мыла и пр.!
Также это предложение предназначено для тех, кто хочет начать свой высокорентабельный бизнес!
 <br><br>
Используя предлагаемую технологию литья формы из Поливинилпласта (поливинилхлорид эластомер), вы получите самую низкую цену в мире на формы (форма 30см*50см весом 2кг в себестоимости до 300 руб.), превосходное качество форм, большой ассортимент, возможность очень быстро своими силами и очень бюджетно изготовить эластичные формы для своего производства или для продажи, обновить и тиражировать свой ассортимент форм, задействованный на вашем производстве. Формы из Поливинилпласта можно опять легко переплавить и залить в ваш новый макет!
В итоге у вас будет полная пошаговая технология для изготовления любых профессиональных эластичных форм для литья искусственного камня, которые в 5 раз дешевле, чем у ваших конкурентов! Материал форм похож на эластичный полиуретан, но более стойкий на разрыв, не требует разделительной смазки и более гибкий.
Поливинилпласт вы сможете сами делать, используя компоненты, указанные в видеоинструкции (контакты поставщиков компонентов прилагаются)!
<br><br>
<b>Подробнее на сайте  <a target="_blank" rel="noopener noreferrer" href="https://elast.stonefox.biz/">https://elast.stonefox.biz/</a></b>`,
    linkName: 'Технология самых дешёвых в мире эластичных форм! Поливинилхлорид эластомер!',
    linkUrl: 'https://www.youtube.com/watch?v=KwKNz4yoJTE',
    vklinkUrl: 'https://vkvideo.ru/video198475933_456239187',
    vklinkName: 'Технология самых дешёвых в мире эластичных форм! Поливинилхлорид эластомер!',
  },
  gibkiy_kamen: {
    title: 'Обучающий видеокурс по технологии изготовления гибкого камня',
    content: 'В обучающий видеокурс входит полная рецептура компонентов для изготовления гибкого камня, также бюджетные заменители этих компонентов. Создание листового гладкого и рельефного гибкого камня с фактурой любого гранита, мрамора. <br> Также в видеокурсе изготовление полиуретановой эластичной формы для формовки на ней рельефного гибкого камня. Весь мастер-класс в свободном доступе на моем канале в Ютубе',
    linkName: 'Гибкий камень. Вся технология в свободном доступе!',
    linkUrl: 'https://www.youtube.com/watch?v=kKmXTN3nvTI',
  },
};

// Present the main course as a readable programme while keeping its original details.
TECH_POPUPS.making_moiki.title = 'Искусственный камень: от формы до изделия';
TECH_POPUPS.making_moiki.content = `<p>В этом видеокурсе я показываю, как своими руками изготовить столешницу, мойку и умывальник из искусственного камня. В уроках делюсь не только последовательностью работы, но и практическими нюансами, которые узнал в мастерской.</p><h3>Что входит в обучение</h3><ul><li>Две технологии изготовления столешницы.</li><li>Изготовление двухсторонней матрицы кухонной мойки, форм умывальников и вазы.</li><li>Работа с разделительными составами, наполнителями и фактурами под мрамор и оникс.</li><li>Полный цикл заливки и извлечения двух умывальников из формы.</li><li>Устройство вакуумного миксера и вибростола.</li></ul><p>Продолжительность видеокурсов — около 25 часов. Ссылки на видео отправляю по электронной почте; после обучения остаюсь на связи. Дополнительно включены видеокурсы по работе с полиуретаном и силиконом, а также по изготовлению стола с деревянными слэбами в прозрачном полимере.</p><p>Возможно обучение в моей мастерской или выезд к вам. Чтобы узнать стоимость и подобрать формат, напишите мне — буду рад ответить на вопросы.</p>`;

TECH_POPUPS.learning_cex.title = 'Индивидуальное обучение';
TECH_POPUPS.learning_cex.content = `<p>Вы можете приехать ко мне в мастерскую или пригласить меня к себе. Вместе разберём вашу задачу и пройдём весь процесс: от изготовления формы до готового изделия.</p><h3>Как проходит обучение</h3><p>Заранее подберём и закажем материалы. На практике я покажу каждый этап, помогу разобраться с оборудованием и поделюсь рабочими приёмами. По моему опыту, для начального обучения обычно достаточно 6–8 дней.</p><p>Напишите мне, чтобы обсудить вашу идею, место проведения и стоимость.</p>`;
const dialogTitles = {making_umivalnik:'Изделия под мрамор и малахит', lityo_pvx:'Эластичные формы из ПВХ', gibkiy_kamen:'Гибкий камень', making_podoshvi:'Подошвы и пресс-формы', razduv_emkosti:'Формы для пластиковых ёмкостей', pilnik_shrusa:'Полиуретановые детали'};
const dialogImages = {
  '3d_developing': ['dialogs/3d-wide.webp', 'Иллюстрация · 3D-моделирование'],
  izdeliya: ['newworks_slider/2.webp', 'Изделия мастерской'],
  sculptures: ['dialogs/sculpture-wide.webp', 'Скульптура из искусственного камня'],
  formovka: ['whatudo/3.webp', 'Формы и матрицы'],
  pressforms: ['dialogs/shoe.webp', 'Иллюстрация · пресс-формы для обуви'],
  making_moiki: ['newworks_slider/2.webp', 'Раковина из искусственного камня'],
  making_umivalnik: ['newworks_slider/23.webp', 'Фактура искусственного камня'],
  lityo_pvx: ['dialogs/pvc.webp', 'Иллюстрация · эластичная форма'],
  gibkiy_kamen: ['dialogs/flex.webp', 'Иллюстрация · гибкий камень'],
  making_podoshvi: ['dialogs/shoe.webp', 'Иллюстрация · пресс-формы для обуви'],
  razduv_emkosti: ['dialogs/container-wide.webp', 'Иллюстрация · форма для ёмкостей'],
  pilnik_shrusa: ['dialogs/poly.webp', 'Иллюстрация · полиуретановые детали'],
  learning_cex: ['dialogs/master-wide.webp', 'Обучение в мастерской'],
};

function setDialogVisual(dialog, id) {
  const [path, caption] = dialogImages[id] || ['workshop-hands-wide.webp', 'Работа мастерской'];
  const prefix = dialog.id === 'info-dialog' ? 'info' : 'tech';
  const image = `img/optimized/${path}`;
  const asideImage = document.getElementById(`${prefix}-dialog-image`);
  asideImage.src = image;
  asideImage.loading = 'lazy';
  asideImage.decoding = 'async';
  const visual = document.getElementById(`${prefix}-dialog-visual`);
  visual.loading = 'lazy';
  visual.decoding = 'async';
  const mainImages = {
    '3d_developing': 'dialogs/3d.webp',
    sculptures: 'slider/19.webp',
    razduv_emkosti: 'dialogs/container.webp',
    learning_cex: 'master-video.webp',
  };
  visual.src = `img/optimized/${mainImages[id] || path}`;
  visual.alt = caption;
  document.getElementById(`${prefix}-dialog-caption`).textContent = caption;
}

// Short descriptions keep the complete offer visible in a single dialog.
const infoSummaries = {
  '3d_developing': ['3D-модели по вашим эскизам', 'Разработаю 3D-модель по вашему эскизу или идее и помогу изготовить макет на ЧПУ или 3D-принтере. По нему можно создать форму для дальнейшего производства.'],
  izdeliya: ['Изделия и формы на заказ', 'Изготовлю изделие из искусственного камня, полимеров или гипса по вашему эскизу. Разработаю макет и форму с учётом вашей задачи.'],
  sculptures: ['Скульптуры по индивидуальному заказу', 'Создам скульптуру по фотографии, 3D-скану или эскизу. Возможны разные каменные фактуры и тиражирование; размер изделия — до 1,5 метра.'],
  formovka: ['Вакуумная формовка', 'Изготовлю матрицы для вакуумной формовки пластиковых деталей и изделий. Помогу разобраться с оборудованием и технологией; возможно индивидуальное обучение.'],
  pressforms: ['Пресс-формы для обуви', 'Изготовлю пресс-формы из полимеркерамики и экструдер для производства подошв и других изделий из полимеров. Обсудим оборудование под вашу задачу.'],
};
const techSummaries = {
  making_moiki: 'Около 25 часов видео о столешницах, мойках и формах: материалы, заливка, фактуры под мрамор и оникс, оборудование и практические нюансы. Включены дополнительные курсы и поддержка после обучения.',
  making_umivalnik: 'Технология изделий с фактурой мрамора, малахита и других камней: смеси на белом цементе, узоры и изготовление эластичных и жёстких форм. 15 часов видео и дальнейшая поддержка.',
  lityo_pvx: 'Пошаговая технология изготовления эластичных форм из ПВХ для камня, гипса и других материалов. В курсе — состав, процесс изготовления и контакты поставщиков. Материал можно переплавлять и использовать снова.',
  gibkiy_kamen: 'Рецептура и изготовление гладкого и рельефного гибкого камня, а также эластичной формы для него. Мастер-класс доступен бесплатно на YouTube.',
  making_podoshvi: 'Изготовление пресс-формы из полимеркерамики и экструдера для производства подошв. В курсе — работа с полимерами, контакты поставщиков и дополнительные уроки по полиуретану. Продолжительность — 11 часов.',
  razduv_emkosti: 'Показываю изготовление разъёмной формы и оборудования для раздува полиэтиленовой ёмкости на примере небольшой бочки. Продолжительность видеокурса — 1,5 часа.',
  pilnik_shrusa: 'Изготовление формы и литьё пыльников, втулок и манжет из полиуретана. Разбираю заливку и литьё под давлением, оборудование и материалы. Продолжительность — 2,5 часа.',
  learning_cex: 'Вы можете приехать в мою мастерскую или пригласить меня к себе. Вместе изготовим форму и изделие, разберём материалы и оборудование. Начальное обучение обычно занимает 6–8 дней.',
};

function initHeaderAccordions() {
  const triggers = Array.from(document.querySelectorAll('.accordion-trigger'));

  function setPanelState(trigger, panel, open) {
    const plusImg = trigger.querySelector('.plus');
    trigger.setAttribute('aria-expanded', String(open));
    if (plusImg) {
      plusImg.classList.toggle('aactive', open);
    }

    if (open) {
      panel.hidden = false;
      const targetHeight = panel.scrollHeight;
      panel.style.height = '0px';
      panel.style.transition = 'height 0.3s ease';
      requestAnimationFrame(() => {
        panel.style.height = `${targetHeight}px`;
      });
      const onEnd = () => {
        panel.style.height = '';
        panel.style.transition = '';
        panel.removeEventListener('transitionend', onEnd);
      };
      panel.addEventListener('transitionend', onEnd);
    } else {
      if (panel.hidden) return;
      const currentHeight = panel.scrollHeight;
      panel.style.height = `${currentHeight}px`;
      panel.style.transition = 'height 0.3s ease';
      requestAnimationFrame(() => {
        panel.style.height = '0px';
      });
      const onEnd = () => {
        panel.hidden = true;
        panel.style.height = '';
        panel.style.transition = '';
        panel.removeEventListener('transitionend', onEnd);
      };
      panel.addEventListener('transitionend', onEnd);
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      if (!panel) return;
      const willOpen = panel.hidden;

      triggers.forEach((otherTrigger) => {
        if (otherTrigger !== trigger) {
          const otherPanel = document.getElementById(otherTrigger.getAttribute('aria-controls'));
          if (otherPanel && !otherPanel.hidden) {
            setPanelState(otherTrigger, otherPanel, false);
          }
        }
      });

      setPanelState(trigger, panel, willOpen);
    });
  });
}

function initGallery(root, slides, navMode) {
  const stage = root.querySelector('.gallery__stage');
  const track = root.querySelector('[data-gallery-track]');
  const nav = root.querySelector('[data-gallery-nav]');
  const prevBtn = root.querySelector('[data-gallery-prev]');
  const nextBtn = root.querySelector('[data-gallery-next]');
  const statusEl = root.querySelector('[data-gallery-status]');
  if (navMode === 'dots') {
    nav.classList.remove('gallery__nav--thumbs');
    nav.classList.add('gallery__nav--dots');
  }

  const shaft = document.createElement('div');
  shaft.className = 'gallery__shaft';
  track.appendChild(shaft);

  const navShaft = document.createElement('div');
  navShaft.className = 'gallery__nav-shaft';
  nav.appendChild(navShaft);

  const counter = document.createElement('span');
  counter.className = 'gallery__counter';
  counter.setAttribute('aria-hidden', 'true');
  counter.textContent = `01 / ${String(slides.length).padStart(2, '0')}`;
  root.appendChild(counter);
  const fullPhoto = document.createElement('a');
  fullPhoto.className = 'gallery__full-photo';
  fullPhoto.target = '_blank';
  fullPhoto.rel = 'noopener noreferrer';
  fullPhoto.textContent = 'Открыть фото целиком';
  root.appendChild(fullPhoto);
  const autoplayButton = document.createElement('button');
  autoplayButton.type = 'button';
  autoplayButton.className = 'gallery__autoplay';
  root.appendChild(autoplayButton);
  let activeIndex = 0;
  let isAnimating = false;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let autoplayEnabled = !motionPreference.matches;
  let visible = false;
  let hovered = false;
  let timer;
  function syncAutoplay() {
    clearTimeout(timer);
    autoplayButton.textContent = autoplayEnabled ? 'Пауза слайд-шоу' : 'Включить слайд-шоу';
    autoplayButton.setAttribute('aria-pressed', String(autoplayEnabled));
    if (autoplayEnabled && visible && !hovered && !document.hidden && !root.contains(document.activeElement) && !document.querySelector('dialog[open]')) {
      timer = setTimeout(() => { if (!document.querySelector('dialog[open]')) goStep(1); syncAutoplay(); }, 6500);
    }
  }
  autoplayButton.addEventListener('click', () => { autoplayEnabled = !autoplayEnabled; syncAutoplay(); });
  root.addEventListener('pointerenter', (event) => { if (event.pointerType !== 'touch') { hovered = true; syncAutoplay(); } });
  root.addEventListener('pointerleave', () => { hovered = false; syncAutoplay(); });
  root.addEventListener('focusin', syncAutoplay);
  root.addEventListener('focusout', () => setTimeout(syncAutoplay, 0));
  document.addEventListener('visibilitychange', syncAutoplay);
  document.addEventListener('close', syncAutoplay, true);
  motionPreference.addEventListener('change', (event) => { if (event.matches) autoplayEnabled = false; syncAutoplay(); });
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncAutoplay(); }, { threshold: 0.25 });
  observer.observe(stage);
  const wrapIndex = (i) => ((i % slides.length) + slides.length) % slides.length;

  const frameSlots = [-1, 0, 1].map((pos) => {
    const slide = document.createElement('div');
    slide.className = 'gallery__slide';
    slide.dataset.pos = String(pos);
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');

    const img = document.createElement('img');
    img.decoding = 'async';
    // Adjacent frames must be ready before a transition starts.
    img.loading = 'eager';
    img.fetchPriority = pos === 0 ? 'high' : 'low';
    slide.appendChild(img);
    shaft.appendChild(slide);
    return { slide, img };
  });

  function renderWindow() {
    fullPhoto.href = slides[activeIndex].src;
    const indices = [wrapIndex(activeIndex - 1), activeIndex, wrapIndex(activeIndex + 1)];
    indices.forEach((slideIdx, slotIdx) => {
      const { slide, img } = frameSlots[slotIdx];
      const item = slides[slideIdx];
      slide.setAttribute('aria-label', `${slideIdx + 1} из ${slides.length}`);
      slide.setAttribute('aria-hidden', slotIdx === 1 ? 'false' : 'true');
      if (img.getAttribute('src') !== item.src) {
        setResponsiveGalleryImage(img, item.src);
      }
      img.alt = item.alt;
    });
  }

  slides.forEach((item, idx) => {
    const marker = document.createElement('button');
    marker.type = 'button';
    marker.setAttribute('aria-label', `Перейти к фото ${idx + 1}`);
    if (idx === 0) marker.setAttribute('aria-current', 'true');

    if (navMode === 'thumbs') {
      marker.className = 'gallery__thumb-btn';
      const inner = document.createElement('div');
      inner.className = 'gallery__thumb-inner';
      const thumbImg = document.createElement('img');
      thumbImg.src = item.src.replace("optimized/", "thumbs/");
      thumbImg.alt = '';
      thumbImg.loading = 'lazy';
      thumbImg.decoding = 'async';
      inner.appendChild(thumbImg);
      marker.appendChild(inner);
    } else {
      marker.className = 'gallery__dot-btn';
      const dot = document.createElement('span');
      dot.className = 'gallery__dot';
      marker.appendChild(dot);
    }

    marker.addEventListener('click', () => goTo(idx));
    navShaft.appendChild(marker);
  });

  const markers = Array.from(navShaft.children);

  function syncActiveMarker(index, keepThumbInView) {
    markers.forEach((m, i) => {
      if (i === index) {
        m.setAttribute('aria-current', 'true');
      } else {
        m.removeAttribute('aria-current');
      }
    });

    if (keepThumbInView && navMode === 'thumbs') {
      const target = markers[index];
      if (target) {
        const targetLeft = target.offsetLeft;
        const targetWidth = target.offsetWidth;
        const navWidth = nav.clientWidth;
        const idealScrollLeft = targetLeft - (navWidth - targetWidth) / 2;
        nav.scrollTo({ left: Math.max(0, idealScrollLeft), behavior: 'smooth' });
      }
    }
  }

  function finishTransition(newIndex) {
    activeIndex = newIndex;
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    shaft.classList.remove('is-animating');
    shaft.style.transform = 'translate3d(0, 0, 0)';
    renderWindow();
    syncActiveMarker(activeIndex, true);
    if (statusEl) {
      statusEl.textContent = `Фото ${activeIndex + 1} из ${slides.length}`;
    }
    isAnimating = false;
  }

  async function goStep(dir) {
    if (isAnimating) return;
    isAnimating = true;
    const nextIdx = wrapIndex(activeIndex + dir);
    const nextImage = frameSlots[dir > 0 ? 2 : 0].img;
    try {
      await nextImage.decode();
    } catch {
      isAnimating = false;
      return;
    }
    syncActiveMarker(nextIdx, true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      finishTransition(nextIdx);
      return;
    }

    shaft.classList.add('is-animating');
    shaft.style.transform = `translate3d(${dir > 0 ? '-100%' : '100%'}, 0, 0)`;
    const onDone = () => {
      shaft.removeEventListener('transitionend', onDone);
      finishTransition(nextIdx);
    };
    shaft.addEventListener('transitionend', onDone);
    setTimeout(() => {
      if (isAnimating) {
        shaft.removeEventListener('transitionend', onDone);
        finishTransition(nextIdx);
      }
    }, 750);
  }

  async function goTo(index) {
    const target = wrapIndex(index);
    if (target === activeIndex || isAnimating) return;
    const forwardDist = (target - activeIndex + slides.length) % slides.length;
    const backwardDist = (activeIndex - target + slides.length) % slides.length;
    if (forwardDist === 1) {
      goStep(1);
    } else if (backwardDist === 1) {
      goStep(-1);
    } else {
      isAnimating = true;
      const image = new Image();
      image.src = slides[target].src;
      try {
        await image.decode();
        finishTransition(target);
      } catch {
        isAnimating = false;
      }
    }
  }

  renderWindow();

  prevBtn.addEventListener('click', () => goStep(-1));
  nextBtn.addEventListener('click', () => goStep(1));

  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goStep(1);
    }
  });

  // Pointer swipe support
  let pointerStartX = null;
  let pointerId = null;
  track.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || isAnimating) return;
    pointerStartX = e.clientX;
    pointerId = e.pointerId;
  });
  track.addEventListener('pointerup', (e) => {
    if (pointerStartX === null || e.pointerId !== pointerId) return;
    const dx = e.clientX - pointerStartX;
    pointerStartX = null;
    pointerId = null;
    if (Math.abs(dx) > 40) {
      goStep(dx < 0 ? 1 : -1);
    }
  });
  track.addEventListener('pointercancel', () => {
    pointerStartX = null;
    pointerId = null;
  });
}

function initVideoPlayer() {
  const video = document.querySelector('.video-wrap video');
  if (!video) return;
  video.setAttribute('aria-label', 'Видеопрезентация мастерской');
  const poster = video.dataset.poster;
  if (poster) {
    const revealPoster = () => {
      if (!video.poster) video.poster = poster;
    };
    if ('IntersectionObserver' in window) {
      const posterObserver = new IntersectionObserver((entries, observer) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        revealPoster();
        observer.disconnect();
      }, { rootMargin: '300px 0px' });
      posterObserver.observe(video);
    } else {
      revealPoster();
    }
  }
  const player = document.createElement('div');
  player.className = 'video-player';
  video.before(player);
  player.append(video);
  const controls = document.createElement('div');
  controls.className = 'video-controls';
  controls.innerHTML = `<button type="button" class="video-control video-toggle" aria-label="Воспроизвести"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="video-play-icon" d="M8 5v14l11-7z"/><path class="video-pause-icon" d="M7 5h3v14H7zm7 0h3v14h-3z"/></svg></button><span class="video-time">0:00 / 0:00</span><input class="video-seek" type="range" min="0" max="1000" value="0" aria-label="Позиция воспроизведения"><button type="button" class="video-control video-mute" aria-label="Выключить звук"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12-1a5 5 0 0 1 0 8m2-11a9 9 0 0 1 0 14"/></svg></button><input class="video-volume" type="range" min="0" max="1" step="0.05" value="1" aria-label="Громкость"><button type="button" class="video-control video-fullscreen" aria-label="На весь экран"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>`;
  const largePlay = document.createElement('button');
  largePlay.type = 'button';
  largePlay.className = 'video-large-play';
  largePlay.setAttribute('aria-label', 'Воспроизвести видео');
  largePlay.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  player.append(largePlay, controls);
  const toggle = controls.querySelector('.video-toggle');
  const seek = controls.querySelector('.video-seek');
  const volume = controls.querySelector('.video-volume');
  const mute = controls.querySelector('.video-mute');
  const fullscreen = controls.querySelector('.video-fullscreen');
  const time = controls.querySelector('.video-time');
  const formatTime = (value) => { const s = Number.isFinite(value) ? Math.floor(value) : 0; return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const update = () => {
    player.classList.toggle('is-playing', !video.paused);
    toggle.setAttribute('aria-label', video.paused ? 'Воспроизвести' : 'Пауза');
    largePlay.setAttribute('aria-label', video.paused ? 'Воспроизвести видео' : 'Пауза');
    time.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
    seek.value = video.duration ? String(Math.round(video.currentTime / video.duration * 1000)) : '0';
    seek.style.setProperty('--progress', `${Number(seek.value) / 10}%`);
    seek.setAttribute('aria-valuetext', video.duration ? `${formatTime(video.currentTime)} из ${formatTime(video.duration)}` : '0:00');
    mute.setAttribute('aria-label', video.muted || video.volume === 0 ? 'Включить звук' : 'Выключить звук');
    mute.classList.toggle('is-muted', video.muted || video.volume === 0);
    volume.value = video.muted ? '0' : String(video.volume);
    volume.setAttribute('aria-valuetext', `${Math.round((video.muted ? 0 : video.volume) * 100)}%`);
  };
  const togglePlayback = () => { if (video.paused) video.play().catch(() => { video.controls = true; player.classList.remove('is-custom'); }); else video.pause(); };
  toggle.addEventListener('click', togglePlayback);
  largePlay.addEventListener('click', togglePlayback);
  video.addEventListener('click', togglePlayback);
  seek.addEventListener('input', () => { if (Number.isFinite(video.duration)) video.currentTime = Number(seek.value) / 1000 * video.duration; });
  mute.addEventListener('click', () => { video.muted = !video.muted; });
  volume.addEventListener('input', () => { video.volume = Number(volume.value); video.muted = false; });
  if ((!document.fullscreenEnabled || !player.requestFullscreen) && !video.webkitEnterFullscreen) fullscreen.hidden = true;
  fullscreen.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.fullscreenEnabled && player.requestFullscreen) player.requestFullscreen().catch(() => { fullscreen.hidden = true; });
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  });
  document.addEventListener('fullscreenchange', () => fullscreen.setAttribute('aria-label', document.fullscreenElement === player ? 'Выйти из полного экрана' : 'На весь экран'));
  ['play', 'pause', 'timeupdate', 'durationchange', 'loadedmetadata', 'volumechange', 'ended'].forEach((event) => video.addEventListener(event, update));
  player.classList.add('is-custom');
  video.controls = false;
  update();
}

function initDialogs() {
  const infoDialog = document.getElementById('info-dialog');
  const infoTitle = document.getElementById('info-dialog-title');
  const infoBody = document.getElementById('info-dialog-body');

  const techDialog = document.getElementById('tech-dialog');
  const techTitle = document.getElementById('tech-dialog-title');
  const techBody = document.getElementById('tech-dialog-body');
  const techYtLink = document.getElementById('tech-dialog-youtube-link');
  const techYtText = document.getElementById('tech-dialog-youtube-text');
  const techVkWrap = document.getElementById('tech-dialog-vk-wrap');
  const techVkLink = document.getElementById('tech-dialog-vk-link');
  const techVkText = document.getElementById('tech-dialog-vk-text');


  // Fallback for browsers without native closedby="any" light dismiss
  [infoDialog, techDialog].forEach((dialog) => {
    const contentCard = dialog.firstElementChild;
    let pressedOutside = false;
    const isOutsideCard = (e) => {
      if (!contentCard) return false;
      const r = contentCard.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutsideCard(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutsideCard(e)) {
        dialog.close();
      }
      pressedOutside = false;
    });

    dialog.querySelectorAll('[data-dialog-close]').forEach((btn) => {
      btn.addEventListener('click', () => dialog.close());
    });
  });

  document.querySelectorAll('button[data-mod="true"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-popup');
      const data = INFO_POPUPS[id];
      if (!data) return;
      const summary = infoSummaries[id];
      infoTitle.textContent = summary?.[0] || data.title;
      infoBody.textContent = summary?.[1] || data.text;
      setDialogVisual(infoDialog, id);
      infoDialog.showModal();
    });
  });

  document.querySelectorAll('[data-popup-tech="true"]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const id = trigger.getAttribute('data-popup-tech-id');
      const data = TECH_POPUPS[id];
      if (!data) return;
      techTitle.textContent = dialogTitles[id] || data.title;
      document.getElementById("tech-dialog-eyebrow").textContent = id === "learning_cex" ? "ЛИЧНОЕ ОБУЧЕНИЕ · ВАДИМ ЛИСИЦЫН" : "АВТОРСКИЙ ВИДЕОКУРС · ВАДИМ ЛИСИЦЫН";
      setDialogVisual(techDialog, id);
      techBody.textContent = techSummaries[id] || data.content;
      techYtText.textContent = 'Смотреть на YouTube';
      techYtLink.setAttribute('href', data.linkUrl);
      techDialog.querySelector('.dialog-videos').hidden = false;

      if (data.vklinkUrl) {
        techVkWrap.style.display = '';
        techVkText.textContent = 'Смотреть во ВКонтакте';
        techVkLink.setAttribute('href', data.vklinkUrl);
      } else {
        techVkWrap.style.display = 'none';
      }

      techDialog.showModal();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAccordions();
  initVideoPlayer();

  const worksGallery = document.querySelector('#myworks [data-gallery]');
  if (worksGallery) {
    initGalleryWhenVisible(worksGallery, MY_WORKS_SLIDES, 'dots');
  }

  const newWorksGallery = document.querySelector('#gallery [data-gallery]');
  if (newWorksGallery) {
    initGalleryWhenVisible(newWorksGallery, NEW_WORKS_SLIDES, 'dots');
  }

  initDialogs();
});
