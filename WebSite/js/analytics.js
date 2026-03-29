/**
 * Google Analytics Tracking Code
 * 追蹤碼主程式 - 集中管理所有追蹤碼
 */

(function() {
    // 1. 載入 Google Tag (gtag.js)
    const GTAG_ID = 'G-13H3WZR174';
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GTAG_ID}`;
    document.head.appendChild(script);

    // 2. 初始化 gtag
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag; // 暴露到全域以便於其他地方手動追蹤
    
    gtag('js', new Date());
    gtag('config', GTAG_ID);
    
    console.log('Google Analytics initialized.');
})();
