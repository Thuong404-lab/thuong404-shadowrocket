(function () {
    'use strict';

    if (typeof $request === 'undefined' || !$request || typeof $request.url !== 'string') {
        $done({});
        return;
    }

    let url = $request.url;
    let changed = false;

    if (url.includes('com:443')) {
        url = url.replace(/com:443/, 'com');
        changed = true;
    }
    if (url.includes('platform=iphone')) {
        url = url.replace(/platform=iphone/, 'platform=ipad');
        changed = true;
    }

    $done(changed ? { url } : {});
})();
