// WPS Office Super VIP response patcher — Thuong404
(function () {
    'use strict';

    if (typeof $response === 'undefined' || !$response || typeof $response.body !== 'string' || !$response.body.trim()) {
        $done({});
        return;
    }

    let obj;
    try {
        obj = JSON.parse($response.body);
    } catch (e) {
        $done({});
        return;
    }

    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
        $done({});
        return;
    }

    const url = (typeof $request !== 'undefined' && $request && typeof $request.url === 'string') ? $request.url : '';

    if (url.indexOf('/list_purchase_info') !== -1) {
        if (!obj.data || typeof obj.data !== 'object' || Array.isArray(obj.data)) {
            obj.data = {};
        }
        obj.data.merchandises = [
            { sku_key: '12', expire_time: 4092599349, effect_time: 4092599349, name: '稻壳会员', type: 'vip' },
            { sku_key: '20', expire_time: 4092599349, effect_time: 4092599349, name: 'WPS会员', type: 'vip' },
            { sku_key: '40', expire_time: 4092599349, effect_time: 4092599349, name: '超级会员', type: 'vip' },
            { sku_key: 'vip_pro_plus', expire_time: 4092599349, effect_time: 4092599349, name: 'WPS超级会员Pro套餐', type: 'vip' }
        ];
    }

    if (url.indexOf('/overview') !== -1) {
        obj.privilege = [
            { times: 541826, spid: 'data_recover', expire_time: 4092599349 },
            { times: 541826, spid: 'ocr', expire_time: 4092599349 },
            { times: 541826, spid: 'pdf2doc', expire_time: 4092599349 },
            { times: 541826, spid: 'pdf_merge', expire_time: 4092599349 },
            { times: 541826, spid: 'pdf_sign', expire_time: 4092599349 },
            { times: 541826, spid: 'pdf_split', expire_time: 4092599349 },
            { times: 541826, spid: 'speech_record', expire_time: 4092599349 }
        ];
        obj.level = 3;
        obj.vip = {
            memberid: 40,
            expire_time: 4092599349,
            name: '超级会员',
            has_ad: 0,
            enabled: [
                { name: '超级会员', memberid: 40, expire_time: 4092599349 },
                { name: 'WPS会员', memberid: 20, expire_time: 4092599349 },
                { name: '稻壳会员', memberid: 12, expire_time: 4092599349 }
            ]
        };
    }

    if (url.indexOf('/spaces') !== -1) {
        obj.total = 1100585369600;
    }

    $done({ body: JSON.stringify(obj) });
})();
