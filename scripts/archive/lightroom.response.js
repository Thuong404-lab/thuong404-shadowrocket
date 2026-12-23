// Adobe Lightroom (archive / chưa gắn vào config) — Thuong404
(function () {
    'use strict';

    if (typeof $response === 'undefined' || !$response || typeof $response.body !== 'string' || !$response.body.trim()) {
        $done({});
        return;
    }

    let obj;
    try {
        const cleaned = $response.body.replace(/while.{7}\n/, '');
        obj = JSON.parse(cleaned);
    } catch (e) {
        $done({});
        return;
    }

    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
        $done({});
        return;
    }

    if (!obj.entitlement || typeof obj.entitlement !== 'object') {
        obj.entitlement = {};
    }
    obj.entitlement.status = 'subscriber';
    obj.current_subs = {
        product_id: 'lightroom',
        store: 'adobe',
        purchase_date: '2019-10-10T16:32:10.254954Z',
        sao: {
            inpkg_CCES: '0',
            inpkg_CCLE: '1',
            inpkg_CCSN: '0',
            inpkg_CCSV: '0',
            inpkg_LCCC: '0',
            inpkg_LPES: '0',
            inpkg_LRBRL: '0',
            inpkg_LRMAC: '0',
            inpkg_LRMC: '0',
            inpkg_LRMP: '0',
            inpkg_LRTB: '0',
            inpkg_PHLT: '0',
            inpkg_PHLT2: '0',
            inpkg_PLES: '0',
            storage_quota: '100'
        }
    };
    obj.entitlement.storage = {
        used: 0,
        limit: 1154487209165,
        display_limit: 1099511627776,
        warn: 992137445376
    };
    if (!obj.avatar || typeof obj.avatar !== 'object') {
        obj.avatar = {};
    }
    obj.avatar.placeholder = true;

    $done({ body: JSON.stringify(obj) });
})();
