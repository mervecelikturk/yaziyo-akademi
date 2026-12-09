/**
 * Yönetici sayfaları: oturum yoksa gövde çizilmeden giriş paneline gider.
 * Klasik script; head içinde, modüllerden önce yüklenir.
 */
(function () {
    var html = document.documentElement;
    html.classList.add('admin-pending');

    var style = document.createElement('style');
    style.textContent = 'html.admin-pending body{visibility:hidden!important}';
    (document.head || html).appendChild(style);

    var verified = false;
    try {
        var stores = [window.localStorage, window.sessionStorage];
        for (var i = 0; i < stores.length; i += 1) {
            var store = stores[i];
            if (store.getItem('yaziyo-admin-verified') === 'true' && store.getItem('yaziyo-admin-user')) {
                verified = true;
                break;
            }
        }
    } catch (e) {
        verified = false;
    }

    if (!verified) {
        window.location.replace('../admin-paneli/');
    }
})();
