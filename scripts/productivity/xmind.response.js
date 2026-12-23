// XMind VIP Pro response patcher — Thuong404
(function () {
    'use strict';

    const url = (typeof $request !== 'undefined' && $request && typeof $request.url === 'string') ? $request.url : '';
    const vip = /_res\/devices/;
    const token = /_res\/token\/.+/;

    if (vip.test(url)) {
        const obj = {
            license: {
                status: 'sub',
                expireTime: 4092599349000
            },
            _code: 200,
            raw_data: 'GfxYgAqnrQ/ggD9UwqnZyAj6FKnopXzM8s5m3eZLOsmVr4FwCzv41qTmgi/u72cv+jpaAoljaEPti1twzOS7X7KUPY1KNJ2xalbS7SXbvFHSvs21QXjaUtIOkeJWAl4/vHl4IvMeHTBVqD8mFCXOmvnBPLRMAJEPgHEJYF1InvQ='
        };
        $done({ body: JSON.stringify(obj) });
        return;
    }

    if (token.test(url)) {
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
        obj.expireDate = 4092599349000;
        obj.token = 'f50633ea8eb04cbb85962b99c47045d7AjOobEGo';
        $done({ body: JSON.stringify(obj) });
        return;
    }

    $done({});
})();
