// Kinemaster Premium response patcher — Thuong404
(function () {
    'use strict';

    const payload = {
        is_valid_device: true,
        has_valid_subscription: true,
        expiration_date_ms: 4097755192000,
        is_table_resettable: true,
        subscription_product_id: 'com.kinemaster.sub.annual.ia2',
        state_code: 0
    };

    $done({ body: JSON.stringify(payload) });
})();
