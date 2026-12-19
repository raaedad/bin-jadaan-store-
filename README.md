# أكواد متجر بن جدعان على زد

- `store.css`: يُحمَّل في خانة CSS في زد عبر `@import` من jsDelivr:

```css
@import url("https://cdn.jsdelivr.net/gh/raaedad/bin-jadaan-store-@v1/store.css");
```

- `store.js`: يُحمَّل من خانة JS في زد:

```js
(function(){var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/gh/raaedad/bin-jadaan-store-@v1/store.js';s.defer=true;document.head.appendChild(s);})();
```

## عند أي تعديل

كل تعديل يحتاج إصدارًا جديدًا (v2 ثم v3 ...)، ثم تغيير رقم الإصدار في الرابطين داخل زد.
