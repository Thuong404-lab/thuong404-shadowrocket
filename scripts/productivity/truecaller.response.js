// Truecaller Gold VIP response patcher — Thuong404
(function () {
    'use strict';

    const url = (typeof $request !== 'undefined' && $request && typeof $request.url === 'string') ? $request.url : '';
    const features = [
        { id: 'siri_search', rank: 1, status: 'Included' },
        { id: 'no_ads', rank: 2, status: 'Included' },
        { id: 'spam_blocking', rank: -2147483648, status: 'Included' },
        { id: 'extended_spam_blocking', rank: 3, status: 'Included' },
        { id: 'caller_id', rank: -2147483648, status: 'Included' },
        { id: 'ct_call_recording', rank: 7, status: 'Included' },
        { id: 'who_viewed_my_profile', rank: 9, status: 'Included' },
        { id: 'incognito_mode', rank: 11, status: 'Included' },
        { id: 'premium_badge', rank: 15, status: 'Included' },
        { id: 'premium_support', rank: 16, status: 'Included' },
        { id: 'live_chat_support', rank: 17, status: 'Included' },
        { id: 'premium_app_icon', rank: 19, status: 'Included' },
        { id: 'gold_caller_id', rank: 20, status: 'Included' }
    ];

    let obj = null;

    if (/subscriptions/i.test(url)) {
        obj = {
            expire: '2099-12-31T23:59:59Z',
            start: '2024-01-01T00:00:00Z',
            paymentProvider: 'Apple',
            isExpired: false,
            isGracePeriodExpired: false,
            subscriptionStatus: 'INITIAL_BUY',
            inAppPurchaseAllowed: true,
            product: {
                id: 'renewable.gold.annual',
                sku: 'renewable.gold.annual',
                contentType: 'subscription',
                productType: 'GoldYearly',
                isFreeTrial: true
            },
            tier: { id: 'gold', feature: features }
        };
    } else if (/products\/apple/i.test(url)) {
        obj = {
            tier: [
                {
                    id: 'gold',
                    product: [
                        {
                            productType: 'GoldYearly',
                            id: 'renewable.gold.annual',
                            sku: 'renewable.gold.annual',
                            contentType: 'subscription',
                            rank: 6,
                            paymentProvider: 'Apple',
                            clientProductMetadata: {
                                selectionRank: 5,
                                displayOrder: 5,
                                isEntitledPremiumScreenProduct: false
                            }
                        }
                    ],
                    feature: features,
                    rank: 5
                }
            ]
        };
    }

    $done(obj ? { body: JSON.stringify(obj) } : {});
})();
