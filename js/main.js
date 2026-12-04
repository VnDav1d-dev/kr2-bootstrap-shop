const products = [
  {
    "id": "cement",
    "name": "Цемент М500",
    "category": "Сухие смеси",
    "price": 490,
    "unit": "мешок 50 кг",
    "description": "Связующее для строительных растворов"
  },
  {
    "id": "brick",
    "name": "Кирпич облицовочный",
    "category": "Стены и фасады",
    "price": 68,
    "unit": "шт.",
    "description": "Керамический материал для фасадов"
  },
  {
    "id": "paint",
    "name": "Краска интерьерная",
    "category": "Отделка",
    "price": 1890,
    "unit": "ведро 9 л",
    "description": "Матовая краска для внутренних работ"
  },
  {
    "id": "wood",
    "name": "Доска строганая",
    "category": "Пиломатериалы",
    "price": 740,
    "unit": "шт. 3 м",
    "description": "Хвойная древесина для отделки"
  },
  {
    "id": "tile",
    "name": "Плитка керамогранит",
    "category": "Отделка",
    "price": 1790,
    "unit": "м²",
    "description": "Плитка с фактурой камня"
  },
  {
    "id": "insulation",
    "name": "Утеплитель базальтовый",
    "category": "Изоляция",
    "price": 1350,
    "unit": "упаковка",
    "description": "Плиты для теплоизоляции"
  },
  {
    "id": "plaster",
    "name": "Штукатурка гипсовая",
    "category": "Сухие смеси",
    "price": 420,
    "unit": "мешок 30 кг",
    "description": "Смесь для выравнивания стен"
  },
  {
    "id": "screws",
    "name": "Саморезы универсальные",
    "category": "Крепёж",
    "price": 390,
    "unit": "200 шт.",
    "description": "Оцинкованный крепёж"
  }
];
const get = id => document.getElementById(id);
const money = n => n.toLocaleString('ru-RU') + ' ₽';
const selected = products.find(p => p.id === new URLSearchParams(location.search).get('id')) || products[0];
if (get('products')) {
  const cards = Array.from(document.querySelectorAll('.product-item'));
  function filter() {
    const query = get('search').value.trim().toLowerCase();
    const category = get('category').value;
    const sort = get('sort').value;
    const sorted = [...cards];
    if (sort !== 'default') sorted.sort((a,b) => (Number(a.dataset.price)-Number(b.dataset.price)) * (sort === 'asc' ? 1 : -1));
    let count = 0;
    sorted.forEach(card => {
      const visible = card.dataset.name.toLowerCase().includes(query) && (!category || card.dataset.category === category);
      card.classList.toggle('d-none', !visible);
      if (visible) count++;
      get('products').append(card);
    });
    get('count').textContent = 'Найдено: ' + count;
    get('empty').classList.toggle('d-none', count !== 0);
  }
  get('search').addEventListener('input', filter);
  get('category').addEventListener('change', filter);
  get('sort').addEventListener('change', filter);
  get('reset').addEventListener('click', () => {get('search').value='';get('category').value='';get('sort').value='default';filter();});
  filter();
}
if (get('productName')) {
  get('productName').textContent = selected.name;
  get('productImage').src = 'images/' + selected.id + '.svg';
  get('productImage').alt = selected.name;
  get('productCategory').textContent = get('specCat').textContent = selected.category;
  get('productUnit').textContent = get('specUnit').textContent = selected.unit;
  get('productDesc').textContent = selected.description;
  get('productPrice').textContent = money(selected.price);
  get('buy').href = 'order.html?id=' + selected.id;
}
if (get('orderForm')) {
  get('item').value = selected.id;
  function calculate() {
    const product = products.find(p => p.id === get('item').value);
    get('total').textContent = get('qty').validity.valid ? money(product.price * Number(get('qty').value)) : '—';
  }
  get('item').addEventListener('change', calculate);
  get('qty').addEventListener('input', calculate);
  get('orderForm').addEventListener('submit', event => {event.preventDefault();location.href='success.html';});
  calculate();
}
