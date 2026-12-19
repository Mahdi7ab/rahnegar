const status = document.getElementById('offline-status');
const setStatus = text => { if (status) status.textContent = text; };

if (!('serviceWorker' in navigator)) {
  setStatus('آفلاین در این نشانی فعال نیست؛ برنامه رو با HTTPS باز کن.');
} else {
  function check() {
    const worker = navigator.serviceWorker.controller;
    if (!status || !worker) return;
    const channel = new MessageChannel();
    const timer = setTimeout(() => {
      channel.port1.close();
      setStatus('آفلاین هنوز تأیید نشده؛ با اینترنت، صفحه رو دوباره باز کن.');
    }, 3500);
    channel.port1.onmessage = ({ data }) => {
      clearTimeout(timer);
      channel.port1.close();
      if (worker === navigator.serviceWorker.controller) setStatus(data.ready
        ? 'آمادهٔ استفادهٔ آفلاین'
        : 'فایل‌های آفلاین کامل نیستند؛ با اینترنت دوباره باز کن.');
    };
    worker.postMessage({ type: 'rahnegar-offline' }, [channel.port2]);
  }
  navigator.serviceWorker.addEventListener('controllerchange', check);
  navigator.serviceWorker.register('./sw.js').then(registration => {
    const watch = worker => worker?.addEventListener('statechange', () => {
      if (worker.state === 'redundant' && !navigator.serviceWorker.controller)
        setStatus('آماده‌سازی آفلاین کامل نشد؛ با اینترنت دوباره باز کن.');
    });
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));
    check();
  }, () => setStatus('آماده‌سازی آفلاین کامل نشد؛ با اینترنت دوباره باز کن.'));
}
