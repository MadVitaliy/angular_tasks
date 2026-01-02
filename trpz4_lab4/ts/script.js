var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
console.log("Всё работает хорошо!");
var Product = /** @class */ (function () {
    function Product(id, name, price, description, inStock) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.description = description;
        this.inStock = inStock;
    }
    //Инициализация карточки
    Product.prototype.Init = function () {
        //  console.log(name);
        var h5 = document.createElement("h5");
        h5.setAttribute("class", "card-title");
        h5.innerHTML = this.name;
        var divprice = document.createElement("div");
        divprice.setAttribute("class", "col-6 p-0 text-primary font-weight-bold");
        divprice.innerHTML = this.price + " грн.";
        var divavail = document.createElement("div");
        divavail.setAttribute("id", "IsAvailable" + this.id);
        if (this.IsAvailable()) {
            divavail.setAttribute("class", "col-6 p-0 text-right text-success");
            divavail.innerHTML = "Есть в наличии";
        }
        else {
            divavail.setAttribute("class", " col-6 p-0 text-right text-danger");
            divavail.innerHTML = "Нет в наличии";
        }
        var divrow = document.createElement("div");
        divrow.setAttribute("class", "row");
        divrow.appendChild(divprice);
        divrow.appendChild(divavail);
        var divcon = document.createElement("div");
        divcon.setAttribute("class", "container");
        divcon.appendChild(divrow);
        var p = document.createElement("p");
        p.setAttribute("class", "card-text");
        p.innerHTML = this.description;
        var a = document.createElement("a");
        a.setAttribute("id", this.id.toString());
        a.setAttribute("href", "#buyModal");
        a.setAttribute("class", "btn btn-primary");
        a.setAttribute("data-toggle", "modal");
        a.setAttribute("onclick", "WantBuy(this.id)");
        a.innerHTML = "Купить";
        var divfu = document.createElement("div");
        divfu.setAttribute("class", "card-footer");
        divfu.appendChild(a);
        var divcardb = document.createElement("div");
        divcardb.setAttribute("class", "card-body mh-100");
        divcardb.setAttribute("style", "height: 200px");
        divcardb.appendChild(h5);
        divcardb.appendChild(divcon);
        divcardb.appendChild(p);
        var divcard = document.createElement("div");
        divcard.setAttribute("class", "card");
        //divcard.setAttribute("id", ""+ this.id);
        divcard.appendChild(divcardb);
        divcard.appendChild(divfu);
        var divcol = document.createElement("div");
        divcol.setAttribute("class", "col-md-6 col-xl-4 p-1");
        divcol.appendChild(divcard);
        return divcol;
    };
    //Добавление карточки в строку
    Product.prototype.Embed = function (obj) {
        var prods = document.getElementById('rowts');
        prods.appendChild(obj);
    };
    //Определение есть ли товар в наличии
    Product.prototype.IsAvailable = function () {
        return (this.inStock > 0) ? true : false;
    };
    return Product;
}());
var Color;
(function (Color) {
    Color["Black"] = "\u0427\u0451\u0440\u043D\u044B\u0439";
    Color["Gray"] = "\u0421\u0435\u0440\u044B\u0439";
    Color["Pink"] = "\u0420\u043E\u0437\u043E\u0432\u044B\u0439";
})(Color || (Color = {}));
;
//Класс со сложными особенностями
var FeltBoots = /** @class */ (function (_super) {
    __extends(FeltBoots, _super);
    function FeltBoots(id, name, price, description, inStock, list) {
        var _this = _super.call(this, id, name, price, description, inStock) || this;
        _this.id = id;
        _this.name = name;
        _this.price = price;
        _this.description = description;
        _this.inStock = inStock;
        _this.list = list;
        _this.CalculateFlags();
        _this.Init();
        return _this;
    }
    FeltBoots.prototype.Init = function () {
        var obj = _super.prototype.Init.call(this);
        //Если есть большие размеры, то добавляем информацию об этом в карточку
        if (this.isBigSizes) {
            var p = document.createElement("p");
            p.setAttribute("class", "card-text text-info m-0");
            p.innerHTML = "Есть большие размеры";
            obj.firstChild.firstChild.insertBefore(p, obj.firstChild.firstChild.childNodes[2]);
        }
        //Если есть информация о цвете, то добавляем её в карточку
        if (this.haveColors.length > 0) {
            var p = document.createElement("p");
            p.setAttribute("class", "card-text text-info m-0");
            var str = this.haveColors[0];
            for (var i = 1; i < this.haveColors.length; i++) {
                str += ", " + this.haveColors[i];
            }
            p.innerHTML = "Есть цвета: " + str;
            obj.firstChild.firstChild.insertBefore(p, obj.firstChild.firstChild.childNodes[2]);
        }
        this.Embed(obj);
    };
    //Вычисление сложных особенностей
    FeltBoots.prototype.CalculateFlags = function () {
        //Поиск больших размеров
        this.isBigSizes = false;
        if (this.list != null)
            for (var i = 0; i < this.list.length; i++)
                if (this.list[i].dimension > 43 && this.list[i].quantity > 0) {
                    this.isBigSizes = true;
                    break;
                }
        //Поиск доступных цветов
        var k = 0;
        this.haveColors = [];
        if (this.list != null)
            for (var i = 0; i < this.list.length; i++)
                if (this.haveColors.indexOf(this.list[i].color) == -1)
                    this.haveColors[k++] = this.list[i].color;
    };
    return FeltBoots;
}(Product));
//Класс с группировкой
var Headphones = /** @class */ (function (_super) {
    __extends(Headphones, _super);
    function Headphones(id, name, price, description, inStock, isWireless) {
        var _this = _super.call(this, id, name, price, description, inStock) || this;
        _this.id = id;
        _this.name = name;
        _this.price = price;
        _this.description = description;
        _this.inStock = inStock;
        _this.isWireless = isWireless;
        _this.Init();
        return _this;
    }
    Headphones.prototype.Init = function () {
        var obj = _super.prototype.Init.call(this);
        //Если наушники беспроводные, то добавляем информацию об этом в карточку
        if (this.isWireless) {
            var p = document.createElement("p");
            p.setAttribute("class", "card-text text-info m-0");
            p.innerHTML = "Беспроводные";
            obj.firstChild.firstChild.insertBefore(p, obj.firstChild.firstChild.childNodes[2]);
        }
        //Если эти конкретные наушники беспроводные и нет чекбокса группировки, то добавляем его
        if (document.getElementById('isWireless') == null && this.isWireless != null && this.isWireless) {
            var inp = document.createElement("input");
            inp.setAttribute("type", "checkbox");
            inp.setAttribute("id", "isWireless");
            inp.setAttribute("onclick", "CheckWireless(this.checked)");
            var lab = document.createElement("p");
            lab.appendChild(inp);
            lab.innerHTML += "Только беспроводные<br>";
            var div = document.getElementById('myTools');
            div.appendChild(lab);
        }
        this.Embed(obj);
    };
    return Headphones;
}(Product));
//Группировка по беспроводным наушникам
function CheckWireless(flag) {
    document.getElementById('rowts').innerHTML = "";
    if (flag) {
        for (var i = 0; i < this.productList.length; i++)
            if (this.productList[i] instanceof Headphones && this.productList[i].isWireless)
                this.productList[i].Init();
    }
    else {
        for (var i = 0; i < this.productList.length; i++)
            this.productList[i].Init();
    }
}
//Класс пока не имеющий отличий от базового
var Balalaika = /** @class */ (function (_super) {
    __extends(Balalaika, _super);
    function Balalaika(id, name, price, description, inStock) {
        var _this = _super.call(this, id, name, price, description, inStock) || this;
        _this.id = id;
        _this.name = name;
        _this.price = price;
        _this.description = description;
        _this.inStock = inStock;
        _this.Init();
        return _this;
    }
    Balalaika.prototype.Init = function () {
        this.Embed(_super.prototype.Init.call(this));
    };
    return Balalaika;
}(Product));
////////////////////////////////////////////////////////////////////////////////////
var FoodProcessorType;
(function (FoodProcessorType) {
    FoodProcessorType[FoodProcessorType["Miror"] = 0] = "Miror";
    FoodProcessorType[FoodProcessorType["Ection"] = 1] = "Ection";
    FoodProcessorType[FoodProcessorType["FPV"] = 2] = "FPV";
})(FoodProcessorType || (FoodProcessorType = {}));
;
var FoodProcessor = /** @class */ (function (_super) {
    __extends(FoodProcessor, _super);
    function FoodProcessor(id, name, price, description, inStock, manufacturer, power) {
        var _this = _super.call(this, id, name, price, description, inStock) || this;
        _this.id = id;
        _this.name = name;
        _this.price = price;
        _this.description = description;
        _this.inStock = inStock;
        _this.manufacturer = manufacturer;
        _this.power = power;
        _this.Init();
        return _this;
    }
    FoodProcessor.prototype.Init = function () {
        var obj = _super.prototype.Init.call(this);
        var p = document.createElement("p");
        p.setAttribute("class", "card-text text-info m-0");
        p.innerHTML = this.manufacturer;
        obj.firstChild.firstChild.insertBefore(p, obj.firstChild.firstChild.childNodes[2]);
        //write second property
        if (this.power != undefined) {
            p = document.createElement("p");
            p.setAttribute("class", "card-text text-info m-0");
            p.innerHTML = this.power + " Ватт";
            obj.firstChild.firstChild.insertBefore(p, obj.firstChild.firstChild.childNodes[3]);
        }
        this.Embed(obj);
    };
    return FoodProcessor;
}(Product));
//////////////////////////////////////////////////////////////////////////////////
var CameraType;
(function (CameraType) {
    CameraType[CameraType["Miror"] = 0] = "Miror";
    CameraType[CameraType["Ection"] = 1] = "Ection";
    CameraType[CameraType["FPV"] = 2] = "FPV";
})(CameraType || (CameraType = {}));
;
var CameraResolution;
(function (CameraResolution) {
    CameraResolution[CameraResolution["MP2"] = 0] = "MP2";
    CameraResolution[CameraResolution["MP4"] = 1] = "MP4";
    CameraResolution[CameraResolution["MP16"] = 2] = "MP16";
    CameraResolution[CameraResolution["MP32"] = 3] = "MP32";
})(CameraResolution || (CameraResolution = {}));
;
var Camera = /** @class */ (function (_super) {
    __extends(Camera, _super);
    function Camera(id, name, price, description, inStock, ctype, cres) {
        var _this = _super.call(this, id, name, price, description, inStock) || this;
        _this.id = id;
        _this.name = name;
        _this.price = price;
        _this.description = description;
        _this.inStock = inStock;
        _this.ctype = ctype;
        _this.cres = cres;
        _this.Init();
        return _this;
    }
    Camera.prototype.Init = function () {
        var obj = _super.prototype.Init.call(this);
        var dest;
        var res;
        switch (this.ctype) {
            case CameraType.Miror: {
                dest = "Зеркалка";
                break;
            }
            case CameraType.Ection: {
                dest = "Экшн камера";
                break;
            }
            case CameraType.FPV: {
                dest = "FPV";
                break;
            }
        }
        //write first property
        if (dest != undefined) {
            var p = document.createElement("p");
            p.setAttribute("class", "card-text text-info m-0");
            p.innerHTML = dest;
            obj.firstChild.firstChild.insertBefore(p, obj.firstChild.firstChild.childNodes[2]);
        }
        //create checkbox group for camera type filters
        if ((document.getElementById('Miror') == null && this.ctype == CameraType.Miror) ||
            (document.getElementById('Ection') == null && this.ctype == CameraType.Ection) ||
            (document.getElementById('FPV') == null && this.ctype == CameraType.FPV)) {
            if (document.getElementById('TypeFilter') == null) {
                var section = document.createElement("p");
                section.setAttribute("id", "TypeFilter");
                section.innerHTML += "<h6>Тип камеры</h6>";
                document.getElementById('myTools').appendChild(section);
            }
            var inp = document.createElement("input");
            inp.setAttribute("type", "checkbox");
            var lab = document.createElement("p");
            lab.appendChild(inp);
            if (document.getElementById('Miror') == null && this.ctype == CameraType.Miror) {
                inp.setAttribute("id", "Miror");
                inp.setAttribute("onclick", "CameraLilter(this.checked, 0," + CameraType.Miror + ")");
                lab.innerHTML += "Зеркалки";
            }
            else if (document.getElementById('Ection') == null && this.ctype == CameraType.Ection) {
                inp.setAttribute("id", "Ection");
                inp.setAttribute("onclick", "CameraLilter(this.checked, 0," + CameraType.Ection + ")");
                lab.innerHTML += "Экшн камеры";
            }
            else if (document.getElementById('FPV') == null && this.ctype == CameraType.FPV) {
                inp.setAttribute("id", "FPV");
                inp.setAttribute("onclick", "CameraLilter(this.checked, 0," + CameraType.FPV + ")");
                lab.innerHTML += "FPV";
            }
            var div = document.getElementById('TypeFilter');
            div.appendChild(lab);
        }
        // switch (this.cres) {
        //     case CameraResolution.MP2:{
        //         res = CameraResolution.MP2;
        //         break;
        //     }
        //     case CameraResolution.MP4:{
        //         res = CameraResolution.MP4;
        //         break;
        //     }
        //     case CameraResolution.MP16:{
        //         res = CameraResolution.MP16;
        //         break;
        //     }   
        //     case CameraResolution.MP32:{
        //         res = CameraResolution.MP32;
        //         break;
        //     }
        // }
        switch (this.cres) {
            case CameraResolution.MP2: {
                res = 2;
                break;
            }
            case CameraResolution.MP4: {
                res = 4;
                break;
            }
            case CameraResolution.MP16: {
                res = 16;
                break;
            }
            case CameraResolution.MP32: {
                res = 32;
                break;
            }
        }
        //write second property
        if (res != undefined) {
            var p = document.createElement("p");
            p.setAttribute("class", "card-text text-info m-0");
            p.innerHTML = res + " MP";
            obj.firstChild.firstChild.insertBefore(p, obj.firstChild.firstChild.childNodes[3]);
        }
        //create checkbox group for camera resolution filters
        if ((document.getElementById('MP2') == null && this.cres == CameraResolution.MP2) ||
            (document.getElementById('MP4') == null && this.cres == CameraResolution.MP4) ||
            (document.getElementById('MP16') == null && this.cres == CameraResolution.MP16) ||
            (document.getElementById('MP32') == null && this.cres == CameraResolution.MP32)) {
            if (document.getElementById('ResolutionFilter') == null) {
                var section = document.createElement("p");
                section.setAttribute("id", "ResolutionFilter");
                section.innerHTML += "<h6>Мегапуксели</h6>";
                document.getElementById('myTools').appendChild(section);
            }
            var inp = document.createElement("input");
            inp.setAttribute("type", "checkbox");
            var lab = document.createElement("p");
            lab.appendChild(inp);
            if (document.getElementById('MP2') == null && this.cres == CameraResolution.MP2) {
                inp.setAttribute("id", "MP2");
                inp.setAttribute("onclick", "CameraLilter(this.checked, 1," + CameraResolution.MP2 + ")");
                lab.innerHTML += "2 MP";
            }
            else if (document.getElementById('MP4') == null && this.cres == CameraResolution.MP4) {
                inp.setAttribute("id", "MP4");
                inp.setAttribute("onclick", "CameraLilter(this.checked, 1," + CameraResolution.MP4 + ")");
                lab.innerHTML += "4 MP";
            }
            else if (document.getElementById('MP16') == null && this.cres == CameraResolution.MP16) {
                inp.setAttribute("id", "MP16");
                inp.setAttribute("onclick", "CameraLilter(this.checked, 1," + CameraResolution.MP16 + ")");
                lab.innerHTML += "16 MP";
            }
            else if (document.getElementById('MP32') == null && this.cres == CameraResolution.MP32) {
                inp.setAttribute("id", "MP32");
                inp.setAttribute("onclick", "CameraLilter(this.checked, 1," + CameraResolution.MP32 + ")");
                lab.innerHTML += "32 MP";
            }
            var div = document.getElementById('ResolutionFilter');
            div.appendChild(lab);
        }
        this.Embed(obj);
    };
    return Camera;
}(Product));
var CameraTypeFilters = [];
var CameraResolutionFilters = [];
function CameraLilter(flag, filterType, typ) {
    document.getElementById('rowts').innerHTML = "";
    if (flag == true) {
        console.log("Flag is true!");
    }
    else {
        console.log("Flag is false!");
    }
    //
    if (filterType == 0) {
        FilterByType(flag, typ);
    }
    else if (filterType == 1) {
        FilterByResolution(flag, typ);
    }
    //if both filters are emty output all products
    if (CameraTypeFilters.length == 0 && CameraResolutionFilters.length == 0) {
        console.log("No filters set, Output all products!");
        for (var i = 0; i < this.productList.length; i++) {
            //console.log("Product" + i);
            this.productList[i].Init();
        }
    }
    else if (CameraTypeFilters.length > 0 && CameraResolutionFilters.length == 0) {
        console.log("Filter by type!");
        for (var i = 0; i < this.productList.length; i++) {
            if (this.productList[i] instanceof Camera) {
                if (CameraTypeFilters.indexOf(this.productList[i].ctype) > -1) {
                    console.log("Camera " + i);
                    this.productList[i].Init();
                }
            }
        }
    }
    else if (CameraTypeFilters.length == 0 && CameraResolutionFilters.length > 0) {
        console.log("Filter by resolution!");
        for (var i = 0; i < this.productList.length; i++) {
            if (this.productList[i] instanceof Camera) {
                if (CameraResolutionFilters.indexOf(this.productList[i].cres) > -1) {
                    console.log("Camera " + i);
                    this.productList[i].Init();
                }
            }
        }
    }
    else {
        console.log("Filter by both!");
        for (var i = 0; i < this.productList.length; i++) {
            if (this.productList[i] instanceof Camera) {
                if (CameraTypeFilters.indexOf(this.productList[i].ctype) > -1 &&
                    CameraResolutionFilters.indexOf(this.productList[i].cres) > -1) {
                    console.log("Camera " + i);
                    this.productList[i].Init();
                }
            }
        }
    }
}
function FilterByType(flag, typ) {
    if (flag) {
        CameraTypeFilters.push(typ);
    }
    else {
        if (CameraTypeFilters.indexOf(typ) > -1) {
            CameraTypeFilters.splice(CameraTypeFilters.indexOf(typ), 1);
        }
    }
    console.log("CameraFilter:");
    for (var j = 0; j < CameraTypeFilters.length; j++) {
        console.log(CameraTypeFilters[j]);
    }
}
function FilterByResolution(flag, typ) {
    if (flag) {
        CameraResolutionFilters.push(typ);
    }
    else {
        if (CameraResolutionFilters.indexOf(typ) > -1) {
            CameraResolutionFilters.splice(CameraResolutionFilters.indexOf(typ), 1);
        }
    }
    console.log("CameraResolutionFilters:");
    for (var j = 0; j < CameraResolutionFilters.length; j++) {
        console.log(CameraResolutionFilters[j]);
    }
}
//Список продуктов
var productList = [
    new Headphones(0, "Наушники фирмы1", 816, "Прекрасные наушники! Сама английская королева слушает жесткий металл через такие же!", 4, true),
    new FeltBoots(1, "Валенки2", 91.2, "Хороший выбор! В них тепло, хорошо. Обувь многосезонная - лето, осень, зима, весна.", 6, [{ dimension: 44, color: Color.Black, quantity: 2 },
        { dimension: 43, color: Color.Black, quantity: 3 },
        { dimension: 42, color: Color.Black, quantity: 1 },
        { dimension: 41, color: Color.Black, quantity: 2 },
        { dimension: 44, color: Color.Gray, quantity: 2 },
        { dimension: 39, color: Color.Gray, quantity: 1 },
        { dimension: 45, color: Color.Gray, quantity: 1 },
        { dimension: 42, color: Color.Gray, quantity: 1 },
    ]),
    new Headphones(2, "Наушники фирмы4", 119.50, "Дёшево не значит плохо! Эти наушники стоят своих денег!", 30, false),
    new Headphones(3, "Наушники фирмы2", 144, "Это оптимальный выбор! Налетай торопись!", 15, true),
    new Balalaika(4, "Балалайка1", 915, "Сам страдивари её выстругал! Мастер Страдивари Аарон Моисеевич ©. В комплекте к балалайке должен идти медведь.", 1),
    new FeltBoots(5, "Валенки3", 65, "Валенки знаменитой российской фабрики Красный ЦинБаоЧен. Оригинальный продукт сделаный по технологиям прошлого.", 1),
    new Headphones(6, "Наушники фирмы3", 265, "Тру поклонники музыки обязательно такие имеют! А ты что? Ты не тру?!", 0),
    new FeltBoots(7, "Валенки1", 666.66, "Валенки великолепной работы слепого мастера Игната! В комплекте к валенкам идёт кокошник.", 2, [{ dimension: 45, color: Color.Pink, quantity: 1 },
        { dimension: 43, color: Color.Pink, quantity: 1 }
    ]),
    new Balalaika(8, "Балалайка2", 217, "Обычная балалайка белорусской фирмы Змрочныя мелодыі.", 1),
    new Camera(9, "Камера1", 2000, "Увидь мир по новому!", 3, CameraType.Miror, CameraResolution.MP16),
    new Camera(10, "Камера2", 524, "Порнхаб наскучил? Дрон с этой камерой и окно соседей помогут!", 10, CameraType.FPV, CameraResolution.MP4),
    new Camera(11, "Камера3", 674, "Ты точно успеешь снять все факапы друзей!", 5, CameraType.Ection, CameraResolution.MP16),
    new Camera(9, "Камера4", 3500, "Увидь мир по новому!", 2, CameraType.Miror, CameraResolution.MP32),
    new Camera(10, "Камера5", 361, "Порнхаб наскучил? Дрон с этой камерой и окно соседей помогут!", 8, CameraType.FPV, CameraResolution.MP2),
    new Camera(11, "Камера6", 1327, "Ты точно успеешь снять все факапы друзей!", 4, CameraType.Ection),
    new FoodProcessor(11, "Комбаин1", 1211, "Взял Bosch -- теперь еBosch!", 4, "Bosch", 1500),
    new FoodProcessor(12, "Комбаин2", 999, "Может быть использован как на кухне, так и при зомби апокалипсесе", 3, "VES", 2000),
    new FoodProcessor(13, "Комбаин3", 2510, "Послужет даже Вашим внукам!", 1, "SMEG", 1100)
];
var Basket = /** @class */ (function () {
    function Basket() {
        this.list = []; //Список товаров в корзине
    }
    //Добавить товар в корзину. Возвращает результат операции
    Basket.prototype.HasProduct = function (val) {
        for (var i = 0; i < this.list.length; i++) {
            if (this.list[i].id = val)
                return i;
        }
        return -1;
    };
    Basket.prototype.Add = function (val) {
        var num = +document.getElementById('inputquantity').value;
        //Проверка введенного количества товара. Если ввели ерунду, то выводится сообщение об ошибке. Иначе товар добавляется в корзину
        if (isNaN(num) || !((num ^ 0) === num) || num == 0 || productList[val].inStock < num) {
            if (productList[val].inStock < num)
                document.getElementById('modlalMessag').innerHTML = "Столько на складе нет";
            else
                document.getElementById('modlalMessag').innerHTML = "Введите целое число";
            return false;
        }
        else {
            console.log("Add: val = " + val);
            document.getElementById('modlalMessag').innerHTML = "";
            productList[val].inStock -= num;
            var i = this.HasProduct(val);
            if (i > -1) {
                //if product already in basket just increase number
                this.list[i].quantity += num;
            }
            else {
                //if product is not in basket yet add it
                this.list[this.list.length] = { id: val, quantity: num };
            }
            this.CalculateBasket();
            return true;
        }
    };
    //Пересчитать товары в корзине
    Basket.prototype.CalculateBasket = function () {
        if (this.list.length > 0) {
            var id = void 0;
            var total = 0;
            var message = "В даннвй момент в корзине:<br>";
            for (var i = 0; i < this.list.length; i++) {
                message += productList[this.list[i].id].name + " - " + this.list[i].quantity + "<br>";
                total += productList[this.list[i].id].price * this.list[i].quantity;
            }
            message += "<br><br>На общую сумму " + total + " грн.";
            document.getElementById('myBasket').innerHTML = message;
        }
        else
            document.getElementById('myBasket').innerHTML = "В данный момент корзина пустая";
    };
    return Basket;
}());
function myByBtn(val) {
    if (basket.Add(val)) {
        $(document.getElementById('buyModal')).modal('hide');
        //if tovar with id == var is out change test on card
        var card = document.getElementById("IsAvailable" + val);
        // let but = document.getElementById("button" + this.id.toString());
        if (productList[val].IsAvailable()) {
            card.innerHTML = "Есть в наличии";
            card.setAttribute("class", "col-6 p-0 text-right text-success");
        }
        else {
            card.innerHTML = "Нет в наличии";
            card.setAttribute("class", "col-6 p-0 text-right text-danger");
            // but.className +=  but.className + " disabled"
        }
    }
}
//Действие на кнопке "купить"
function WantBuy(val) {
    document.getElementById('numberInStock').textContent = "";
    document.getElementById('numberInStock').textContent += productList[val].inStock;
    document.getElementById('modlalBtn').setAttribute("value", val);
}
//Инициализация корзины
var basket = new Basket();
